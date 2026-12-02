const assert = require('node:assert/strict');
const fs = require('node:fs');
const os = require('node:os');
const path = require('node:path');
const net = require('node:net');
const { spawn } = require('node:child_process');
const { JSDOM, VirtualConsole } = require('jsdom');

const root = path.resolve(__dirname, '..');
const uiTestRewardCode = 'football-e3-ui-test-only';
const tempDir = fs.mkdtempSync(path.join(os.tmpdir(), 'football-dom-'));
const dbPath = path.join(tempDir, 'test.sqlite3');
const adminPassword = `Admin-${require('node:crypto').randomBytes(20).toString('hex')}`;
let port, origin, server, gameDom, adminDom;
const serverOutput = [];

function freePort() {
  return new Promise((resolve, reject) => {
    const listener = net.createServer();
    listener.once('error', reject);
    listener.listen(0, '127.0.0.1', () => {
      const { port: chosen } = listener.address();
      listener.close((error) => error ? reject(error) : resolve(chosen));
    });
  });
}
function waitFor(test, label, timeout = 7000) {
  const started = Date.now();
  return new Promise((resolve, reject) => {
    const poll = () => {
      try {
        if (test()) return resolve();
      } catch {}
      if (Date.now() - started > timeout) return reject(new Error(`Timed out waiting for ${label}`));
      setTimeout(poll, 30);
    };
    poll();
  });
}
async function waitForAsync(test, label, timeout = 7000) {
  const started = Date.now();
  while (Date.now() - started <= timeout) {
    if (await test()) return;
    await new Promise((resolve) => setTimeout(resolve, 60));
  }
  throw new Error(`Timed out waiting for ${label}`);
}
function fetchWithJar(jar) {
  return async (input, init = {}) => {
    const url = new URL(typeof input === 'string' ? input : input.url, origin);
    const headers = new Headers(init.headers || {});
    if (/^(POST|PUT|PATCH|DELETE)$/i.test(init.method || 'GET')) headers.set('Origin', origin);
    if (jar.value) headers.set('Cookie', jar.value);
    const response = await fetch(url, { ...init, headers });
    const setCookie = response.headers.get('set-cookie');
    if (setCookie) jar.value = setCookie.split(';', 1)[0];
    return response;
  };
}
function makeConsole() {
  const errors = [];
  const vc = new VirtualConsole();
  vc.on('jsdomError', (error) => errors.push(error.message));
  return { vc, errors };
}
async function createDom(url, jar, beforeParse) {
  const { vc, errors } = makeConsole();
  const dom = await JSDOM.fromURL(url, {
    resources: 'usable',
    runScripts: 'dangerously',
    pretendToBeVisual: true,
    virtualConsole: vc,
    beforeParse(window) {
      window.fetch = fetchWithJar(jar);
      window.confirm = () => true;
      window.HTMLElement.prototype.scrollIntoView = function () {};
      beforeParse?.(window);
    },
  });
  return { dom, errors };
}

(async () => {
  try {
    port = await freePort();
    origin = `http://127.0.0.1:${port}`;
    server = spawn(process.execPath, ['server/index.js'], {
      cwd: root,
      env: {
        ...process.env,
        NODE_ENV: 'development',
        PORT: String(port),
        DB_PATH: dbPath,
        ADMIN_EMAIL: 'owner@example.test',
        ADMIN_PASSWORD: adminPassword,
        PRIVATE_REWARD_CODE: uiTestRewardCode,
      },
      stdio: ['ignore', 'pipe', 'pipe'],
    });
    server.stdout.on('data', (data) => serverOutput.push(data.toString()));
    server.stderr.on('data', (data) => serverOutput.push(data.toString()));
    await waitForAsync(async () => {
      try { return (await fetch(`${origin}/healthz`)).ok; } catch { return false; }
    }, 'server readiness');

    const gameJar = { value: '' };
    const seedState = {
      coins: 777,
      owned: Array.from({ length: 500 }, (_, index) => index),
      lg: 0,
      played: {},
      fm: '4-3-3',
      squad: Array(11).fill(null),
      saves: [null, null, null, null],
      theme: 'gold',
      speed: 70,
      user: null,
    };
    const game = await createDom(origin + '/', gameJar, (window) => {
      window.localStorage.setItem('bestxi_v3', JSON.stringify(seedState));
    });
    gameDom = game.dom;
    const w = gameDom.window;
    const d = w.document;
    await waitFor(() => typeof d.getElementById('authMode')?.onclick === 'function', 'game script initialization');
    assert.ok(Array.isArray(w.eval('G.done')), 'new and legacy saves should have an initialized completed-match list');
    assert.equal(w.eval('matchReward(2, 1, 0)'), 50, 'first-league win reward is 50 coins');
    assert.equal(w.eval('matchReward(2, 1, 1)'), 60, 'win reward increases by 10 coins in the next league');
    assert.equal(w.eval('matchReward(2, 1, 4)'), 90, 'higher league win rewards continue to increase');
    assert.equal(w.eval('matchReward(1, 1, 0)'), 25, 'a draw rewards 25 coins');
    assert.equal(w.eval('matchReward(0, 1, 0)'), 0, 'a loss rewards no coins');
    assert.equal(w.eval('leagueChampionReward(0)'), 500, 'first league champion receives a 500 coin bonus');
    assert.equal(w.eval('leagueChampionReward(3)'), 1250, 'champion reward scales with league level');
    console.log('ok: league and tournament reward formulas follow the requested amounts');
    d.getElementById('splash').click();
    d.getElementById('bLogin').click();
    d.getElementById('authMode').click();
    d.getElementById('un').value = 'DOM Player';
    d.getElementById('ut').value = 'DOM Test FC';
    d.getElementById('authEmail').value = 'dom-player@example.test';
    d.getElementById('authPassword').value = 'Strong-DOM-Password-2026';
    d.getElementById('usave').click();
    await waitFor(() => d.getElementById('saveStatus').textContent.includes('تم تحميل تقدمك'), 'registered account state');
    assert.match(d.getElementById('bLogin').textContent, /DOM Player/);
    assert.equal(d.getElementById('authPassword').value, '');
    let response = await w.fetch('/api/auth/me');
    let data = await response.json();
    assert.equal(response.status, 200);
    assert.equal(data.user.role, 'player');
    assert.equal(data.state.coins, 500, 'new account should receive the starting balance');
    const ownedBeforeReward = w.eval('G.owned.length');
    console.log('ok: game UI registers a player and imports guest progress');

    w.eval('G.coins = 888; save();');
    await waitForAsync(async () => {
      const check = await w.fetch('/api/auth/me');
      if (!check.ok) return false;
      const current = await check.json();
      return current.state.coins === 888;
    }, 'cloud save');
    console.log('ok: game UI synchronizes a changed balance to the central account');

    d.getElementById('bLogout').click();
    await waitFor(() => d.getElementById('bLogout').hidden, 'player logout');
    response = await w.fetch('/api/auth/me');
    assert.equal(response.status, 401);
    assert.equal(JSON.parse(w.localStorage.getItem('bestxi_v3')).coins, 500, 'logout should restore the reset guest snapshot');
    console.log('ok: game UI logs out and restores the guest snapshot');

    d.getElementById('bLogin').click();
    d.getElementById('authEmail').value = 'dom-player@example.test';
    d.getElementById('authPassword').value = 'Strong-DOM-Password-2026';
    d.getElementById('usave').click();
    await waitFor(() => d.getElementById('saveStatus').textContent.includes('تم تحميل تقدمك'), 'existing account login');
    assert.equal(w.eval('G.coins'), 888, 'existing login should restore server progress');
    console.log('ok: game UI login restores the existing central progress');
    d.querySelector('#home .code-toggle').click();
    const codeForm = d.querySelector('#home .code-panel');
    const codeInput = codeForm.querySelector('[data-code-input]');
    codeInput.value = 'not-the-code';
    codeForm.requestSubmit();
    await waitForAsync(async () => codeForm.querySelector('[data-code-message]').textContent.includes('غير صحيح'), 'wrong reward code rejection');
    assert.match(codeForm.querySelector('[data-code-message]').textContent, /غير صحيح/);
    assert.equal(w.eval('G.coins'), 888, 'wrong code must not change the balance');
    codeInput.value = uiTestRewardCode;
    codeForm.requestSubmit();
    await waitForAsync(async () => w.eval('G.coins') === 1000888, 'server reward redemption');
    assert.equal(w.eval('G.coins'), 1000888, 'valid code should grant exactly one million coins');
    assert.equal(w.eval('G.owned.length'), ownedBeforeReward, 'redeeming a reward must not change owned players');
    assert.equal(w.eval('P.find((player) => player.n === "اسلام عطية")?.r'), 150, 'Islam Attia rating should remain unchanged');
    await waitForAsync(async () => {
      const check = await w.fetch('/api/auth/me');
      if (!check.ok) return false;
      const current = await check.json();
      return current.state.coins === 1000888 && current.state.owned.length === ownedBeforeReward && !('redeemedCodes' in current.state);
    }, 'central code reward save');
    d.getElementById('bCompetitions').click();
    d.getElementById('enterUCL').click();
    assert.equal(d.getElementById('ucl').hidden, false, 'Champions League should open from competitions');
    assert.equal(w.eval('G.lg'), 0, 'opening the Champions League must not require advancing local leagues');
    assert.ok(!w.eval('G.done') || w.eval('G.done.length === 0'), 'no local league matches need to be completed first');
    d.getElementById('ucl-back').click();
    d.querySelector('#competitions .back').click();
    d.getElementById('bCompetitions').click();
    d.getElementById('enterWC').click();
    assert.ok(w.eval('G.wc && G.wc.st === "group"'), 'World Cup should start independently of local leagues');
    assert.equal(w.eval('G.lg'), 0);
    d.querySelector('#wcb').click();
    d.querySelector('#competitions .back').click();
    console.log('ok: Champions League and World Cup can be opened before local league progress');
    d.getElementById('bStart').click();
    d.getElementById('auto').click();
    d.querySelectorAll('.slot')[9].click();
    d.querySelector('#panel [data-tier="hero"]').click();
    const ownedHeroStriker = w.eval('Array.from(FUT_HERO_IDS).find((index) => G.owned.includes(index) && P[index].pos.includes("ST")) ?? -1');
    if (ownedHeroStriker >= 0) {
      assert.ok(d.querySelectorAll('#panel .card-pick').length > 0, 'Hero filter should show an eligible owned striker');
      assert.ok(Array.from(d.querySelectorAll('#panel .card-pick')).some((card) => Number(card.dataset.i) === ownedHeroStriker));
      d.querySelector(`#panel .card-pick[data-i="${ownedHeroStriker}"]`).click();
      assert.equal(w.eval('playerTier(lu[9])'), 'hero');
      d.querySelectorAll('.slot')[9].click();
    } else {
      assert.equal(d.querySelectorAll('#panel .card-pick').length, 0, 'Hero filter should not fabricate unavailable players');
      d.querySelector('#panel [data-tier="gold"]').click();
    }
    d.querySelector('#panel .card-pick').click();
    assert.match(w.eval('playerTier(lu[9])'), /gold|hero/);
    assert.ok(d.querySelectorAll('.slot .fifa-card').length > 0, 'selected players should render as FIFA-style cards on the pitch');
    console.log('ok: field picker filters owned cards by Hero and renders the selected card on the pitch');

    const trainIndex = w.eval('P.findIndex((player, index) => !player.mk && player.r >= 80 && player.r <= 90 && !LEG.has(player.n) && !FUT_HERO_IDS.has(index))');
    assert.ok(trainIndex >= 0, 'a standard owned player should be available for training');
    const originalRating = w.eval(`P[${trainIndex}].r`);
    d.getElementById('bTraining').click();
    const trainingSearch = d.getElementById('training-search');
    trainingSearch.value = w.eval(`P[${trainIndex}].n`);
    trainingSearch.dispatchEvent(new w.Event('input', { bubbles: true }));
    for (let level = 0; level < 5; level++) d.querySelector(`#training-list [data-train="${trainIndex}"]`).click();
    assert.equal(w.eval(`G.upgrades[${trainIndex}]`), 5, 'training must stop at +5 OVR');
    assert.equal(w.eval(`playerRating(${trainIndex})`), originalRating + 5);
    assert.equal(JSON.parse(w.localStorage.getItem('bestxi_v3')).upgrades[trainIndex], 5, 'training levels should persist locally');
    await waitForAsync(async () => {
      const check = await w.fetch('/api/auth/me');
      if (!check.ok) return false;
      const current = await check.json();
      return current.state.upgrades?.[trainIndex] === 5;
    }, 'central player upgrade save');
    assert.equal(d.querySelector(`#training-list [data-train="${trainIndex}"]`).disabled, true, 'a +5 player cannot be trained further');
    console.log('ok: training spends coins, persists five OVR levels, and blocks a sixth upgrade');

    d.querySelector('#training .back').click();
    d.getElementById('bStart').click();
    assert.equal(w.eval('MATCH_DURATION_MS'), 15000, 'match duration must be fixed at 15 seconds');
    d.getElementById('pl').click();
    assert.ok(d.getElementById('live'), 'the match menu should create its live view');
    const originalRandom = w.Math.random;
    w.Math.random = () => 0.5;
    w.eval('play(["اختبار", 80], -1, -1)');
    const live = d.getElementById('live');
    assert.ok(live, 'live match view should be present');
    live.querySelector('#match-pause').click();
    assert.match(live.querySelector('.match-clock').textContent, /متوقفة/);
    const manuallyPausedClock = live.querySelector('.match-clock').textContent;
    await new Promise((resolve) => setTimeout(resolve, 350));
    assert.equal(live.querySelector('.match-clock').textContent, manuallyPausedClock, 'manual pause must freeze the match clock');
    const formationSlot = d.querySelector('#pitch [data-live-slot="0"]');
    assert.ok(formationSlot && !formationSlot.disabled, 'the original formation board should be selectable while paused');
    formationSlot.click();
    assert.equal(live.querySelector('#sub-slot').value, '0', 'the formation board should select the outgoing slot');
    assert.ok(live.querySelector('#sub-player option'), 'the bench should include an eligible player');
    live.querySelector('#sub-confirm').click();
    assert.match(live.textContent, /تبديل: /, 'a substitution should be recorded in the live match');
    assert.match(live.querySelector('.match-clock').textContent, /متوقفة/, 'a substitution does not resume a manually paused match');
    live.querySelector('#match-pause').click();
    for (let count = 1; count < 5; count++) {
      live.querySelector('#match-pause').click();
      live.querySelector('#sub-confirm').click();
      if (count < 4) live.querySelector('#match-pause').click();
    }
    assert.match(live.textContent, /التبديلات 5\/5/, 'the live match should stop at exactly five substitutions');
    live.querySelector('#match-pause').click();
    assert.equal(live.querySelector('#match-pause').disabled, true, 'substitutions should be disabled after the fifth');
    assert.equal(live.querySelector('#sub-confirm'), null, 'the panel should close and prevent a sixth substitution');
    assert.doesNotMatch(live.textContent, /اتصاب|🟥/, 'incidents should not be guaranteed in every match');
    w.eval('clearInterval(timer)');

    const injurySequence = [0, 0.5];
    let injuryCalls = 0;
    w.Math.random = () => injurySequence[injuryCalls++] ?? 0.5;
    w.eval('play(["اختبار إصابة", 80], -1, -1)');
    const injuryLive = d.getElementById('live');
    await new Promise((resolve) => setTimeout(resolve, 450));
    assert.match(injuryLive.querySelector('.match-clock').textContent, /متوقفة/);
    const pausedClock = injuryLive.querySelector('.match-clock').textContent;
    const injuredPlayer = Number(w.eval('Object.keys(G.sitOut)[0]'));
    assert.ok(Number.isInteger(injuredPlayer), 'injured player should be marked for one missed match');
    assert.equal(JSON.parse(w.localStorage.getItem('bestxi_v3')).sitOut[injuredPlayer], 1, 'the injury ban should persist locally');
    await new Promise((resolve) => setTimeout(resolve, 360));
    assert.equal(injuryLive.querySelector('.match-clock').textContent, pausedClock, 'the match clock must remain frozen until the injured player is replaced');
    await waitForAsync(async () => {
      const current = await (await w.fetch('/api/auth/me')).json();
      return current.state.sitOut?.[injuredPlayer] === 1;
    }, 'central injury-ban save');
    assert.match(injuryLive.querySelector('#sub-slot').selectedOptions[0].textContent, /إصابة — إلزامي/);
    injuryLive.querySelector('#sub-confirm').click();
    assert.match(injuryLive.textContent, /المصاب ←/, 'the mandatory substitution should identify the injured player');
    w.Math.random = () => 0.5;
    await new Promise((resolve) => setTimeout(resolve, 420));
    w.eval('clearInterval(timer)');
    console.log('ok: injuries pause the match, require replacement, and persist a one-match absence');

    let simulatedNow = 100000;
    Object.defineProperty(w.performance, 'now', { configurable: true, value: () => simulatedNow });
    w.eval('play(["اختبار عودة اللاعب", 80], -1, -1)');
    const returnLive = d.getElementById('live');
    assert.match(returnLive.querySelector('.match-clock').textContent, /متوقفة/);
    assert.match(returnLive.querySelector('#sub-slot').selectedOptions[0].textContent, /غياب — إلزامي/);
    assert.equal(w.eval(`isSittingOut(${injuredPlayer})`), true);
    returnLive.querySelector('#sub-confirm').click();
    simulatedNow += 30100;
    await new Promise((resolve) => setTimeout(resolve, 180));
    assert.equal(w.eval(`isSittingOut(${injuredPlayer})`), false, 'the player should return after sitting out one full match');
    w.eval('clearInterval(timer)');
    console.log('ok: a player with a one-match absence is forced to the bench and then becomes available');

    d.getElementById('bCompetitions').click();
    d.getElementById('enterUCL').click();
    d.getElementById('ucl-play').click();
    const championsLeagueLive = d.querySelector('#match #live');
    assert.ok(championsLeagueLive?.querySelector('#match-pause'), 'Champions League should use the interactive match controls');
    assert.match(championsLeagueLive.querySelector('.match-clock').textContent, /الدقيقة 0′/);
    w.eval('clearInterval(timer)');
    console.log('ok: Champions League matches use the live match controls');

    w.Math.random = () => 0.5;
    w.eval('G.wc = { st: "group", m: 0, k: 0, g: [NT[0][0], NT[1][0], NT[2][0]], tb: {}, used: [] }; [ME, ...G.wc.g].forEach((name) => G.wc.tb[name] = { p: 0, pts: 0, gf: 0, ga: 0 }); openWC();');
    d.getElementById('wcgo').click();
    const worldCupLive = d.querySelector('#match #live');
    assert.ok(worldCupLive.querySelector('#match-pause'), 'World Cup should use the interactive match controls');
    assert.match(worldCupLive.querySelector('.match-clock').textContent, /الدقيقة 0′/);
    w.eval('clearInterval(timer)');
    console.log('ok: World Cup matches use the live match controls');

    const redSequence = [0.5, 0, 0.5];
    let redCalls = 0;
    w.Math.random = () => redSequence[redCalls++] ?? 0.5;
    w.eval('play(["اختبار طرد", 80], -1, -1)');
    simulatedNow += 400;
    await new Promise((resolve) => setTimeout(resolve, 150));
    const redLive = d.getElementById('live');
    assert.match(redLive.textContent, /🟥 طرد/, 'a red card should remove the player from the current match');
    const sentOffPlayer = Number(w.eval('Object.keys(G.sitOut)[0]'));
    assert.equal(w.eval(`isSittingOut(${sentOffPlayer})`), true, 'a sent-off player should miss the next match');
    w.Math.random = originalRandom;
    w.eval('clearInterval(timer)');
    w.Math.random = () => 0.5;
    w.eval('play(["اختبار الإيقاف بعد الطرد", 80], -1, -1)');
    const afterRedLive = d.getElementById('live');
    assert.match(afterRedLive.querySelector('.match-clock').textContent, /متوقفة/);
    assert.match(afterRedLive.querySelector('#sub-slot').selectedOptions[0].textContent, /غياب — إلزامي/);
    assert.equal(w.eval(`isSittingOut(${sentOffPlayer})`), true);
    w.eval('clearInterval(timer)');
    console.log('ok: red cards remove players now and force a one-match absence next');

    w.eval('G.sitOut = Object.fromEntries(lu.slice(0, 6).map((index) => [index, 1])); save();');
    w.eval('play(["اختبار تعدد الغيابات", 80], -1, -1)');
    const multipleAbsencesLive = d.getElementById('live');
    assert.equal(multipleAbsencesLive.querySelectorAll('#sub-slot option').length, 6, 'all six unavailable starters must be shown for replacement');
    for (let count = 0; count < 6; count++) multipleAbsencesLive.querySelector('#sub-confirm').click();
    assert.doesNotMatch(multipleAbsencesLive.querySelector('.match-clock').textContent, /متوقفة/);
    assert.match(multipleAbsencesLive.textContent, /التبديلات 0\/5/, 'pre-match forced replacements should not consume the five tactical substitutions');
    w.eval('clearInterval(timer); G.sitOut = {}; save();');
    console.log('ok: more than five returning players can be replaced without a soft lock');

    let lastMinuteCalls = 0;
    w.Math.random = () => (lastMinuteCalls++ === 623 ? 0 : 0.5);
    w.eval('play(["اختبار الدقيقة الأخيرة", 80], -1, -1)');
    const lastMinuteLive = d.getElementById('live');
    simulatedNow += 30100;
    await new Promise((resolve) => setTimeout(resolve, 150));
    assert.match(lastMinuteLive.querySelector('.match-clock').textContent, /متوقفة/);
    assert.match(lastMinuteLive.querySelector('.match-events').textContent, /90′.*اتصاب/);
    lastMinuteLive.querySelector('#sub-confirm').click();
    w.Math.random = () => 0.5;
    await new Promise((resolve) => setTimeout(resolve, 150));
    assert.equal(lastMinuteLive.querySelector('#sub-toggle'), null, 'a minute-90 injury should finish normally after its replacement');
    w.eval('clearInterval(timer)');
    console.log('ok: an injury in minute 90 can be replaced and the match then completes');

    const balanceBeforeRepeat = w.eval('G.coins');
    codeInput.value = uiTestRewardCode;
    codeForm.requestSubmit();
    await waitForAsync(async () => codeForm.querySelector('[data-code-message]').textContent.includes('استرداد'), 'duplicate reward rejection');
    assert.equal(w.eval('G.coins'), balanceBeforeRepeat, 'repeat code must not grant another reward');
    assert.match(codeForm.querySelector('[data-code-message]').textContent, /استرداد/);
    console.log('ok: code rejects invalid/repeated claims and grants exactly one million coins on the server');
    d.getElementById('bLogout').click();
    await waitFor(() => d.getElementById('bLogout').hidden, 'second logout');

    const adminJar = { value: '' };
    const admin = await createDom(origin + '/admin.html', adminJar);
    adminDom = admin.dom;
    const aw = adminDom.window;
    const ad = aw.document;
    await new Promise((resolve) => setTimeout(resolve, 250));
    await waitFor(() => typeof ad.getElementById('loginForm')?.onsubmit === 'function' || ad.getElementById('loginForm')?.querySelector('button'), 'admin page load');
    ad.getElementById('email').value = 'owner@example.test';
    ad.getElementById('password').value = adminPassword;
    ad.getElementById('loginForm').requestSubmit();
    await waitFor(() => !ad.getElementById('dashboard').hidden && ad.querySelector('.user-card'), 'admin dashboard').catch((error) => { console.error('Admin diagnostics:', { login: ad.getElementById('loginMessage').textContent, users: ad.getElementById('usersMessage').textContent, dashboardHidden: ad.getElementById('dashboard').hidden, loginPanelHidden: ad.getElementById('loginPanel').hidden, errors: admin.errors }); throw error; });
    assert.match(ad.querySelector('.user-card').textContent, /dom-player@example\.test/);
    console.log('ok: admin UI authenticates and lists player accounts');

    let card = ad.querySelector('.user-card');
    let fields = card.querySelectorAll('input');
    fields[0].value = '25';
    fields[1].value = 'DOM UI balance test';
    card.querySelector('button.primary').click();
    await waitFor(() => ad.querySelector('.audit-row')?.textContent.includes('DOM UI balance test'), 'admin audit refresh');
    console.log('ok: admin UI adjusts balance with a reason and refreshes audit');

    card = ad.querySelector('.user-card');
    fields = card.querySelectorAll('input');
    fields[1].value = 'DOM UI suspension test';
    [...card.querySelectorAll('button')].find((button) => button.textContent.includes('إيقاف الحساب')).click();
    await waitFor(() => ad.querySelector('.user-card .badge')?.textContent === 'موقوف', 'admin suspension refresh');
    console.log('ok: admin UI suspends a player account');

    ad.getElementById('logoutButton').click();
    await waitFor(() => !ad.getElementById('loginPanel').hidden && ad.getElementById('dashboard').hidden, 'admin logout');
    assert.equal((await aw.fetch('/api/auth/me')).status, 401);
    console.log('ok: admin UI logout invalidates the admin session');

    const errors = [...game.errors, ...admin.errors];
    assert.deepEqual(errors, [], `unexpected DOM errors: ${errors.join('; ')}`);
    console.log('DOM integration test passed: player registration, guest import, central save, account login/logout, admin listing, audited balance adjustment, suspension, and admin logout.');
  } catch (error) {
    console.error(error.stack || error);
    if (serverOutput.length) console.error('Server output:\n' + serverOutput.join(''));
    process.exitCode = 1;
  } finally {
    gameDom?.window.close();
    adminDom?.window.close();
    if (server && server.exitCode === null) {
      server.kill('SIGTERM');
      await new Promise((resolve) => {
        const timer = setTimeout(() => { server.kill('SIGKILL'); resolve(); }, 5000);
        server.once('exit', () => { clearTimeout(timer); resolve(); });
      });
    }
    for (const suffix of ['', '-shm', '-wal']) {
      try { fs.unlinkSync(dbPath + suffix); } catch {}
    }
    try { fs.rmdirSync(tempDir); } catch {}
  }
})();
