const P = [
  ["ياشين", "GK", 96],
  ["بوفون", "GK", 94],
  ["نوير", "GK", 93],
  ["كاسياس", "GK", 92],
  ["شمايكل", "GK", 91],
  ["داني ألفيس", "RB", 93],
  ["كافو", "RB", 92],
  ["فيليب لام", "RB/LB", 92],
  ["ليليان تورام", "RB/CB", 90],
  ["خافيير زانيتي", "RB/DM", 89],
  ["باولو مالديني", "LB/CB", 96],
  ["روبرتو كارلوس", "LB", 94],
  ["مارسيلو", "LB", 92],
  ["جوردي ألبا", "LB", 90],
  ["إيفرا", "LB", 89],
  ["بيكنباور", "CB/DM", 96],
  ["بوبي مور", "CB", 93],
  ["سيرجيو راموس", "CB", 93],
  ["فرانكو باريزي", "CB", 92],
  ["فان دايك", "CB", 92],
  ["كانافارو", "CB", 91],
  ["نيستا", "CB", 91],
  ["بيكيه", "CB", 90],
  ["بيرلو", "DM/CM", 93],
  ["بوسكيتس", "DM", 92],
  ["لوثار ماتيوس", "DM/CM", 92],
  ["روي كين", "DM/CM", 91],
  ["ماكيليلي", "DM", 90],
  ["كانتي", "DM", 90],
  ["ديشان", "DM", 88],
  ["زيدان", "CM/AM", 97],
  ["إنييستا", "CM", 96],
  ["تشافي", "CM", 95],
  ["بلاتيني", "CM/AM", 94],
  ["مودريتش", "CM", 93],
  ["جيرارد", "CM", 91],
  ["لامبارد", "CM", 91],
  ["مارادونا", "AM/ST/LW", 99],
  ["كرويف", "AM/ST", 97],
  ["ريكيلمي", "AM", 92],
  ["كاكا", "AM", 92],
  ["ميسي", "RW/AM/ST", 99],
  ["بيليه", "ST/AM", 99],
  ["كريستيانو رونالدو", "LW/ST", 98],
  ["رونالدو الظاهرة", "ST", 97],
  ["رونالدينيو", "LW/AM", 94],
  ["غارينشا", "RW", 94],
  ["جورج بيست", "RW/LW", 94],
  ["تيري هنري", "LW/ST", 94],
  ["نيمار", "LW/AM", 93],
  ["مبابي", "LW/ST", 93],
  ["محمد صلاح", "RW", 92],
  ["بيريز دي ستيفانو", "ST", 95],
  ["غيرد مولر", "ST", 94],
  ["يوهان كرويف", "AM", 97],
  ["رونالدو", "ST", 96],
  ["بيرغكامب", "ST/AM", 91],
  ["كريم بنزيما", "ST", 93],
  ["ليفاندوفسكي", "ST", 93],
  ["فان باستن", "ST", 94],
  ["إيوسيبيو", "ST", 93],
  ["بوشكاش", "ST", 94],
]
  .filter((p, i, a) => a.findIndex((q) => q[0] == p[0]) == i)
  .map((p) => ({ n: p[0], pos: p[1].split("/"), r: p[2] }));
const F = {
  "4-3-3": [
    ["GK", 50, 90],
    ["LB", 14, 72],
    ["CB", 37, 75],
    ["CB", 63, 75],
    ["RB", 86, 72],
    ["CM", 27, 52],
    ["DM", 50, 58],
    ["CM", 73, 52],
    ["LW", 17, 22],
    ["ST", 50, 16],
    ["RW", 83, 22],
  ],
  "4-4-2": [
    ["GK", 50, 90],
    ["LB", 14, 72],
    ["CB", 37, 75],
    ["CB", 63, 75],
    ["RB", 86, 72],
    ["LW", 14, 48],
    ["CM", 38, 54],
    ["CM", 62, 54],
    ["RW", 86, 48],
    ["ST", 37, 18],
    ["ST", 63, 18],
  ],
  "3-5-2": [
    ["GK", 50, 90],
    ["CB", 24, 74],
    ["CB", 50, 77],
    ["CB", 76, 74],
    ["LB", 9, 50],
    ["CM", 30, 56],
    ["AM", 50, 38],
    ["CM", 70, 56],
    ["RB", 91, 50],
    ["ST", 37, 16],
    ["ST", 63, 16],
  ],
  "4-2-3-1": [
    ["GK", 50, 90],
    ["LB", 14, 72],
    ["CB", 37, 75],
    ["CB", 63, 75],
    ["RB", 86, 72],
    ["DM", 37, 58],
    ["CM", 63, 58],
    ["LW", 17, 34],
    ["AM", 50, 34],
    ["RW", 83, 34],
    ["ST", 50, 14],
  ],
};
const L = {
  GK: "حارس",
  LB: "ظهير أيسر",
  RB: "ظهير أيمن",
  CB: "قلب دفاع",
  DM: "ارتكاز",
  CM: "وسط",
  AM: "صانع ألعاب",
  LW: "جناح أيسر",
  RW: "جناح أيمن",
  ST: "مهاجم",
};
let fm = "4-3-3",
  lu = Array(11).fill(null),
  cur = null;
const $ = (id) => document.getElementById(id);
const escapeHTML = (value) =>
  String(value).replace(
    /[&<>"']/g,
    (char) =>
      ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[
        char
      ],
  );
function build() {
  $("fm").innerHTML = Object.keys(F)
    .map(
      (k) =>
        `<button class="${k == fm ? "on" : ""}" data-f="${k}">${k}</button>`,
    )
    .join("");
  $("fm")
    .querySelectorAll("button")
    .forEach(
      (b) =>
        (b.onclick = () => {
          fm = b.dataset.f;
          lu = Array(11).fill(null);
          build();
          render();
        }),
    );
}
function render() {
  $("pitch").innerHTML = F[fm]
    .map((s, i) => {
      const p = lu[i] != null ? P[lu[i]] : null;
      return `<button class="slot ${p ? "" : "empty"}" style="left:${s[1]}%;top:${s[2]}%" data-i="${i}"><div class="dot" style="${p ? `background:${col(p.n)};color:#fff` : ""}">${p ? ini(p.n) : "+"}${p ? `<i class="bd">${p.r}</i>` : ""}</div><div class="nm">${p ? p.n : L[s[0]]}</div></button>`;
    })
    .join("");
  document
    .querySelectorAll(".slot")
    .forEach((b) => (b.onclick = () => open(+b.dataset.i)));
  const got = lu.filter((x) => x != null);
  $("cnt").textContent = got.length;
  $("avg").textContent = got.length
    ? (got.reduce((a, i) => a + P[i].r, 0) / got.length).toFixed(1)
    : "–";
}
function open(i) {
  cur = i;
  const pos = F[fm][i][0];
  const list = P.map((p, k) => [p, k])
    .filter(([p]) => p.pos.includes(pos))
    .sort((a, b) => b[0].r - a[0].r);
  $("panel").innerHTML =
    `<b>${L[pos]}</b>` +
    (lu[i] != null
      ? ` <button id="rm" style="margin-inline-start:8px">إزالة</button>`
      : "") +
    `<div style="height:10px"></div>` +
    list
      .map(
        ([p, k]) =>
          `<button class="it" data-k="${k}" ${lu.includes(k) && lu[i] != k ? "disabled" : ""}><span style="display:flex;align-items:center;gap:8px"><i class="av" style="background:${col(p.n)}">${ini(p.n)}</i>${p.n}</span><span class="mut">${p.r}</span></button>`,
      )
      .join("");
  $("panel")
    .querySelectorAll(".it")
    .forEach(
      (b) =>
        (b.onclick = () => {
          lu[cur] = +b.dataset.k;
          close();
          render();
        }),
    );
  const rm = $("rm");
  if (rm)
    rm.onclick = () => {
      lu[cur] = null;
      close();
      render();
    };
  $("sheet").classList.add("show");
}
function close() {
  $("sheet").classList.remove("show");
}
$("sheet").onclick = (e) => {
  if (e.target.id == "sheet") close();
};
$("auto").onclick = () => {
  lu = Array(11).fill(null);
  const order = F[fm]
    .map((s, i) => [i, P.filter((p) => p.pos.includes(s[0])).length])
    .sort((a, b) => a[1] - b[1]);
  order.forEach(([i]) => {
    const pos = F[fm][i][0];
    const c = P.map((p, k) => [p, k])
      .filter(([p, k]) => p.pos.includes(pos) && !lu.includes(k))
      .sort((a, b) => b[0].r - a[0].r)[0];
    if (c) lu[i] = c[1];
  });
  render();
};
$("clr").onclick = () => {
  lu = Array(11).fill(null);
  render();
};
$("cp").onclick = async () => {
  const t =
    "أفضل تشكيل تاريخي (" +
    fm +
    ")\n" +
    F[fm]
      .map((s, i) => L[s[0]] + ": " + (lu[i] != null ? P[lu[i]].n : "—"))
      .join("\n");
  try {
    await navigator.clipboard.writeText(t);
    $("cp").textContent = "تم النسخ ✓";
  } catch (e) {
    $("cp").textContent = "تعذّر النسخ";
  }
  setTimeout(() => ($("cp").textContent = "نسخ التشكيل"), 1500);
};
const ini = (n) => {
  if (n == "اسلام عطية") return "";
  const w = n.split(" ");
  return w.length > 1 ? w[0][0] + w[w.length - 1][0] : n.slice(0, 2);
};
const col = (n) => {
  if (n == "اسلام عطية") return "var(--me) center/cover";
  let h = 0;
  for (const c of n) h = (h * 31 + c.charCodeAt(0)) % 360;
  return `hsl(${h} 45% 38%)`;
};
const LG = {
  "الدوري الإنجليزي": [
    ["مان سيتي", 90],
    ["أرسنال", 89],
    ["ليفربول", 88],
    ["تشيلسي", 84],
    ["مان يونايتد", 80],
    ["توتنهام", 80],
    ["نيوكاسل", 80],
    ["أستون فيلا", 79],
  ],
  "الدوري الإسباني": [
    ["ريال مدريد", 91],
    ["برشلونة", 90],
    ["أتلتيكو مدريد", 85],
    ["ريال سوسيداد", 77],
    ["إشبيلية", 77],
    ["فياريال", 76],
  ],
  "الدوري الإيطالي": [
    ["إنتر", 86],
    ["نابولي", 83],
    ["يوفنتوس", 83],
    ["ميلان", 82],
    ["روما", 79],
    ["لاتسيو", 77],
  ],
  "الدوري الألماني": [
    ["بايرن ميونخ", 89],
    ["ليفركوزن", 85],
    ["دورتموند", 84],
    ["لايبزيغ", 82],
  ],
  "الدوري الفرنسي": [
    ["باريس سان جيرمان", 88],
    ["موناكو", 79],
    ["مارسيليا", 77],
    ["ليون", 76],
  ],
  "الدوري السعودي": [
    ["الهلال", 78],
    ["النصر", 77],
    ["الاتحاد", 76],
    ["الأهلي", 75],
  ],
  "الدوري المصري": [
    ["الأهلي", 74],
    ["الزمالك", 72],
    ["بيراميدز", 71],
  ],
};
const W = {
  ST: 5,
  LW: 3,
  RW: 3,
  AM: 2.5,
  CM: 1.5,
  DM: 0.5,
  LB: 0.4,
  RB: 0.4,
  CB: 0.3,
  GK: 0,
};
let timer = null;
$("pl").onclick = () => {
  const m = $("match");
  if (lu.includes(null)) {
    m.innerHTML = `<div class="card">أكمل التشكيل (11 لاعب) أولًا، أو اضغط «أفضل تشكيل».</div>`;
    m.scrollIntoView({ behavior: "smooth" });
    return;
  }
  m.innerHTML = `<div class="card"><b>اختر خصمك</b><div class="row" style="margin:8px 0"><select id="lg"></select><select id="tm"></select></div><button class="pri" id="go">ابدأ المباراة</button><div id="live"></div></div>`;
  const lg = $("lg"),
    tm = $("tm");
  lg.innerHTML = Object.keys(LG)
    .map((k) => `<option>${k}</option>`)
    .join("");
  const fill = () => {
    tm.innerHTML = LG[lg.value]
      .map((t, i) => `<option value="${i}">${t[0]} — ${t[1] * 11}</option>`)
      .join("");
  };
  lg.onchange = fill;
  fill();
  $("go").onclick = () => play(LG[lg.value][+tm.value]);
  m.scrollIntoView({ behavior: "smooth" });
};
function play(opp) {
  clearInterval(timer);
  const S = lu.map((k, i) => ({ p: P[k], s: F[fm][i][0] }));
  const avg = (a) => a.reduce((x, y) => x + y, 0) / a.length;
  const att = avg(
    S.filter((x) => ["ST", "LW", "RW", "AM", "CM"].includes(x.s)).map(
      (x) => x.p.r,
    ),
  );
  const def = avg(
    S.filter((x) => ["GK", "CB", "LB", "RB", "DM"].includes(x.s)).map(
      (x) => x.p.r,
    ),
  );
  const lm = Math.min(4, 1.4 * Math.exp((att - opp[1]) / 18)),
    lo = Math.min(4, 1.4 * Math.exp((opp[1] - def) / 18));
  const tot = S.reduce((a, x) => a + W[x.s], 0);
  const scorer = () => {
    let r = Math.random() * tot;
    for (const x of S) {
      r -= W[x.s];
      if (r <= 0) return x.p.n;
    }
    return S[S.length - 1].p.n;
  };
  let min = 0,
    a = 0,
    b = 0;
  const log = [];
  const draw = () => {
    const end = min >= 90;
    const res = a > b ? "🏆 فوز لفريقك!" : a == b ? "🤝 تعادل" : "😬 خسارة";
    $("live").innerHTML =
      `<div class="sb">فريقك ${a} - ${b} ${opp[0]}</div><div class="mut" style="text-align:center">${end ? "انتهت المباراة" : "الدقيقة " + min}</div>` +
      (end
        ? `<div class="sb">${res}</div><div style="text-align:center"><button id="again">أعد المباراة</button></div>`
        : "") +
      `<div style="margin-top:8px">${log.map((l) => `<div class="lg">${l}</div>`).join("")}</div>`;
    if (end) $("again").onclick = () => play(opp);
  };
  timer = setInterval(() => {
    min++;
    if (Math.random() < lm / 90) {
      a++;
      log.unshift(`${min}' ⚽ هدف لفريقك! سجّله ${scorer()}`);
    }
    if (Math.random() < lo / 90) {
      b++;
      log.unshift(`${min}' 🥅 ${opp[0]} يسجّل`);
    }
    if (min == 45) log.unshift("45' ⏸️ نهاية الشوط الأول");
    draw();
    if (min >= 90) clearInterval(timer);
  }, 70);
}
const add = (s) =>
  s.forEach((x) => P.push({ n: x[0], pos: x[1].split("/"), r: x[2] }));
add([
  ["هالاند", "ST", 93],
  ["فينيسيوس جونيور", "LW", 92],
  ["بيلينغهام", "AM/CM", 91],
  ["رودري", "DM", 92],
  ["دي بروين", "CM/AM", 93],
  ["لامين يامال", "RW", 90],
  ["هاري كين", "ST", 92],
  ["بوكايو ساكا", "RW", 90],
  ["أودغارد", "AM", 90],
  ["كورتوا", "GK", 93],
  ["أليسون", "GK", 91],
  ["تير شتيغن", "GK", 91],
  ["ترينت أرنولد", "RB", 90],
  ["أشرف حكيمي", "RB", 89],
  ["عثمان ديمبيلي", "RW", 90],
  ["فالفيردي", "CM", 90],
  ["موسيالا", "AM", 90],
  ["فيرتز", "AM", 89],
  ["بيدري", "CM", 90],
  ["غافي", "CM", 87],
  ["أبو تريكة", "AM", 88],
  ["محمود الخطيب", "RW/AM", 88],
  ["حسام حسن", "ST", 86],
  ["عصام الحضري", "GK", 88],
  ["محمد النني", "CM", 80],
  ["تريزيغيه", "LW/AM", 82],
  ["عمر مرموش", "LW/ST", 84],
  ["ريو فيرديناند", "CB", 92],
  ["جون تيري", "CB", 92],
  ["إيدن هازارد", "LW", 92],
  ["لويس سواريز", "ST", 92],
  ["سيرجيو أغويرو", "ST", 91],
  ["زلاتان إبراهيموفيتش", "ST", 92],
  ["أرين روبن", "RW", 92],
  ["فرانك ريبيري", "LW", 91],
  ["باتريك فييرا", "DM/CM", 91],
  ["فرناندو توريس", "ST", 90],
  ["دافيد فيا", "ST", 90],
  ["ريفالدو", "LW/AM", 92],
  ["روماريو", "ST", 94],
  ["باتيستوتا", "ST", 92],
  ["غاري لينيكر", "ST", 90],
  ["كارلوس ألبرتو", "RB", 92],
  ["نيلتون سانتوس", "LB", 92],
  ["ريان غيغز", "LW", 92],
  ["بول سكولز", "CM", 92],
]);
Object.assign(LG, {
  "الدوري البرتغالي": [
    ["سبورتينغ لشبونة", 81],
    ["بنفيكا", 80],
    ["بورتو", 80],
    ["براغا", 74],
  ],
  "الدوري الهولندي": [
    ["آيندهوفن", 79],
    ["أياكس", 77],
    ["فينورد", 76],
    ["ألكمار", 70],
  ],
  "الدوري البرازيلي": [
    ["فلامنغو", 78],
    ["بالميراس", 78],
    ["كورينثيانز", 72],
    ["ساو باولو", 72],
    ["سانتوس", 70],
  ],
  "الدوري الأرجنتيني": [
    ["ريفر بليت", 77],
    ["بوكا جونيورز", 76],
    ["راسينغ", 70],
    ["إندبندينتي", 69],
  ],
  "الدوري التركي": [
    ["غلطة سراي", 77],
    ["فنربخشة", 77],
    ["بشكتاش", 74],
    ["طرابزون سبور", 70],
  ],
  "الدوري البلجيكي": [
    ["كلوب بروج", 74],
    ["أندرلخت", 73],
    ["جنك", 72],
    ["يونيون سان جيلواز", 72],
  ],
  "الدوري الأمريكي": [
    ["إنتر ميامي", 75],
    ["لوس أنجلوس إف سي", 72],
    ["سياتل ساوندرز", 70],
    ["كولومبوس كرو", 70],
  ],
  "الدوري المكسيكي": [
    ["كلوب أمريكا", 74],
    ["مونتيري", 73],
    ["تيغريس", 72],
    ["غوادالاخارا", 69],
  ],
  "الدوري الاسكتلندي": [
    ["سيلتيك", 72],
    ["رينجرز", 71],
    ["هارتس", 65],
    ["أبردين", 64],
  ],
  "الدوري الياباني": [
    ["فيسيل كوبي", 70],
    ["يوكوهاما مارينوس", 69],
    ["كاواساكي فرونتالي", 68],
    ["أوراوا ريدز", 68],
  ],
  "الدوري اليوناني": [
    ["أولمبياكوس", 72],
    ["باناثينايكوس", 70],
    ["باوك", 70],
    ["إيك أثينا", 69],
  ],
  "الدوري النمساوي": [
    ["ريد بول سالزبورغ", 72],
    ["ستورم غراتس", 68],
    ["رابيد فيينا", 67],
    ["لاسك", 66],
  ],
  "الدوري السويسري": [
    ["يانغ بويز", 70],
    ["بازل", 69],
    ["لوغانو", 65],
    ["لوزان", 64],
  ],
  "الدوري الدنماركي": [
    ["كوبنهاغن", 70],
    ["ميتييلاند", 67],
    ["بروندبي", 66],
    ["نوردشيلاند", 64],
  ],
  "الدوري المصري": [
    ["الأهلي", 74],
    ["الزمالك", 72],
    ["بيراميدز", 71],
    ["سيراميكا كليوباترا", 66],
    ["بيتروجت", 65],
    ["مودرن سبورت", 65],
    ["المصري البورسعيدي", 64],
    ["سموحة", 63],
    ["إنبي", 62],
    ["الاتحاد السكندري", 62],
  ],
});
LG["الدوري الإنجليزي"].push(
  ["وست هام", 76],
  ["برايتون", 75],
  ["كريستال بالاس", 74],
  ["فولهام", 73],
  ["برينتفورد", 73],
  ["إيفرتون", 71],
);
LG["الدوري الإسباني"].push(
  ["أتلتيك بلباو", 79],
  ["ريال بيتيس", 75],
  ["فالنسيا", 74],
);
LG["الدوري الإيطالي"].push(
  ["أتالانتا", 82],
  ["فيورنتينا", 76],
  ["بولونيا", 75],
);
LG["الدوري الألماني"].push(
  ["فرانكفورت", 77],
  ["شتوتغارت", 77],
  ["فولفسبورغ", 72],
);
LG["الدوري الفرنسي"].push(["ليل", 76], ["نيس", 75], ["رين", 75], ["لانس", 74]);
LG["الدوري السعودي"].push(["الشباب", 70], ["الاتفاق", 68], ["الفتح", 66]);
const show = (id) => {
  [
    "splash",
    "home",
    "players",
    "training",
    "settings",
    "game",
    "packs",
    "tactics",
    "market",
    "login",
    "tboard",
    "friend",
    "competitions",
    "ucl",
    "wc",
  ].forEach((s) => ($(s).hidden = s != id));
};
document
  .querySelectorAll(".back")
  .forEach((b) => (b.onclick = () => show("home")));
$("splash").onclick = () => show("home");
$("splash").onkeydown = (event) => {
  if (event.key === "Enter" || event.key === " ") {
    event.preventDefault();
    show("home");
  }
};
setTimeout(() => {
  if (!$("splash").hidden) show("home");
}, 6500);
$("bStart").onclick = () => show("game");
$("bCompetitions").onclick = () => show("competitions");
$("enterWC").onclick = () => openWC();
$("enterUCL").onclick = () => openUCL();
$("ucl-back").onclick = () => show("competitions");
$("bSet").onclick = () => show("settings");
$("bPlayers").onclick = () => {
  drawPlayers("");
  show("players");
};
function drawPlayers(q) {
  const l = P.filter((p) => p.n.includes(q)).sort((a, b) => b.r - a.r);
  $("pcount").textContent = l.length + " لاعب";
  $("plist").innerHTML = l
    .map(
      (p) =>
        `<div class="pr"><i class="av" style="background:${col(p.n)}">${ini(p.n)}</i><div class="mt">${p.n}<small>${p.pos.map((x) => L[x]).join(" / ")}</small></div><b style="color:var(--ac)">${p.r}</b></div>`,
    )
    .join("");
}
$("psearch").oninput = (e) => drawPlayers(e.target.value.trim());
let speed = 70;
document.querySelectorAll("[data-th]").forEach(
  (b) =>
    (b.onclick = () => {
      G.theme = b.dataset.th === "green" ? "green" : "gold";
      applySettings();
      save();
    }),
);
document.querySelectorAll("[data-sp]").forEach(
  (b) =>
    (b.onclick = () => {
      G.speed = Number(b.dataset.sp);
      applySettings();
      save();
    }),
);
const _r = render;
render = function () {
  _r();
  $("ov").textContent = lu
    .filter((x) => x != null)
    .reduce((a, i) => a + P[i].r, 0);
};
function play(opp) {
  clearInterval(timer);
  const S = lu.map((k, i) => ({ p: P[k], s: F[fm][i][0] }));
  const my = S.reduce((a, x) => a + x.p.r, 0),
    oo = opp[1] * 11;
  const want = Math.sign(my - oo);
  const lm = Math.max(0.5, Math.min(4, 1.4 * Math.exp((my - oo) / 150))),
    lo = Math.max(0.3, Math.min(4, 1.4 * Math.exp((oo - my) / 150)));
  const tot = S.reduce((a, x) => a + W[x.s], 0);
  const scorer = () => {
    let r = Math.random() * tot;
    for (const x of S) {
      r -= W[x.s];
      if (r <= 0) return x.p.n;
    }
    return S[S.length - 1].p.n;
  };
  let ev,
    a,
    b,
    n = 0;
  do {
    ev = [];
    a = 0;
    b = 0;
    for (let m = 1; m <= 90; m++) {
      if (Math.random() < lm / 90) {
        a++;
        ev.push([m, "⚽ هدف لفريقك! سجّله " + scorer(), 1]);
      }
      if (Math.random() < lo / 90) {
        b++;
        ev.push([m, "🥅 " + opp[0] + " يسجّل", 2]);
      }
    }
    n++;
  } while (Math.sign(a - b) != want && n < 1000);
  let min = 0;
  const draw = () => {
    const end = min >= 90,
      x = ev.filter((e) => e[0] <= min),
      sa = x.filter((e) => e[2] == 1).length,
      sb = x.length - sa;
    const res = a > b ? "🏆 فزت!" : a == b ? "🤝 تعادل" : "😬 خسرت";
    const lines = x.map((e) => [e[0], e[1]]);
    if (min >= 45) lines.push([45, "⏸️ نهاية الشوط الأول"]);
    lines.sort((p, q) => q[0] - p[0]);
    $("live").innerHTML =
      `<div class="mut" style="text-align:center;margin-top:10px">الأوفر: فريقك ${my} × ${oo} ${opp[0]}</div><div class="sb">فريقك ${sa} - ${sb} ${opp[0]}</div><div class="mut" style="text-align:center">${end ? "انتهت المباراة" : "الدقيقة " + min}</div>` +
      (end
        ? `<div class="sb">${res}</div><div style="text-align:center"><button id="again">أعد المباراة</button></div>`
        : "") +
      `<div style="margin-top:8px">${lines.map((l) => `<div class="lg">${l[0]}' ${l[1]}</div>`).join("")}</div>`;
    if (end) $("again").onclick = () => play(opp);
  };
  timer = setInterval(() => {
    min++;
    draw();
    if (min >= 90) clearInterval(timer);
  }, speed);
}
add([
  ["ساديو ماني", "LW/RW", 88],
  ["رياض محرز", "RW", 87],
  ["سون هيونغ مين", "LW", 87],
  ["ماركينيوس", "CB", 87],
  ["روبن دياز", "CB", 87],
  ["ساليبا", "CB", 87],
  ["ثياغو سيلفا", "CB", 88],
  ["كاسيميرو", "DM", 88],
  ["تيو هيرنانديز", "LB", 87],
  ["ألفونسو ديفيس", "LB", 86],
  ["جواو كانسيلو", "RB", 86],
  ["إيدرسون", "GK", 87],
  ["دوناروما", "GK", 87],
  ["أوبلاك", "GK", 88],
  ["محمد الشناوي", "GK", 80],
  ["شريف إكرامي", "GK", 78],
  ["أحمد فتحي", "RB", 78],
  ["محمد عبد المنعم", "CB", 76],
  ["رامي ربيعة", "CB", 77],
  ["إمام عاشور", "CM", 80],
  ["وسام أبو علي", "ST", 78],
  ["مصطفى محمد", "ST", 77],
  ["زيزو", "AM/LW", 79],
  ["مروان عطية", "DM/CM", 77],
  ["ياسر إبراهيم", "CB", 76],
]);
const st0 = P.length;
const SN = {
  GK: ["سامي", "هاني", "مجدي"],
  LB: ["ياسر", "طارق", "وليد"],
  RB: ["حسن", "عمر", "كريم"],
  CB: ["أحمد", "خالد", "محمود", "شادي"],
  DM: ["رامي", "وائل", "عماد"],
  CM: ["باسم", "تامر", "مروان"],
  AM: ["فادي", "هشام", "نادر"],
  LW: ["سيف", "زياد", "إيهاب"],
  RW: ["حازم", "أسامة", "جلال"],
  ST: ["مصطفى", "علي", "ماجد"],
};
Object.keys(SN).forEach((ps) =>
  SN[ps].forEach((n, i) =>
    P.push({ n: n + " (مبتدئ)", pos: [ps], r: 60 + i * 3, st: 1 }),
  ),
);
const LEG = new Set([
  "ياشين",
  "بوفون",
  "كاسياس",
  "شمايكل",
  "كافو",
  "فيليب لام",
  "باولو مالديني",
  "روبرتو كارلوس",
  "بيكنباور",
  "بوبي مور",
  "فرانكو باريزي",
  "كانافارو",
  "نيستا",
  "بيرلو",
  "لوثار ماتيوس",
  "روي كين",
  "ماكيليلي",
  "زيدان",
  "إنييستا",
  "تشافي",
  "بلاتيني",
  "مارادونا",
  "كرويف",
  "يوهان كرويف",
  "ريكيلمي",
  "كاكا",
  "بيليه",
  "رونالدو الظاهرة",
  "رونالدو",
  "رونالدينيو",
  "غارينشا",
  "جورج بيست",
  "تيري هنري",
  "بيريز دي ستيفانو",
  "غيرد مولر",
  "فان باستن",
  "إيوسيبيو",
  "بوشكاش",
  "ريو فيرديناند",
  "جون تيري",
  "إيدن هازارد",
  "لويس سواريز",
  "سيرجيو أغويرو",
  "زلاتان إبراهيموفيتش",
  "أرين روبن",
  "فرانك ريبيري",
  "باتريك فييرا",
  "فرناندو توريس",
  "دافيد فيا",
  "ريفالدو",
  "روماريو",
  "باتيستوتا",
  "غاري لينيكر",
  "كارلوس ألبرتو",
  "نيلتون سانتوس",
  "ريان غيغز",
  "بول سكولز",
  "أبو تريكة",
  "محمود الخطيب",
  "حسام حسن",
  "عصام الحضري",
  "جيرارد",
  "لامبارد",
  "ليليان تورام",
  "خافيير زانيتي",
  "ديشان",
  "بيرغكامب",
]);
const PK = {
  L: { c: 150, f: (i) => LEG.has(P[i].n) },
  H: { c: 100, f: (i) => P[i].r < 90 && !LEG.has(P[i].n) && !P[i].st },
  N: { c: 200, f: (i) => P[i].r >= 90 && !P[i].st },
};
const LGS = [
  "الدوري المصري",
  "الدوري الاسكتلندي",
  "الدوري السويسري",
  "الدوري الدنماركي",
  "الدوري النمساوي",
  "الدوري الياباني",
  "الدوري اليوناني",
  "الدوري المكسيكي",
  "الدوري الأمريكي",
  "الدوري البلجيكي",
  "الدوري الأرجنتيني",
  "الدوري التركي",
  "الدوري السعودي",
  "الدوري البرازيلي",
  "الدوري الهولندي",
  "الدوري البرتغالي",
  "الدوري الفرنسي",
  "الدوري الألماني",
  "الدوري الإيطالي",
  "الدوري الإسباني",
  "الدوري الإنجليزي",
].filter((k) => LG[k]);
const matchReward = (goalsFor, goalsAgainst, leagueIndex = 0) =>
  goalsFor > goalsAgainst
    ? 50 + 10 * Math.max(0, Math.trunc(Number(leagueIndex) || 0))
    : goalsFor === goalsAgainst
      ? 25
      : 0;
const leagueChampionReward = (leagueIndex) =>
  500 + 250 * Math.max(0, Math.trunc(Number(leagueIndex) || 0));
const KEY = "bestxi_v3";
const GUEST_KEY = "bestxi_guest_v1";
let authUser = null;
let cloudReady = false;
let needsReauth = false;
let cloudSaveTimer = null;
let cloudSaveChain = Promise.resolve();
const apiRequest = async (path, options = {}) => {
  const response = await fetch(path, {
    credentials: "same-origin",
    headers: { "Content-Type": "application/json", ...(options.headers || {}) },
    ...options,
    body: options.body ? JSON.stringify(options.body) : undefined,
  });
  const result = await response.json().catch(() => ({}));
  if (!response.ok) {
    const error = new Error(result.error || "تعذر الاتصال بالخادم.");
    error.status = response.status;
    throw error;
  }
  return result;
};
const currentGameState = () => {
  const state = JSON.parse(JSON.stringify(G));
  delete state.user;
  return state;
};
const normalizeUpgrades = (value) => {
  if (!value || typeof value !== "object" || Array.isArray(value)) return {};
  return Object.fromEntries(
    Object.entries(value).flatMap(([key, raw]) => {
      const index = Number(key);
      if (!Number.isInteger(index) || index < 0 || index >= P.length || P[index].mk || !Number.isInteger(raw)) return [];
      const max = Math.min(5, Math.max(0, 99 - P[index].r));
      const level = Math.max(0, Math.min(max, raw));
      return level ? [[index, level]] : [];
    }),
  );
};
const normalizeSitOut = (value) => {
  if (!value || typeof value !== "object" || Array.isArray(value)) return {};
  return Object.fromEntries(
    Object.entries(value).flatMap(([key, raw]) => {
      const index = Number(key);
      return Number.isInteger(index) && index >= 0 && index < P.length && raw === 1
        ? [[index, 1]]
        : [];
    }),
  );
};
const normalizeUCL = (value) => {
  if (!value || typeof value !== "object" || Array.isArray(value)) return null;
  const knownClubs = new Map(Object.values(LG).flat().map(([name, rating]) => [name, rating]));
  const opponents = Array.isArray(value.opponents)
    ? value.opponents.flatMap((team) => {
        if (!Array.isArray(team) || typeof team[0] !== "string" || !knownClubs.has(team[0])) return [];
        return [[team[0], knownClubs.get(team[0])]];
      }).slice(0, 4)
    : [];
  if (opponents.length !== 4) return null;
  const stage = Number.isInteger(value.stage) ? Math.max(0, Math.min(3, value.stage)) : 0;
  const status = ["playing", "out", "champ"].includes(value.status) ? value.status : "playing";
  return {
    stage,
    status,
    opponents,
    championReward: Number.isSafeInteger(value.championReward) ? Math.max(0, value.championReward) : 0,
    last: value.last && typeof value.last === "object"
      ? {
          opponent: String(value.last.opponent || "").slice(0, 80),
          goalsFor: Number.isInteger(value.last.goalsFor) ? Math.max(0, value.last.goalsFor) : 0,
          goalsAgainst: Number.isInteger(value.last.goalsAgainst) ? Math.max(0, value.last.goalsAgainst) : 0,
          advanced: value.last.advanced === true,
        }
      : null,
  };
};
const sendCloudSnapshot = () => {
  if (!authUser || !cloudReady) return;
  const snapshot = currentGameState();
  const sentVersion = authUser.balanceVersion;
  cloudSaveChain = cloudSaveChain
    .catch(() => {})
    .then(() =>
      apiRequest("/api/game/state", {
        method: "PUT",
        body: { state: snapshot, balanceVersion: sentVersion },
      }),
    )
    .then((result) => {
      if (!authUser) return;
      const adminChangedBalance = result.balanceVersion !== sentVersion;
      authUser.balanceVersion = result.balanceVersion;
      authUser.coins = result.coins;
      if (adminChangedBalance || G.coins === snapshot.coins) {
        G.coins = result.coins;
        try {
          localStorage.setItem(KEY, JSON.stringify(G));
        } catch {}
        upd();
      }
      const status = $("saveStatus");
      if (status) status.textContent = "تم حفظ تقدمك على حسابك";
    })
    .catch((error) => {
      if (error.status === 401 || error.status === 403) {
        authUser = null;
        cloudReady = false;
        needsReauth = true;
        upd();
        const status = $("saveStatus");
        if (status)
          status.textContent =
            "انتهت الجلسة أو أُوقف الحساب؛ سجّل الدخول مجددًا لمزامنة تقدمك.";
        return;
      }
      const status = $("saveStatus");
      if (status && authUser)
        status.textContent =
          "الخادم غير متاح؛ حفظك المحلي ما زال موجودًا على هذا الجهاز.";
    });
};
const queueCloudSave = () => {
  if (!authUser || !cloudReady) return;
  clearTimeout(cloudSaveTimer);
  cloudSaveTimer = setTimeout(() => {
    cloudSaveTimer = null;
    sendCloudSnapshot();
  }, 450);
};
const flushCloudSave = async () => {
  if (cloudSaveTimer) {
    clearTimeout(cloudSaveTimer);
    cloudSaveTimer = null;
    sendCloudSnapshot();
  }
  await cloudSaveChain;
};
const fresh = () => ({
  coins: 500,
  economyVersion: 1,
  owned: Array.from({ length: 31 }, (_, i) => st0 + i),
  lg: 0,
  played: {},
  done: [],
  fm: "4-3-3",
  squad: Array(11).fill(null),
  saves: [null, null, null, null],
  theme: "gold",
  speed: 70,
  upgrades: {},
  sitOut: {},
  ucl: null,
  wc: null,
});
let G = fresh();
try {
  const s = JSON.parse(localStorage.getItem(KEY));
  if (s && typeof s === "object" && !Array.isArray(s)) {
    G = { ...G, ...s };
    G.upgrades = s.upgrades && typeof s.upgrades === "object" && !Array.isArray(s.upgrades) ? s.upgrades : {};
    G.sitOut = normalizeSitOut(s.sitOut);
    const validOwned = Array.isArray(s.owned)
      ? [
          ...new Set(
            s.owned.filter(
              (i) => Number.isInteger(i) && i >= 0 && i < P.length,
            ),
          ),
        ]
      : [];
    G.owned = validOwned.length ? validOwned : fresh().owned;
    const economyWasReset = Number.isInteger(s.economyVersion) && s.economyVersion >= 1;
    G.economyVersion = 1;
    G.coins = economyWasReset && Number.isFinite(Number(s.coins))
      ? Math.max(0, Math.min(1_000_000_000, Math.floor(Number(s.coins))))
      : 500;
    G.lg = Number.isInteger(s.lg)
      ? Math.max(0, Math.min(LGS.length - 1, s.lg))
      : 0;
    G.done = Array.isArray(s.done)
      ? [...new Set(s.done.filter((matchIndex) => Number.isInteger(matchIndex) && matchIndex >= 0 && matchIndex < LG[LGS[G.lg]].length))]
      : [];
    G.played =
      s.played && typeof s.played === "object" && !Array.isArray(s.played)
        ? s.played
        : {};
    G.fm = F[s.fm] ? s.fm : "4-3-3";
    const squad = Array.isArray(s.squad) ? s.squad : [];
    G.squad = Array.from({ length: 11 }, (_, i) => {
      const player = squad[i];
      return Number.isInteger(player) && G.owned.includes(player)
        ? player
        : null;
    });
    G.saves = Array.from({ length: 4 }, (_, i) => {
      const slot = Array.isArray(s.saves) ? s.saves[i] : null;
      if (
        !slot ||
        typeof slot !== "object" ||
        !F[slot.fm] ||
        !Array.isArray(slot.lu)
      )
        return null;
      return {
        fm: slot.fm,
        lu: Array.from({ length: 11 }, (_, j) => {
          const player = slot.lu[j];
          return Number.isInteger(player) && G.owned.includes(player)
            ? player
            : null;
        }),
        tac:
          Number.isInteger(slot.tac) && slot.tac >= 0 && slot.tac < 6
            ? slot.tac
            : 5,
        ov: Number.isFinite(slot.ov) ? Math.max(0, Math.floor(slot.ov)) : 0,
      };
    });
    G.user =
      s.user && typeof s.user === "object"
        ? {
            name: String(s.user.name || "")
              .trim()
              .slice(0, 24),
            team: String(s.user.team || "")
              .trim()
              .slice(0, 24),
          }
        : null;
    if (!G.user?.name || !G.user?.team) G.user = null;
    G.theme = s.theme === "green" ? "green" : "gold";
    G.speed = [25, 70, 140].includes(s.speed) ? s.speed : 70;
    G.ucl = normalizeUCL(s.ucl);
    G.wc = s.wc && typeof s.wc === "object" ? s.wc : null;
    if (!economyWasReset) localStorage.setItem(KEY, JSON.stringify(G));
  }
} catch (e) {}
fm = G.fm;
lu = G.squad.slice();
const save = () => {
  try {
    G.fm = fm;
    G.squad = lu.slice();
    localStorage.setItem(KEY, JSON.stringify(G));
    const status = $("saveStatus");
    if (status)
      status.textContent = authUser
        ? "جارٍ حفظ تقدمك على حسابك…"
        : "تم حفظ تقدمك محليًا على هذا الجهاز";
    queueCloudSave();
    return true;
  } catch (e) {}
  const status = $("saveStatus");
  if (status)
    status.textContent = "تعذّر الحفظ في هذا المتصفح؛ احتفظ بنسخة من تشكيلاتك.";
  return false;
};
const applySettings = () => {
  document.documentElement.dataset.theme = G.theme;
  speed = G.speed;
};
applySettings();
const upd = () => {
  document
    .querySelectorAll(".cn")
    .forEach((e) => (e.textContent = G.coins.toLocaleString("en")));
  $("lgn").textContent = LGS[G.lg];
  $("hi").textContent = G.user
    ? "👤 " + G.user.name + " — 🛡️ " + G.user.team
    : "";
  $("bLogin").textContent = authUser
    ? "👤 حساب اللاعب: " + authUser.name
    : "👤 دخول / إنشاء حساب";
  $("bLogout").hidden = !authUser;
  $("adminLink").hidden = !authUser || authUser.role !== "admin";
};
const ovf = (s) => (s / 9) * 1.5,
  myOv = () =>
    ovf(
      lu.reduce((a, i, s) => a + (i != null ? eff(P[i], F[fm][s][0]) : 0), 0),
    ),
  opOv = (r) => ovf(r * 11);
const _r2 = render;
render = function () {
  _r2();
  $("ov").textContent = Math.round(myOv());
  save();
};
function drawPlayers(q) {
  const own = new Set(G.owned);
  const l = P.map((p, k) => [p, k])
    .filter(([p]) => p.n.includes(q))
    .sort((a, b) => b[0].r - a[0].r);
  $("pcount").textContent = "تملك " + G.owned.length + " من " + P.length;
  $("plist").innerHTML = l
    .map(
      ([p, k]) =>
        `<div class="pr" style="opacity:${own.has(k) ? 1 : 0.45}"><i class="av" style="background:${col(p.n)}">${ini(p.n)}</i><div class="mt">${p.n}<small>${p.pos.map((x) => L[x]).join(" / ")}${own.has(k) ? " · ✓ معك" : ""}</small></div><b style="color:var(--ac)">${p.r}</b></div>`,
    )
    .join("");
}
function open(i) {
  cur = i;
  const pos = F[fm][i][0],
    own = new Set(G.owned);
  const list = P.map((p, k) => [p, k])
    .filter(([p, k]) => p.pos.includes(pos) && own.has(k))
    .sort((a, b) => b[0].r - a[0].r);
  $("panel").innerHTML =
    `<b>${L[pos]}</b>` +
    (lu[i] != null
      ? ` <button id="rm" style="margin-inline-start:8px">إزالة</button>`
      : "") +
    `<div style="height:10px"></div>` +
    (list.length
      ? ""
      : `<div class="mut">ما عندك لاعب في هذا المركز، افتح باكات!</div>`) +
    list
      .map(
        ([p, k]) =>
          `<button class="it" data-k="${k}" ${lu.includes(k) && lu[i] != k ? "disabled" : ""}><span style="display:flex;align-items:center;gap:8px"><i class="av" style="background:${col(p.n)}">${ini(p.n)}</i>${p.n}</span><span class="mut">${p.r}</span></button>`,
      )
      .join("");
  $("panel")
    .querySelectorAll(".it")
    .forEach(
      (b) =>
        (b.onclick = () => {
          lu[cur] = +b.dataset.k;
          close();
          render();
        }),
    );
  const rm = $("rm");
  if (rm)
    rm.onclick = () => {
      lu[cur] = null;
      close();
      render();
    };
  $("sheet").classList.add("show");
}
$("auto").onclick = () => {
  lu = Array(11).fill(null);
  const own = new Set(G.owned);
  const order = F[fm]
    .map((s, i) => [
      i,
      P.filter((p, k) => own.has(k) && p.pos.includes(s[0])).length,
    ])
    .sort((a, b) => a[1] - b[1]);
  order.forEach(([i]) => {
    const pos = F[fm][i][0];
    const c = P.map((p, k) => [p, k])
      .filter(([p, k]) => own.has(k) && p.pos.includes(pos) && !lu.includes(k))
      .sort((a, b) => b[0].r - a[0].r)[0];
    if (c) lu[i] = c[1];
  });
  render();
};
$("pl").onclick = () => {
  const m = $("match");
  if (lu.includes(null)) {
    m.innerHTML = `<div class="card">أكمل التشكيل (11 لاعب) أولًا، أو اضغط «أفضل تشكيل».</div>`;
    m.scrollIntoView({ behavior: "smooth" });
    return;
  }
  m.innerHTML = `<div class="card"><b>اختر الدوري ثم الخصم</b><div class="row" style="margin:8px 0"><select id="lg">${LGS.slice(
    0,
    G.lg + 1,
  )
    .map(
      (k, i) =>
        `<option value="${i}" ${i == G.lg ? "selected" : ""}>${k}</option>`,
    )
    .join("")}</select></div><div id="tl"></div><div id="live"></div></div>`;
  const draw = () => {
    const li = +$("lg").value,
      k = LGS[li],
      pl = G.played[k] || [];
    $("tl").innerHTML =
      LG[k]
        .map(
          (t, j) =>
            `<button class="it" data-j="${j}"><span>${pl.includes(j) ? "✅ " : ""}${t[0]}</span><span class="mut">أوفر ${Math.round(opOv(t[1]))}</span></button>`,
        )
        .join("") +
      `<div class="mut">لعبت ${pl.length} من ${LG[k].length}</div>`;
    $("tl")
      .querySelectorAll(".it")
      .forEach(
        (b) => (b.onclick = () => play(LG[k][+b.dataset.j], li, +b.dataset.j)),
      );
  };
  $("lg").onchange = draw;
  draw();
  m.scrollIntoView({ behavior: "smooth" });
};
function play(opp, li, j) {
  clearInterval(timer);
  const S = lu.map((k, i) => ({ p: P[k], s: F[fm][i][0] }));
  const my = myOv(),
    oo = opOv(opp[1]),
    want = Math.sign(my - oo);
  const lm = Math.max(0.5, Math.min(4, 1.4 * Math.exp((my - oo) / 15))),
    lo = Math.max(0.3, Math.min(4, 1.4 * Math.exp((oo - my) / 15)));
  const tot = S.reduce((a, x) => a + W[x.s], 0);
  const scorer = () => {
    let r = Math.random() * tot;
    for (const x of S) {
      r -= W[x.s];
      if (r <= 0) return x.p.n;
    }
    return S[S.length - 1].p.n;
  };
  let ev,
    a,
    b,
    n = 0;
  do {
    ev = [];
    a = 0;
    b = 0;
    for (let m = 1; m <= 90; m++) {
      if (Math.random() < lm / 90) {
        a++;
        ev.push([m, "⚽ هدف لفريقك! سجّله " + scorer(), 1]);
      }
      if (Math.random() < lo / 90) {
        b++;
        ev.push([m, "🥅 " + opp[0] + " يسجّل", 2]);
      }
    }
    n++;
  } while (Math.sign(a - b) != want && n < 1000);
  let min = 0,
    msg = "";
  const finish = () => {
    const rw = a > b ? 50 + 10 * li : a == b ? 20 : 10;
    G.coins += rw;
    msg = `+${rw} 🪙`;
    const k = LGS[li];
    G.played[k] = G.played[k] || [];
    if (!G.played[k].includes(j)) G.played[k].push(j);
    if (li == G.lg && G.played[k].length >= LG[k].length) {
      if (G.lg < LGS.length - 1) {
        G.lg++;
        msg += ` · 🎉 تأهلت إلى ${LGS[G.lg]}`;
      } else msg += " · 🏆 أنهيت كل الدوريات!";
    }
    save();
    upd();
  };
  const draw = () => {
    const end = min >= 90,
      x = ev.filter((e) => e[0] <= min),
      sa = x.filter((e) => e[2] == 1).length,
      sb = x.length - sa;
    const res = a > b ? "🏆 فزت!" : a == b ? "🤝 تعادل" : "😬 خسرت";
    const lines = x.map((e) => [e[0], e[1]]);
    if (min >= 45) lines.push([45, "⏸️ نهاية الشوط الأول"]);
    lines.sort((p, q) => q[0] - p[0]);
    $("live").innerHTML =
      `<div class="mut" style="text-align:center;margin-top:10px">الأوفر: فريقك ${Math.round(my)} × ${Math.round(oo)} ${opp[0]}</div><div class="sb">فريقك ${sa} - ${sb} ${opp[0]}</div><div class="mut" style="text-align:center">${end ? "انتهت المباراة" : "الدقيقة " + min}</div>` +
      (end
        ? `<div class="sb">${res}</div><div style="text-align:center">${msg}</div><div style="text-align:center;margin-top:6px"><button id="again">أعد المباراة</button></div>`
        : "") +
      `<div style="margin-top:8px">${lines.map((l) => `<div class="lg">${l[0]}' ${l[1]}</div>`).join("")}</div>`;
    if (end) $("again").onclick = () => play(opp, li, j);
  };
  timer = setInterval(() => {
    min++;
    if (min == 90) finish();
    draw();
    if (min >= 90) clearInterval(timer);
  }, speed);
}
$("bPacks").onclick = () => {
  upd();
  $("pres").innerHTML = "";
  show("packs");
};
document.querySelectorAll("[data-pk]").forEach(
  (b) =>
    (b.onclick = () => {
      const pk = PK[b.dataset.pk];
      if (G.coins < pk.c) {
        $("pres").innerHTML =
          `<div class="card">رصيدك لا يكفي. العب مباريات لتجمع كوين.</div>`;
        return;
      }
      const ids = P.map((p, i) => i).filter(pk.f),
        id = ids[Math.floor(Math.random() * ids.length)],
        p = P[id];
      G.coins -= pk.c;
      let note = "لاعب جديد ✨";
      if (G.owned.includes(id)) {
        const back = Math.round(pk.c * 0.3);
        G.coins += back;
        note = `مكرر، رجع لك ${back} 🪙`;
      } else G.owned.push(id);
      save();
      upd();
      $("pres").innerHTML =
        `<div class="card rv"><i class="av" style="background:${col(p.n)}">${ini(p.n)}</i><div class="dev" style="font-size:1.3rem">${p.n}</div><div>${p.pos.map((x) => L[x]).join(" / ")}</div><div class="sb">${p.r}</div><div class="mut">${note}</div></div>`;
    }),
);
const rs = document.createElement("button");
rs.textContent = "إعادة تعيين التقدم";
rs.style.marginTop = "10px";
rs.onclick = () => {
  if (!window.confirm("متأكد إنك عايز تمسح كل تقدمك وتبدأ من جديد؟")) return;
  G = fresh();
  fm = G.fm;
  lu = G.squad.slice();
  applySettings();
  save();
  upd();
  render();
  drawSaves();
};
$("settings").appendChild(rs);
const RN = [
  ["أحمد الشناوي", 66],
  ["محمد أبو جبل", 65],
  ["مصطفى شوبير", 64],
  ["علي معلول", 68],
  ["أحمد فتوح", 66],
  ["محمد عبد الشافي", 65],
  ["محمد هاني", 67],
  ["ربيع ياسين", 65],
  ["أحمد رمضان بيكهام", 64],
  ["محمود وحيد", 66],
  ["أحمد حجازي", 67],
  ["علي جبر", 65],
  ["أيمن أشرف", 64],
  ["حمدي فتحي", 67],
  ["عمرو السولية", 66],
  ["طارق حامد", 65],
  ["ناصر ماهر", 66],
  ["أكرم توفيق", 65],
  ["محمد شحاتة", 64],
  ["محمد مجدي أفشة", 68],
  ["طاهر محمد طاهر", 66],
  ["رمضان صبحي", 66],
  ["شيكابالا", 67],
  ["أحمد عبد القادر", 65],
  ["محمود كهربا", 66],
  ["أشرف بن شرقي", 68],
  ["مصطفى فتحي", 65],
  ["عبد الله السعيد", 66],
  ["محمد شريف", 68],
  ["ناصر منسي", 66],
  ["بيرسي تاو", 67],
];
P.slice(st0).forEach((p, i) => {
  p.n = RN[i][0];
  p.r = RN[i][1];
});
// EA FC 27 base OVRs and FUT.GG FC 27 Base Icon OVRs; only verified name matches are included.
const FC27_OVR_BY_INDEX = {
  1: 92,
  2: 84,
  3: 90,
  4: 89,
  6: 91,
  7: 89,
  8: 89,
  9: 89,
  10: 93,
  11: 90,
  12: 89,
  13: 78,
  15: 93,
  16: 90,
  18: 91,
  19: 90,
  20: 89,
  21: 89,
  23: 90,
  24: 80,
  25: 90,
  26: 89,
  27: 88,
  28: 85,
  30: 94,
  31: 92,
  32: 91,
  34: 83,
  35: 89,
  36: 89,
  37: 95,
  38: 93,
  39: 88,
  40: 90,
  41: 86,
  42: 95,
  43: 85,
  44: 94,
  45: 93,
  46: 93,
  47: 90,
  48: 91,
  50: 91,
  51: 91,
  53: 92,
  54: 93,
  55: 94,
  56: 90,
  57: 85,
  58: 88,
  59: 91,
  60: 91,
  61: 92,
  62: 90,
  63: 89,
  64: 90,
  65: 90,
  66: 87,
  68: 89,
  69: 88,
  70: 87,
  71: 89,
  72: 89,
  73: 86,
  74: 86,
  76: 90,
  77: 89,
  78: 88,
  79: 89,
  80: 89,
  81: 83,
  88: 84,
  89: 89,
  92: 79,
  93: 89,
  94: 91,
  96: 88,
  97: 88,
  98: 88,
  100: 90,
  102: 89,
  103: 89,
  104: 91,
  107: 89,
  108: 83,
  109: 84,
  110: 85,
  111: 87,
  112: 86,
  113: 87,
  115: 80,
  116: 84,
  117: 84,
  118: 84,
  119: 85,
  120: 89,
  121: 88,
  125: 74,
  128: 67,
  129: 73,
  165: 89,
  168: 82,
  169: 89,
  170: 90,
  171: 88,
  175: 87,
  176: 86,
  177: 81,
  178: 76,
  179: 79,
  181: 71,
  182: 83,
  185: 84,
  186: 85,
  187: 81,
  188: 80,
  189: 80,
  190: 80,
  191: 80,
  197: 82,
  199: 85,
  201: 77,
  202: 79,
  204: 81,
  205: 78,
  209: 76,
  211: 77,
  212: 81,
  213: 90,
  214: 87,
  216: 84,
  217: 84,
  219: 77,
  221: 80,
  229: 80,
  230: 81,
  231: 90,
  232: 82,
  233: 79,
  237: 78,
  242: 78,
  246: 72,
  249: 91,
  251: 89,
  252: 89,
  253: 89,
  254: 90,
  256: 88,
  257: 89,
  258: 88,
  259: 76,
  260: 90,
  261: 88,
  264: 89,
  265: 91,
  268: 87,
  269: 88,
  270: 84,
  271: 85,
  272: 81,
  273: 79,
  280: 88,
  281: 89,
  282: 88,
  286: 90,
  287: 89,
  288: 88,
  293: 71,
  295: 81,
  296: 76,
  297: 79,
  299: 81,
  302: 74,
  306: 81,
  312: 75,
};
Object.entries(FC27_OVR_BY_INDEX).forEach(([index, rating]) => {
  if (P[Number(index)] && P[Number(index)].n !== "اسلام عطية") {
    P[Number(index)].r = rating;
  }
});
const ME = "فريقك";
function ensureSeason() {
  if (!G.tb || G.tbLg !== G.lg) {
    const ts = LG[LGS[G.lg]];
    G.tb = {};
    G.tb[ME] = { p: 0, pts: 0, gf: 0, ga: 0 };
    ts.forEach((t) => (G.tb[t[0]] = { p: 0, pts: 0, gf: 0, ga: 0 }));
    G.done = [];
    G.tbLg = G.lg;
    G.fin = null;
  }
}
const ranked = () =>
  Object.entries(G.tb).sort(
    (a, b) =>
      b[1].pts - a[1].pts ||
      b[1].gf - b[1].ga - (a[1].gf - a[1].ga) ||
      b[1].gf - a[1].gf,
  );
const pois = (l) => {
  const e = Math.exp(-l);
  let k = 0,
    p = 1;
  do {
    k++;
    p *= Math.random();
  } while (p > e);
  return k - 1;
};
function rec(x, gx, y, gy) {
  const X = G.tb[x],
    Y = G.tb[y];
  X.p++;
  Y.p++;
  X.gf += gx;
  X.ga += gy;
  Y.gf += gy;
  Y.ga += gx;
  if (gx > gy) X.pts += 3;
  else if (gx < gy) Y.pts += 3;
  else {
    X.pts++;
    Y.pts++;
  }
}
function aiRound(j) {
  const ts = LG[LGS[G.lg]],
    idx = ts
      .map((t, i) => i)
      .filter((i) => i != j)
      .sort(() => Math.random() - 0.5);
  for (let q = 0; q + 1 < idx.length; q += 2) {
    const A = ts[idx[q]],
      B = ts[idx[q + 1]];
    rec(
      A[0],
      pois(Math.min(4, 1.35 * Math.exp((A[1] - B[1]) / 12))),
      B[0],
      pois(Math.min(4, 1.35 * Math.exp((B[1] - A[1]) / 12))),
    );
  }
}
function drawTb() {
  const k = LGS[G.lg],
    N = LG[k].length,
    rk = ranked();
  $("tbl").innerHTML =
    `<b>${k}</b><div class="mut">لعبت ${G.done.length} من ${N} · الأول فقط يتأهل للدوري التالي</div><div class="mut">مكافأة المباراة: فوز ${50 + 10 * G.lg} · تعادل 25 · خسارة 0 كوين</div><div class="pr mut"><span style="width:22px">#</span><span class="mt">الفريق</span><span style="width:34px">لعب</span><span style="width:34px;text-align:center">نقاط</span></div>` +
    rk
      .map(
        (e, i) =>
          `<div class="pr" style="${e[0] == ME ? "font-weight:700;color:var(--ac);" : ""}${i == 0 ? "border-bottom:2px solid var(--ac)" : ""}"><span style="width:22px">${i + 1}</span><span class="mt">${e[0] == ME ? escapeHTML((G.user && G.user.team) || ME) : escapeHTML(e[0])}</span><span style="width:34px">${e[1].p}</span><b style="width:34px;text-align:center">${e[1].pts}</b></div>`,
      )
      .join("");
  const last = G.lg >= LGS.length - 1,
    f = G.fin;
  $("act").innerHTML = f
    ? `<div class="card">${f.q ? (last ? "🏆 أنهيت كل الدوريات! المركز " : "🎉 تأهلت للدوري التالي! المركز ") + f.rank : "😕 المركز " + f.rank + " — لازم تحتل المركز الأول"}${f.championReward ? `<div class="mut">مكافأة بطل الدوري: +${f.championReward.toLocaleString("en")} كوين</div>` : ""}</div><button class="pri big" id="ns">${f.q && !last ? "ابدأ الدوري التالي" : "موسم جديد"}</button>`
    : `<button class="pri big" id="go">⚽ ابدأ مباراة</button>`;
  if (f)
    $("ns").onclick = () => {
      if (f.q && !last) G.lg++;
      G.tb = null;
      ensureSeason();
      save();
      upd();
      $("live").innerHTML = "";
      drawTb();
    };
  else
    $("go").onclick = () => {
      if (lu.includes(null)) {
        $("live").innerHTML = `<div class="card">أكمل التشكيل أولًا.</div>`;
        return;
      }
      const rem = LG[k].map((t, j) => j).filter((j) => !G.done.includes(j));
      const j = rem[Math.floor(Math.random() * rem.length)];
      play(LG[k][j], G.lg, j);
    };
}
$("pl").onclick = () => {
  const m = $("match");
  if (lu.includes(null)) {
    m.innerHTML = `<div class="card">أكمل التشكيل (11 لاعب) أولًا، أو اضغط «أفضل تشكيل».</div>`;
    m.scrollIntoView({ behavior: "smooth" });
    return;
  }
  ensureSeason();
  m.innerHTML = `<div class="card"><div id="tbl"></div><div id="act" style="margin-top:10px"></div><div id="live"></div></div>`;
  drawTb();
  m.scrollIntoView({ behavior: "smooth" });
};
function play(opp, li, j) {
  clearInterval(timer);
  $("act").innerHTML = "";
  const S = lu.map((k, i) => ({ p: P[k], s: F[fm][i][0] }));
  const my = myOv(),
    oo = opOv(opp[1]),
    want = Math.sign(my - oo);
  const lm = Math.max(0.5, Math.min(4, 1.4 * Math.exp((my - oo) / 15))),
    lo = Math.max(0.3, Math.min(4, 1.4 * Math.exp((oo - my) / 15)));
  const tot = S.reduce((a, x) => a + W[x.s], 0);
  const scorer = () => {
    let r = Math.random() * tot;
    for (const x of S) {
      r -= W[x.s];
      if (r <= 0) return x.p.n;
    }
    return S[S.length - 1].p.n;
  };
  let ev,
    a,
    b,
    n = 0;
  do {
    ev = [];
    a = 0;
    b = 0;
    for (let m = 1; m <= 90; m++) {
      if (Math.random() < lm / 90) {
        a++;
        ev.push([m, "⚽ هدف لفريقك! سجّله " + scorer(), 1]);
      }
      if (Math.random() < lo / 90) {
        b++;
        ev.push([m, "🥅 " + opp[0] + " يسجّل", 2]);
      }
    }
    n++;
  } while (Math.sign(a - b) != want && n < 1000);
  let min = 0,
    msg = "";
  const finish = () => {
    const rw = a > b ? 50 + 10 * li : a == b ? 20 : 10;
    G.coins += rw;
    msg = `+${rw} 🪙`;
    rec(ME, a, opp[0], b);
    G.done.push(j);
    aiRound(j);
    if (G.done.length >= LG[LGS[li]].length) {
      const rank = ranked().findIndex((e) => e[0] == ME);
      G.fin = { rank: rank + 1, q: rank < 2 };
    }
    save();
    upd();
    drawTb();
  };
  const draw = () => {
    const end = min >= 90,
      x = ev.filter((e) => e[0] <= min),
      sa = x.filter((e) => e[2] == 1).length,
      sb = x.length - sa;
    const res = a > b ? "🏆 فزت!" : a == b ? "🤝 تعادل" : "😬 خسرت";
    const lines = x.map((e) => [e[0], e[1]]);
    if (min >= 45) lines.push([45, "⏸️ نهاية الشوط الأول"]);
    lines.sort((p, q) => q[0] - p[0]);
    $("live").innerHTML =
      `<div class="sb">فريقك ${sa} - ${sb} ${opp[0]}</div><div class="mut" style="text-align:center">${end ? "انتهت المباراة" : "الدقيقة " + min}</div>` +
      (end
        ? `<div class="sb">${res}</div><div style="text-align:center">${msg}</div>`
        : "") +
      `<div style="margin-top:8px">${lines.map((l) => `<div class="lg">${l[0]}' ${l[1]}</div>`).join("")}</div>`;
  };
  timer = setInterval(() => {
    min++;
    if (min == 90) finish();
    draw();
    if (min >= 90) clearInterval(timer);
  }, speed);
}
function eff(p, pos) {
  const index = P.indexOf(p);
  const rating = index >= 0 && !p.mk ? p.r + (G.upgrades?.[index] || 0) : p.r;
  return p.pos.includes(pos) ? rating : rating - (pos == "GK" ? 30 : 10);
}
const gD = (n) =>
  n == 1
    ? ["CB"]
    : n == 2
      ? ["CB", "CB"]
      : n == 3
        ? ["CB", "CB", "CB"]
        : ["LB", ...Array(n - 2).fill("CB"), "RB"];
const gA = (n) =>
  n == 1
    ? ["ST"]
    : n == 2
      ? ["ST", "ST"]
      : ["LW", ...Array(n - 2).fill("ST"), "RW"];
function gen(sp) {
  const sl = [["GK", 50, 91]],
    n = sp.length;
  sp.forEach((ln, li) => {
    const y = n == 1 ? 40 : 74 - li * (60 / (n - 1)),
      rows = ln.length > 5 ? 2 : 1,
      per = Math.ceil(ln.length / rows);
    for (let r = 0; r < rows; r++) {
      const seg = ln.slice(r * per, (r + 1) * per),
        yy = y + (rows == 2 ? (r ? 5 : -5) : 0);
      seg.forEach((k, i) =>
        sl.push([k, (100 * (i + 1)) / (seg.length + 1), yy]),
      );
    }
  });
  return sl;
}
const W5 = ["LW", "CM", "DM", "CM", "RW"];
Object.assign(F, {
  "4-1-2-1-2": gen([gD(4), ["DM"], ["CM", "CM"], ["AM"], gA(2)]),
  "4-2-2-1-1": gen([gD(4), ["DM", "DM"], ["CM", "CM"], ["AM"], ["ST"]]),
  "3-3-4": gen([gD(3), ["CM", "CM", "CM"], gA(4)]),
  "5-3-2": gen([gD(5), ["CM", "DM", "CM"], gA(2)]),
  "2-5-3": gen([gD(2), W5, gA(3)]),
  "4-5-1": gen([gD(4), W5, gA(1)]),
  "10-1": gen([gD(9), gA(1)]),
  "9-2": gen([gD(8), gA(2)]),
  "2-9": gen([gD(1), gA(9)]),
  "1-10": gen([gA(10)]),
});
function open(i) {
  cur = i;
  const pos = F[fm][i][0];
  const list = G.owned
    .map((k) => [P[k], k])
    .sort((a, b) => eff(b[0], pos) - eff(a[0], pos));
  $("panel").innerHTML =
    `<b>${L[pos]}</b>` +
    (lu[i] != null
      ? ` <button id="rm" style="margin-inline-start:8px">إزالة</button>`
      : "") +
    `<div class="mut" style="margin:6px 0 10px">⚠️ = خارج مركزه، يخسر 10 نقاط من تقييمه (30 للحارس)</div>` +
    list
      .map(
        ([p, k]) =>
          `<button class="it" data-k="${k}" ${lu.includes(k) && lu[i] != k ? "disabled" : ""}><span style="display:flex;align-items:center;gap:8px"><i class="av" style="background:${col(p.n)}">${ini(p.n)}</i>${p.n}${p.pos.includes(pos) ? "" : " ⚠️"}</span><span class="mut">${eff(p, pos)}</span></button>`,
      )
      .join("");
  $("panel")
    .querySelectorAll(".it")
    .forEach(
      (b) =>
        (b.onclick = () => {
          lu[cur] = +b.dataset.k;
          close();
          render();
        }),
    );
  const rm = $("rm");
  if (rm)
    rm.onclick = () => {
      lu[cur] = null;
      close();
      render();
    };
  $("sheet").classList.add("show");
}
$("auto").onclick = () => {
  lu = Array(11).fill(null);
  const own = G.owned.slice();
  const order = F[fm]
    .map((s, i) => [i, own.filter((k) => P[k].pos.includes(s[0])).length])
    .sort((a, b) => a[1] - b[1]);
  order.forEach(([i]) => {
    const pos = F[fm][i][0];
    const c = own
      .filter((k) => !lu.includes(k))
      .sort((a, b) => eff(P[b], pos) - eff(P[a], pos))[0];
    if (c != null) lu[i] = c;
  });
  render();
};
const T = ["هجومي", "ضغط عالٍ", "استحواذ", "دفاعي", "هجمات مرتدة", "متوازن"];
let tac = 5;
const tbn = (m, t) => [0, 3, 2, 0, -2, -3][(m - t + 6) % 6];
const td = document.createElement("div");
td.className = "row";
td.innerHTML = `<span class="mut" style="align-self:center">التكتيك:</span><select id="tac">${T.map((t, i) => `<option value="${i}" ${i == 5 ? "selected" : ""}>${t}</option>`).join("")}</select><span class="mut" id="tach" style="flex-basis:100%"></span>`;
$("fm").after(td);
const hint = () => {
  $("tach").textContent =
    `قوي ضد: ${T[(tac + 5) % 6]}، ${T[(tac + 4) % 6]} · ضعيف ضد: ${T[(tac + 1) % 6]}، ${T[(tac + 2) % 6]} (أسلوب الخصم مخفي حتى نهاية المباراة)`;
};
$("tac").onchange = (e) => {
  tac = +e.target.value;
  hint();
};
hint();
let mode = "league";
const setHead = () => {
  document.querySelector("#game h1").textContent =
    mode == "free" ? "🌍 مباراة ودية" : "⚽ الدوري";
  $("match").innerHTML = "";
};
$("bStart").onclick = () => {
  mode = "league";
  setHead();
  show("game");
};
$("bFree").onclick = () => {
  mode = "free";
  setHead();
  show("game");
};
function freeBtn() {
  $("act").innerHTML =
    `<button class="pri big" id="fgo">⚽ ابدأ المباراة</button>`;
  $("fgo").onclick = () => {
    if (lu.includes(null)) {
      $("live").innerHTML = `<div class="card">أكمل التشكيل أولًا.</div>`;
      return;
    }
    play(LG[$("fl").value][+$("ft").value], -1, 0);
  };
}
function renderFree() {
  const m = $("match");
  if (lu.includes(null)) {
    m.innerHTML = `<div class="card">أكمل التشكيل (11 لاعب) أولًا، أو اضغط «أفضل تشكيل».</div>`;
    m.scrollIntoView({ behavior: "smooth" });
    return;
  }
  m.innerHTML = `<div class="card"><b>مباراة ودية (بدون كوين أو نقاط)</b><div class="row" style="margin:8px 0"><select id="fl">${Object.keys(
    LG,
  )
    .map((k) => `<option>${k}</option>`)
    .join(
      "",
    )}</select><select id="ft"></select></div><div id="act"></div><div id="live"></div></div>`;
  const fill = () => {
    $("ft").innerHTML = LG[$("fl").value]
      .map((t, i) => `<option value="${i}">${t[0]}</option>`)
      .join("");
  };
  $("fl").onchange = fill;
  fill();
  freeBtn();
  m.scrollIntoView({ behavior: "smooth" });
}
const _pl = $("pl").onclick;
$("pl").onclick = () => {
  mode == "free" ? renderFree() : _pl();
};
function play(opp, li, j) {
  clearInterval(timer);
  $("act").innerHTML = "";
  const S = lu.map((k, i) => ({ p: P[k], s: F[fm][i][0] }));
  const ts = [...opp[0]].reduce((a, c) => a + c.charCodeAt(0), 0) % 6,
    bonus = ((b) => (b > 0 ? b * (G.cq || 1) : b * (2 - (G.cq || 1))))(
      tbn(tac, ts),
    );
  const my = myOv() * (1 + bonus * 0.012),
    oo = opOv(opp[1]),
    want = my > oo + 2 ? 1 : my < oo - 2 ? -1 : 0;
  const lm = Math.max(0.5, Math.min(4, 1.4 * Math.exp((my - oo) / 15))),
    lo = Math.max(0.3, Math.min(4, 1.4 * Math.exp((oo - my) / 15)));
  const tot = S.reduce((a, x) => a + W[x.s], 0);
  const scorer = () => {
    let r = Math.random() * tot;
    for (const x of S) {
      r -= W[x.s];
      if (r <= 0) return x.p.n;
    }
    return S[S.length - 1].p.n;
  };
  let ev,
    a,
    b,
    n = 0;
  do {
    ev = [];
    a = 0;
    b = 0;
    for (let m = 1; m <= 90; m++) {
      if (Math.random() < lm / 90) {
        a++;
        ev.push([m, "⚽ هدف لفريقك! سجّله " + scorer(), 1]);
      }
      if (Math.random() < lo / 90) {
        b++;
        ev.push([m, "🥅 " + opp[0] + " يسجّل", 2]);
      }
    }
    n++;
  } while (Math.sign(a - b) != want && n < 1000);
  let min = 0,
    msg = "";
  const finish = () => {
    if (li < 0) {
      msg = "مباراة ودية — بدون كوين";
      freeBtn();
      return;
    }
    const rw = a > b ? 50 : a == b ? 25 : 0;
    G.coins += rw;
    msg = `+${rw} 🪙`;
    rec(ME, a, opp[0], b);
    G.done.push(j);
    aiRound(j);
    if (G.done.length >= LG[LGS[li]].length) {
      const rank = ranked().findIndex((e) => e[0] == ME);
      G.fin = { rank: rank + 1, q: rank < 1 };
    }
    save();
    upd();
    drawTb();
  };
  const draw = () => {
    const end = min >= 90,
      x = ev.filter((e) => e[0] <= min),
      sa = x.filter((e) => e[2] == 1).length,
      sb = x.length - sa;
    const res = a > b ? "🏆 فزت!" : a == b ? "🤝 تعادل" : "😬 خسرت";
    const lines = x.map((e) => [e[0], e[1]]);
    if (min >= 45) lines.push([45, "⏸️ نهاية الشوط الأول"]);
    lines.sort((p, q) => q[0] - p[0]);
    $("live").innerHTML =
      `<div class="sb">فريقك ${sa} - ${sb} ${opp[0]}</div><div class="mut" style="text-align:center">${end ? "انتهت المباراة" : "الدقيقة " + min}</div>` +
      (end
        ? `<div class="sb">${res}</div><div style="text-align:center">${msg}</div><div class="mut" style="text-align:center">أسلوب الخصم: ${T[ts]} — ${bonus > 0 ? "تكتيكك تفوق عليه ✅" : bonus < 0 ? "تكتيكه تفوق عليك ❌" : "تكتيكات متعادلة"}</div>`
        : "") +
      `<div style="margin-top:8px">${lines.map((l) => `<div class="lg">${l[0]}' ${l[1]}</div>`).join("")}</div>`;
  };
  timer = setInterval(() => {
    min++;
    if (min == 90) finish();
    draw();
    if (min >= 90) clearInterval(timer);
  }, speed);
}
var PKI = {
  H: ["هيروز", "لاعب تقييمه من 80 إلى 89", 1000, 80, 89],
  L: ["أساطير", "لاعب تقييمه من 85 إلى 93", 1500, 85, 93],
  N: ["95-99", "لاعب تقييمه من 95 إلى 99", 4000, 95, 99],
};
document.querySelectorAll("[data-pk]").forEach((b) => {
  const x = PKI[b.dataset.pk];
  b.textContent = `افتح — ${x[2].toLocaleString("en")} 🪙`;
  b.previousElementSibling.textContent = x[1];
  b.parentElement.querySelector("b").textContent = x[0];
  b.onclick = () => {
    if (G.coins < x[2]) {
      $("pres").innerHTML =
        `<div class="card">رصيدك لا يكفي. العب مباريات لتجمع كوين.</div>`;
      return;
    }
    const own = new Set(G.owned),
      ids = P.map((p, i) => i).filter(
        (i) => !P[i].st && P[i].r >= x[3] && P[i].r <= x[4] && !own.has(i),
      );
    if (!ids.length) {
      $("pres").innerHTML =
        `<div class="card">معاك كل لاعبين هذا الباك 👏</div>`;
      return;
    }
    const id = ids[Math.floor(Math.random() * ids.length)],
      p = P[id];
    G.coins -= x[2];
    G.owned.push(id);
    save();
    upd();
    $("pres").innerHTML =
      `<div class="card rv"><i class="av" style="background:${col(p.n)}">${ini(p.n)}</i><div class="dev" style="font-size:1.3rem">${p.n}</div><div>${p.pos.map((q) => L[q]).join(" / ")}</div><div class="sb">${p.r}</div><div class="mut">لاعب جديد ✨ (باقي ${ids.length - 1} في هذا الباك)</div></div>`;
  };
});
const stl = document.createElement("style");
stl.textContent =
  "@keyframes clap{0%,100%{transform:scale(1)}50%{transform:scale(1.35)}}.clap{display:inline-block;animation:clap .7s infinite;font-size:1.8rem;margin-top:6px}@keyframes pls{to{transform:scale(1.05)}}.spin{animation:pls .25s infinite alternate}";
document.head.appendChild(stl);
const spImg = document.querySelector("#splash img");
spImg.style.maxHeight = "34vh";
document.documentElement.style.setProperty("--me", "url(" + spImg.src + ")");
P.push({ n: "اسلام عطية", pos: ["AM", "ST"], r: 150, mk: 1 });
if (G.tac != null) tac = G.tac;
function open(i) {
  cur = i;
  const pos = F[fm][i][0];
  const list = G.owned
    .map((k) => [P[k], k])
    .filter(([p]) => p.pos.includes(pos))
    .sort((a, b) => b[0].r - a[0].r);
  $("panel").innerHTML =
    `<b>${L[pos]}</b>` +
    (lu[i] != null
      ? ` <button id="rm" style="margin-inline-start:8px">إزالة</button>`
      : "") +
    `<div style="height:10px"></div>` +
    (list.length
      ? ""
      : `<div class="mut">ما عندك لاعب في هذا المركز، افتح باكات أو اشتر من السوق.</div>`) +
    list
      .map(
        ([p, k]) =>
          `<button class="it" data-k="${k}" ${lu.includes(k) && lu[i] != k ? "disabled" : ""}><span style="display:flex;align-items:center;gap:8px"><i class="av" style="background:${col(p.n)}">${ini(p.n)}</i>${p.n}</span><span class="mut">${p.r}</span></button>`,
      )
      .join("");
  $("panel")
    .querySelectorAll(".it")
    .forEach(
      (b) =>
        (b.onclick = () => {
          lu[cur] = +b.dataset.k;
          close();
          render();
        }),
    );
  const rm = $("rm");
  if (rm)
    rm.onclick = () => {
      lu[cur] = null;
      close();
      render();
    };
  $("sheet").classList.add("show");
}
$("auto").onclick = () => {
  lu = Array(11).fill(null);
  const own = G.owned.slice();
  const order = F[fm]
    .map((s, i) => [i, own.filter((k) => P[k].pos.includes(s[0])).length])
    .sort((a, b) => a[1] - b[1]);
  order.forEach(([i]) => {
    const pos = F[fm][i][0];
    const c = own
      .filter((k) => !lu.includes(k) && !isSittingOut(k) && P[k].pos.includes(pos))
      .sort((a, b) => playerRating(b) - playerRating(a))[0];
    if (c != null) lu[i] = c;
  });
  render();
};
const TD = [
  [
    "الهجوم الكاسح",
    "أسلوب بايرن ميونخ في أيامه الذهبية",
    5,
    1,
    "خطوط متقدمة وكل اللاعبين في الهجوم. يسجّل كثيرًا لكن دفاعه مكشوف.",
  ],
  [
    "الضغط العالي",
    "أسلوب ليفربول",
    4,
    3,
    "ضغط جماعي فوري على الخصم في ملعبه لاسترجاع الكرة بسرعة.",
  ],
  [
    "تيكي تاكا",
    "أسلوب برشلونة وإسبانيا",
    4,
    3,
    "تمريرات قصيرة وسيطرة طويلة على الكرة حتى تظهر الثغرة.",
  ],
  [
    "الكاتيناتشو",
    "المدرسة الإيطالية",
    1,
    5,
    "دفاع منظم ومغلق، ومباراة بأقل المخاطر وهدف واحد يكفي.",
  ],
  [
    "المرتدات السريعة",
    "أسلوب ريال مدريد",
    3,
    4,
    "دفاع متوسط ثم انطلاقات سريعة خلف مدافعي الخصم.",
  ],
  [
    "الكرة الشاملة",
    "أسلوب هولندا وأجاكس",
    3,
    3,
    "تبادل المراكز وتوازن بين الهجوم والدفاع.",
  ],
];
let tsel = tac;
function drawTac() {
  $("tlist").innerHTML = TD.map(
    (t, i) =>
      `<div class="card" data-t="${i}" style="cursor:pointer;${i == tsel ? "border:2px solid var(--ac)" : ""}"><b>${t[0]}</b> <span class="mut">— ${t[1]}</span><div style="margin:6px 0">${t[4]}</div><div class="mut">الهجوم ${"⭐".repeat(t[2])} · الدفاع ${"⭐".repeat(t[3])}</div><div class="mut">قوي ضد: ${T[(i + 5) % 6]}، ${T[(i + 4) % 6]} · ضعيف ضد: ${T[(i + 1) % 6]}، ${T[(i + 2) % 6]}</div></div>`,
  ).join("");
  $("tlist")
    .querySelectorAll("[data-t]")
    .forEach(
      (c) =>
        (c.onclick = () => {
          tsel = +c.dataset.t;
          drawTac();
        }),
    );
}
$("tsave").onclick = () => {
  tac = tsel;
  G.tac = tac;
  save();
  $("tcur").textContent = TD[tac][0];
  $("tmsg").textContent =
    `✅ تم حفظ «${TD[tac][0]}» ويُستخدم في كل مبارياتك ضد أي فريق`;
};
td.innerHTML = `<span class="mut" style="align-self:center">التكتيك: <b id="tcur"></b></span><button id="tgo">غيّر</button>`;
$("tcur").textContent = TD[tac][0];
const goTac = () => {
  tsel = tac;
  $("tmsg").textContent = "";
  drawTac();
  show("tactics");
};
$("tgo").onclick = goTac;
$("bTac").onclick = goTac;
const price = (r) => Math.round((1000 + ((r - 75) / 24) * 4000) / 100) * 100;
function drawMarket() {
  const own = new Set(G.owned),
    em = P.findIndex((p) => p.mk);
  const rows = [];
  if (!own.has(em)) rows.push([em, 7500]);
  P.map((p, k) => [p, k])
    .filter(([p, k]) => !own.has(k) && !p.mk && p.r >= 75)
    .sort((a, b) => a[0].r - b[0].r)
    .forEach(([p, k]) =>
      rows.push([k, Math.min(5000, Math.max(1000, price(p.r)))]),
    );
  $("mlist").innerHTML =
    rows
      .map(([k, pr]) => {
        const p = P[k];
        return `<div class="pr"><i class="av" style="background:${col(p.n)}">${ini(p.n)}</i><div class="mt">${p.n}${p.mk ? " ⭐" : ""}<small>${p.pos.map((x) => L[x]).join(" / ")} · ${p.r}</small></div><button class="pri" data-m="${k}" data-p="${pr}">${pr.toLocaleString("en")} 🪙</button></div>`;
      })
      .join("") || `<div class="card">اشتريت كل لاعبي السوق 👏</div>`;
  $("mlist")
    .querySelectorAll("[data-m]")
    .forEach(
      (b) =>
        (b.onclick = () => {
          const pr = +b.dataset.p;
          if (G.coins < pr) {
            b.textContent = "رصيدك لا يكفي";
            return;
          }
          G.coins -= pr;
          G.owned.push(+b.dataset.m);
          save();
          upd();
          drawMarket();
        }),
    );
}
$("bMarket").onclick = () => {
  upd();
  drawMarket();
  show("market");
};
$("bLogin").onclick = () => {
  if (authUser) return;
  registrationMode = false;
  setAuthMode();
  $("authEmail").value = "";
  $("authPassword").value = "";
  $("umsg").textContent = "";
  show("login");
};
const sv = document.createElement("div");
sv.className = "card";
sv.innerHTML = `<b>💾 حفظ التشكيل (4 خانات)</b><div id="svl"></div>`;
$("match").before(sv);
function drawSaves() {
  G.saves = G.saves || [null, null, null, null];
  $("svl").innerHTML = G.saves
    .map(
      (s, i) =>
        `<div class="pr"><span class="mt">${i + 1}. ${s ? s.fm + " · أوفر " + s.ov : "فارغة"}</span><button data-sv="${i}">حفظ</button><button data-ld="${i}" ${s ? "" : "disabled"}>تحميل</button></div>`,
    )
    .join("");
  $("svl")
    .querySelectorAll("[data-sv]")
    .forEach(
      (b) =>
        (b.onclick = () => {
          G.saves[+b.dataset.sv] = {
            fm,
            lu: lu.slice(),
            tac,
            ov: Math.round(myOv()),
          };
          save();
          drawSaves();
        }),
    );
  $("svl")
    .querySelectorAll("[data-ld]")
    .forEach(
      (b) =>
        (b.onclick = () => {
          const s = G.saves[+b.dataset.ld];
          fm = s.fm;
          lu = s.lu.slice();
          tac = s.tac;
          G.tac = tac;
          build();
          render();
          $("tcur").textContent = TD[tac][0];
        }),
    );
}
let spinning = false;
var PKI = {
  G: ["الغلابة", "لاعب تقييمه من 75 إلى 85", 500, 75, 85],
  H: ["هيروز", "لاعب تقييمه من 80 إلى 89", 1000, 80, 89],
  L: ["أساطير", "لاعب تقييمه من 85 إلى 93", 1500, 85, 93],
  N: ["94-99", "لاعب تقييمه من 94 إلى 99", 4000, 94, 99],
};
const gc = document.createElement("div");
gc.className = "card pk";
gc.innerHTML = `<b></b><div class="mut" style="margin:4px 0 8px"></div><button class="pri big" data-pk="G"></button>`;
document.querySelector("#packs .pk").before(gc);
document.querySelectorAll("[data-pk]").forEach((b) => {
  const x = PKI[b.dataset.pk];
  b.textContent = `افتح — ${x[2].toLocaleString("en")} 🪙`;
  b.previousElementSibling.textContent = x[1];
  b.parentElement.querySelector("b").textContent = x[0];
  b.onclick = () => {
    if (spinning) return;
    if (G.coins < x[2]) {
      $("pres").innerHTML =
        `<div class="card">رصيدك لا يكفي. العب مباريات لتجمع كوين.</div>`;
      return;
    }
    const own = new Set(G.owned),
      ids = P.map((p, i) => i).filter(
        (i) => !P[i].mk && P[i].r >= x[3] && P[i].r <= x[4] && !own.has(i),
      );
    if (!ids.length) {
      $("pres").innerHTML =
        `<div class="card">معاك كل لاعبين هذا الباك 👏</div>`;
      return;
    }
    const id = ids[Math.floor(Math.random() * ids.length)];
    G.coins -= x[2];
    G.owned.push(id);
    save();
    upd();
    spinning = true;
    const card = (p, fin) => {
      $("pres").innerHTML =
        `<div class="card rv ${fin ? "" : "spin"}"><i class="av" style="background:${col(p.n)}">${ini(p.n)}</i><div class="dev" style="font-size:1.3rem">${p.n}</div><div>${p.pos.map((q) => L[q]).join(" / ")}</div>${fin ? `<div class="sb">${p.r}</div><div class="mut">لاعب جديد ✨ (باقي ${ids.length - 1} في هذا الباك)</div>` : `<div class="mut">...جارٍ الاختيار</div>`}</div>`;
    };
    let n = 0;
    const tot = 22;
    const step = () => {
      n++;
      if (n <= tot) {
        card(P[ids[Math.floor(Math.random() * ids.length)]], false);
        setTimeout(step, 40 + n * n * 0.45);
      } else {
        card(P[id], true);
        spinning = false;
      }
    };
    step();
  };
});
{
  const stk = document.createElement("style");
  stk.textContent =
    ".tk{position:absolute;transform:translate(-50%,-50%);width:64px;text-align:center;touch-action:none;cursor:grab;color:#fff;z-index:2;user-select:none}.mk{display:flex;align-items:center;gap:12px;padding:12px 4px;border-bottom:1px solid var(--bd)}.mk .av{width:68px;height:68px;font-size:1.4rem;flex:none}.mk .nm2{font-size:1.15rem;font-weight:700}.ovb{background:var(--ac);color:#1a1405;font-weight:800;border-radius:12px;padding:6px 10px;font-size:1.15rem;text-align:center;min-width:58px}.ovb small{display:block;font-size:.6rem;font-weight:600}.chip{padding:6px 10px;font-size:.85rem}";
  document.head.appendChild(stk);
}
function drawMarket() {
  const own = new Set(G.owned),
    em = P.findIndex((p) => p.mk);
  const rows = [];
  if (!own.has(em)) rows.push([em, 7500]);
  P.map((p, k) => [p, k])
    .filter(([p, k]) => !own.has(k) && !p.mk && p.r >= 75)
    .sort((a, b) => a[0].r - b[0].r)
    .forEach(([p, k]) =>
      rows.push([k, Math.min(5000, Math.max(1000, price(p.r)))]),
    );
  $("mlist").innerHTML =
    rows
      .map(([k, pr]) => {
        const p = P[k];
        return `<div class="mk"><i class="av" style="background:${col(p.n)}">${ini(p.n)}</i><div style="flex:1"><div class="nm2">${p.n}${p.mk ? " ⭐" : ""}</div><div class="mut">${p.pos.map((x) => L[x]).join(" / ")}</div><button class="pri" style="margin-top:6px" data-m="${k}" data-p="${pr}">${pr.toLocaleString("en")} 🪙 شراء</button></div><div class="ovb"><small>الأوفر</small>${p.r}</div></div>`;
      })
      .join("") || `<div class="card">اشتريت كل لاعبي السوق 👏</div>`;
  $("mlist")
    .querySelectorAll("[data-m]")
    .forEach(
      (b) =>
        (b.onclick = () => {
          const pr = +b.dataset.p;
          if (G.coins < pr) {
            b.textContent = "رصيدك لا يكفي";
            return;
          }
          G.coins -= pr;
          G.owned.push(+b.dataset.m);
          save();
          upd();
          drawMarket();
        }),
    );
}
let bp = [],
  bstyle = 5,
  bscore = 50;
const tbd = document.createElement("div");
tbd.id = "tboard";
tbd.hidden = true;
tbd.innerHTML = `<div class="top"><button id="tbback">→ التكتيكات</button><b>🧠 سبورة التكتيك</b></div><div class="mut" style="margin-bottom:8px">اسحب اللاعبين بإصبعك لأي مكان، والمساعد يقولك رأيه.</div><div class="row" id="bchips"></div><div class="pitch" id="bpitch"></div><div class="card" id="bhelp" style="margin-top:10px"></div><div class="row" style="margin-top:8px"><button id="bsug">💡 اقترح لي</button><button id="brst">↺ الشكل الأصلي</button></div><button class="pri big" id="bsave">💾 احفظ التكتيك</button><div id="bmsg" class="mut" style="margin-top:8px"></div>`;
document.body.appendChild(tbd);
const PS = [
  (x, y, k) => [x, k == "GK" ? y : y * 0.82],
  (x, y, k) => [50 + (x - 50) * 0.8, k == "GK" ? y : y * 0.86],
  (x, y, k) => [
    Math.max(6, Math.min(94, 50 + (x - 50) * 1.18)),
    k == "GK" ? y : y * 0.95,
  ],
  (x, y, k) => [50 + (x - 50) * 0.85, k == "GK" ? y : y + (88 - y) * 0.35],
  (x, y, k) => [
    x,
    k == "GK" ? y : y > 55 ? Math.min(90, y + 7) : y < 40 ? y - 6 : y,
  ],
  (x, y) => [x, y],
];
const baseBp = () => F[fm].map((s) => [s[1], s[2]]);
function applyPreset(st) {
  bp = F[fm].map((s) => PS[st](s[1], s[2], s[0]));
  drawBoard();
}
$("bchips").innerHTML = T.map(
  (t, i) => `<button class="chip" data-ps="${i}">${t}</button>`,
).join("");
$("bchips")
  .querySelectorAll("[data-ps]")
  .forEach((b) => (b.onclick = () => applyPreset(+b.dataset.ps)));
function analyze() {
  const D = [],
    M = [],
    A = [],
    out = [];
  F[fm].forEach((s, i) => {
    const k = s[0];
    if (k == "GK") return;
    out.push(bp[i]);
    (["LB", "RB", "CB"].includes(k)
      ? D
      : ["DM", "CM", "AM"].includes(k)
        ? M
        : A
    ).push(bp[i]);
  });
  const av = (a) =>
    a.length ? a.reduce((s, q) => s + q[1], 0) / a.length : null;
  const yD = av(D),
    yM = av(M),
    yA = av(A),
    adv = 100 - av(out);
  const wid =
    (out.reduce((s, q) => s + Math.abs(q[0] - 50), 0) / out.length) * 2;
  const nA = out.filter((q) => q[1] < 38).length,
    nD = out.filter((q) => q[1] > 62).length;
  bstyle =
    nA >= 5 && nD <= 3
      ? 0
      : adv >= 55 && wid < 55
        ? 1
        : wid >= 62 && adv >= 40
          ? 2
          : nD >= 5 && adv < 40
            ? 3
            : nD >= 4 && nA >= 2 && adv < 46
              ? 4
              : 5;
  let sc = 100;
  const hints = [];
  if (yD != null && yM != null) {
    const g = yD - yM;
    sc -= Math.abs(g - 25) * 1.2;
    if (g > 36)
      hints.push("الفجوة بين الدفاع والوسط كبيرة، قرّب الخطين من بعض.");
    if (g < 8) hints.push("الدفاع والوسط ملزوقين في بعض، افرد المسافة بينهم.");
  }
  if (yM != null && yA != null) {
    const g = yM - yA;
    sc -= Math.abs(g - 22) * 1.2;
    if (g > 34) hints.push("الوسط بعيد عن الهجوم، قرّب المهاجمين من الوسط.");
  }
  sc -= Math.abs(wid - 60) * 0.8;
  if (wid < 40) hints.push("اللعب ضيّق، وسّع الأجنحة عشان تفتح دفاع الخصم.");
  if (wid > 80)
    hints.push("اللعب مفتوح زيادة، ضيّق شوية عشان ما يبقاش في فراغات.");
  if (nA == 0) hints.push("ما فيش حد في الهجوم! محتاج حد يسجّل.");
  if (nD == 0) hints.push("الدفاع متقدم قوي، خلي حد يفضل ورا.");
  bscore = Math.max(0, Math.min(100, sc));
  $("bhelp").innerHTML =
    `<b>الأسلوب المتوقع: ${T[bstyle]}</b><div class="mut">جودة التنظيم: ${Math.round(bscore)}/100 · قوي ضد: ${T[(bstyle + 5) % 6]}، ${T[(bstyle + 4) % 6]} · ضعيف ضد: ${T[(bstyle + 1) % 6]}، ${T[(bstyle + 2) % 6]}</div>` +
    (hints.length
      ? `<ul style="margin:8px 0 0;padding-inline-start:18px">${hints.map((h) => `<li>${h}</li>`).join("")}</ul>`
      : `<div style="margin-top:6px">👌 الشكل متوازن، تقدر تحفظه.</div>`);
}
function drawBoard() {
  const pb = $("bpitch");
  pb.innerHTML = bp
    .map((q, i) => {
      const p = P[lu[i]];
      return `<div class="tk" data-i="${i}" style="left:${q[0]}%;top:${q[1]}%"><div class="dot" style="background:${col(p.n)};color:#fff">${ini(p.n)}<i class="bd">${p.r}</i></div><div class="nm">${p.n.split(" ").slice(-1)[0]}</div></div>`;
    })
    .join("");
  pb.querySelectorAll(".tk").forEach((el) => {
    el.onpointerdown = (e) => {
      try {
        el.setPointerCapture(e.pointerId);
      } catch (x) {}
      el.dataset.d = "1";
      e.preventDefault();
    };
    el.onpointermove = (e) => {
      if (!el.dataset.d) return;
      const r = pb.getBoundingClientRect();
      const x = Math.min(
          96,
          Math.max(4, ((e.clientX - r.left) / r.width) * 100),
        ),
        y = Math.min(95, Math.max(4, ((e.clientY - r.top) / r.height) * 100));
      el.style.left = x + "%";
      el.style.top = y + "%";
      bp[+el.dataset.i] = [x, y];
    };
    el.onpointerup = () => {
      el.dataset.d = "";
      analyze();
    };
  });
  analyze();
}
function openBoard() {
  if (lu.includes(null)) {
    $("tmsg").textContent =
      "كوّن تشكيلك الكامل (11 لاعب) أولًا عشان يظهروا على السبورة.";
    return;
  }
  bp =
    G.custom && G.custom.fm == fm && G.custom.bp
      ? G.custom.bp.map((q) => q.slice())
      : baseBp();
  $("bmsg").textContent = "";
  show("tboard");
  drawBoard();
}
const tmk = document.createElement("button");
tmk.className = "big";
tmk.style.marginTop = "14px";
tmk.textContent = "🧠 اعمل أنت التكتيك الخاص بيك";
tmk.onclick = openBoard;
$("tactics").appendChild(tmk);
$("tbback").onclick = () => show("tactics");
$("brst").onclick = () => {
  bp = baseBp();
  drawBoard();
};
$("bsug").onclick = () => {
  const av = (a) => (a.length ? a.reduce((s, x) => s + x, 0) / a.length : 0),
    r = [[], [], []];
  F[fm].forEach((s, i) => {
    if (s[0] == "GK") return;
    const v = P[lu[i]].r;
    (["LB", "RB", "CB"].includes(s[0])
      ? r[0]
      : ["DM", "CM", "AM"].includes(s[0])
        ? r[1]
        : r[2]
    ).push(v);
  });
  const d = av(r[0]),
    m = av(r[1]),
    a = av(r[2]);
  const st = a - d > 4 ? 0 : d - a > 4 ? 3 : m >= Math.max(a, d) + 2 ? 2 : 5;
  applyPreset(st);
  $("bmsg").textContent =
    `💡 المساعد: مهاجميك ${a.toFixed(0)} والدفاع ${d.toFixed(0)} والوسط ${m.toFixed(0)} — فجرّبت لك أسلوب «${T[st]}». عدّل عليه زي ما تحب.`;
};
$("bsave").onclick = () => {
  G.custom = { fm, bp: bp.map((q) => [Math.round(q[0]), Math.round(q[1])]) };
  G.cq = 0.9 + bscore / 500;
  G.cust = 1;
  tac = bstyle;
  G.tac = tac;
  save();
  $("tcur").textContent = "تكتيكك الخاص (" + T[tac] + ")";
  $("bmsg").textContent =
    `✅ تم حفظ تكتيكك (${T[bstyle]} — جودة ${Math.round(bscore)}/100) ويُستخدم ضد أي فريق.`;
};
const _ts = $("tsave").onclick;
$("tsave").onclick = () => {
  G.cq = 1;
  G.cust = 0;
  _ts();
};
if (G.cust) $("tcur").textContent = "تكتيكك الخاص (" + T[tac] + ")";

/* ===== patch v4 ===== */
/* ---- لاعبين جدد (جناح أيسر + مهاجم) ---- */
[
  ["خريستو ستويتشكوف", "LW", 89],
  ["مارك أوفرمارس", "LW", 88],
  ["روبرت بيريس", "LW", 88],
  ["أنخيل دي ماريا", "LW", 87],
  ["بافل نيدفيد", "LW", 87],
  ["لويس فيغو", "LW", 87],
  ["غاريث بيل", "LW/ST", 86],
  ["جاي جاي أوكوشا", "LW", 86],
  ["ديفيد جينولا", "LW", 86],
  ["رافاييل لياو", "LW", 86],
  ["خفيتشا كفاراتسخيليا", "LW", 85],
  ["نيكو ويليامز", "LW", 85],
  ["إيفان بيريسيتش", "LW", 85],
  ["أليكسيس سانشيز", "LW/ST", 84],
  ["ماركو رويس", "LW", 84],
  ["جوليان دراكسلر", "LW", 84],
  ["لوكاس بودولسكي", "LW", 84],
  ["كينغسلي كومان", "LW", 83],
  ["ناني", "LW", 83],
  ["روبينيو", "LW", 83],
  ["كريستيان بوليسيتش", "LW", 83],
  ["لويس دياز", "LW", 82],
  ["غابرييل مارتينيلي", "LW", 82],
  ["جيريمي دوكو", "LW", 82],
  ["جاك غريليش", "LW", 81],
  ["ماركوس راشفورد", "LW", 81],
  ["جادون سانشو", "LW", 81],
  ["ألكسندر هليب", "LW", 81],
  ["جيرفينيو", "LW", 80],
  ["خوان ماتا", "LW", 80],
  ["ديفيد سيلفا", "LW", 80],
  ["أوسكار", "LW", 80],
  ["ماريو غوتزه", "LW", 79],
  ["رودريغو", "LW", 79],
  ["فيل فودين", "LW", 79],
  ["رافينيا", "LW", 78],
  ["أليخاندرو غارناتشو", "LW", 78],
  ["جواو فيليكس", "LW", 78],
  ["رافا سيلفا", "LW", 78],
  ["يانيك كاراسكو", "LW", 77],
  ["هيرفينغ لوزانو", "LW", 77],
  ["ألان سانت ماكسيمين", "LW", 77],
  ["سفيان بوفال", "LW", 77],
  ["أندريه أيو", "LW", 76],
  ["أداما تراوري", "LW", 76],
  ["ريكاردو كواريسما", "LW", 76],
  ["خواكين", "LW", 76],
  ["فيديريكو كييزا", "LW", 75],
  ["أليساندرو ديل بييرو", "LW/ST", 83],
  ["جوليان ألفاريز", "LW/ST", 75],
  ["جيرارد ديولوفيو", "LW", 74],
  ["موسى ديابي", "LW", 74],
  ["أليكس باينا", "LW", 74],
  ["دومينيك سوبوسلاي", "LW", 74],
  ["فيديريكو برنارديسكي", "LW", 73],
  ["جيمس رودريغيز", "LW", 73],
  ["ماركو أسينسيو", "LW", 73],
  ["جيوفاني ريينا", "LW", 73],
  ["دانييل بودينس", "LW", 72],
  ["فيكتور موزيس", "LW", 72],
  ["دييغو كابيل", "LW", 72],
  ["أليكس أوكسليد تشامبرلين", "LW", 71],
  ["خيسوس كورونا", "LW", 71],
  ["جيريمي مينيز", "LW", 71],
  ["نيكولاس بيبي", "LW", 71],
  ["جيرارد مورينو", "LW", 70],
  ["أوسمان ديمبيلي", "LW", 88],
  ["ميسون غرينوود", "LW", 70],
  ["أماد ديالو", "LW", 70],
  ["ماريو غوميز", "LW/ST", 69],
  ["إيدنيلسون", "LW", 69],
  ["إيمانويل دينيس", "LW", 69],
  ["جواو ماريو", "LW", 69],
  ["ريان شرقي", "LW", 68],
  ["جيوفاني دوس سانتوس", "LW", 68],
  ["أليكس تيكسيرا", "LW", 68],
  ["أندريه شورله", "LW", 67],
  ["داني ويلبيك", "LW", 67],
  ["جيرمين بينانت", "LW", 67],
  ["آرون لينون", "LW", 67],
  ["شون رايت فيليبس", "LW", 66],
  ["جيمس فورست", "LW", 66],
  ["دييغو بيروتي", "LW", 66],
  ["فيليبي أندرسون", "LW", 66],
  ["أوزيبيو", "ST", 90],
  ["ألفريدو دي ستيفانو", "ST", 89],
  ["ديدييه دروغبا", "ST", 89],
  ["صامويل إيتو", "ST", 89],
  ["أندريه شيفتشينكو", "ST", 88],
  ["واين روني", "ST", 88],
  ["غونزالو هيغواين", "ST", 87],
  ["هيرنان كريسبو", "ST", 86],
  ["رود فان نيستلروي", "ST", 86],
  ["ميروسلاف كلوزه", "ST", 85],
  ["إدينسون كافاني", "ST", 85],
  ["راؤول غونزاليس", "ST", 84],
  ["روبن فان بيرسي", "ST", 84],
  ["ديميتار برباتوف", "ST", 84],
  ["كارلوس تيفيز", "ST", 83],
  ["فرانشيسكو توتي", "ST", 83],
  ["روبرتو باجيو", "ST", 82],
  ["جيمي فاردي", "ST", 81],
  ["ديوغو جوتا", "ST", 81],
  ["فيكتور أوسيمين", "ST", 80],
  ["لاوتارو مارتينيز", "ST", 80],
  ["روميلو لوكاكو", "ST", 80],
  ["أنطوان غريزمان", "ST", 80],
  ["إدين دجيكو", "ST", 79],
  ["أوليفييه جيرو", "ST", 79],
  ["ماريو ماندزوكيتش", "ST", 79],
  ["راداميل فالكاو", "ST", 78],
  ["لويس فابيانو", "ST", 78],
  ["باولو روسي", "ST", 77],
  ["كارلوس باكا", "ST", 77],
  ["جورج وياه", "ST", 76],
  ["إيان رايت", "ST", 76],
  ["آلان شيرر", "ST", 76],
  ["مايكل أوين", "ST", 76],
  ["روبي فاولر", "ST", 75],
  ["دينيس لو", "ST", 75],
  ["جيمي غريفز", "ST", 75],
  ["كيني دالغليش", "ST", 74],
  ["إريك كانتونا", "ST", 74],
  ["إيان راش", "ST", 73],
  ["دافور شوكر", "ST", 73],
  ["باتريك كلويفرت", "ST", 73],
  ["ماريو بالوتيلي", "ST", 72],
  ["ألكسندر باتو", "ST", 72],
  ["أوسكار كاردوزو", "ST", 71],
  ["جونزالو راموس", "ST", 71],
  ["كريستوفر نكونكو", "ST", 71],
  ["راسموس هويلوند", "ST", 70],
  ["داروين نونيز", "ST", 70],
  ["ألكسندر إيزاك", "ST", 70],
  ["فيكتور بونيفاس", "ST", 69],
  ["جواو بيدرو", "ST", 69],
  ["ماتيو ريتيغي", "ST", 69],
  ["دومينيك كالفيرت لوين", "ST", 69],
  ["ألكسندر ميتروفيتش", "ST", 68],
  ["كريستوفر أونياي", "ST", 68],
  ["أوديون إيغالو", "ST", 68],
  ["بيير إيميريك أوباميانغ", "ST", 68],
  ["كارلوس فيلا", "ST", 67],
  ["باكو ألكاسير", "ST", 67],
  ["أريتز أدوريز", "ST", 67],
  ["فرناندو يورينتي", "ST", 66],
  ["ميمفيس ديباي", "ST", 66],
  ["كريستيان بنتيكي", "ST", 66],
  ["كريستيان فييري", "ST", 77],
].forEach((x) => {
  if (!P.some((p) => p.n == x[0]))
    P.push({ n: x[0], pos: x[1].split("/"), r: x[2] });
});
/* ---- باكة الكرة الذهبية ---- */
const BD = new Set([
  "ميسي",
  "كريستيانو رونالدو",
  "مودريتش",
  "كريم بنزيما",
  "رودري",
  "رونالدو الظاهرة",
  "رونالدو",
  "رونالدينيو",
  "كاكا",
  "زيدان",
  "فان باستن",
  "كرويف",
  "يوهان كرويف",
  "بلاتيني",
  "بيكنباور",
  "غيرد مولر",
  "جورج بيست",
  "إيوسيبيو",
  "بيريز دي ستيفانو",
  "خريستو ستويتشكوف",
  "جورج وياه",
  "أندريه شيفتشينكو",
  "ريفالدو",
  "بافل نيدفيد",
  "لويس فيغو",
  "مايكل أوين",
  "روبرتو باجيو",
  "لوثار ماتيوس",
  "باولو روسي",
  "كانافارو",
  "أوسمان ديمبيلي",
]);
{
  const c = document.createElement("div");
  c.className = "card pk";
  c.innerHTML = `<b>🏅 الكرة الذهبية</b><div class="mut" style="margin:4px 0 8px">لاعب من أصحاب الكرة الذهبية عبر التاريخ</div><button class="pri big" id="bdb">افتح — 3,500 🪙</button>`;
  $("pres").before(c);
}
$("bdb").onclick = () => {
  if (spinning) return;
  if (G.coins < 3500) {
    $("pres").innerHTML =
      `<div class="card">رصيدك لا يكفي. العب مباريات لتجمع كوين.</div>`;
    return;
  }
  const own = new Set(G.owned),
    ids = P.map((p, i) => i).filter((i) => BD.has(P[i].n) && !own.has(i));
  if (!ids.length) {
    $("pres").innerHTML = `<div class="card">معاك كل لاعبين هذا الباك 👏</div>`;
    return;
  }
  const id = ids[Math.floor(Math.random() * ids.length)];
  G.coins -= 3500;
  G.owned.push(id);
  save();
  upd();
  spinning = true;
  const card = (p, fin) => {
    $("pres").innerHTML =
      `<div class="card rv ${fin ? "" : "spin"}"><i class="av" style="background:${col(p.n)}">${ini(p.n)}</i><div class="dev" style="font-size:1.3rem">${p.n}</div><div>${p.pos.map((q) => L[q]).join(" / ")}</div>${fin ? `<div class="sb">${p.r}</div><div class="mut">🏅 لاعب جديد ✨ (باقي ${ids.length - 1} في هذا الباك)</div>` : `<div class="mut">...جارٍ الاختيار</div>`}</div>`;
  };
  let n = 0;
  const step = () => {
    n++;
    if (n <= 22) {
      card(P[ids[Math.floor(Math.random() * ids.length)]], false);
      setTimeout(step, 40 + n * n * 0.45);
    } else {
      card(P[id], true);
      spinning = false;
    }
  };
  step();
};
LG["الدوري المصري"].push(["الإسماعيلي", 63]);
const _es = ensureSeason;
ensureSeason = function () {
  _es();
  LG[LGS[G.lg]].forEach((t) => {
    if (!G.tb[t[0]]) G.tb[t[0]] = { p: 0, pts: 0, gf: 0, ga: 0 };
  });
};

/* ---- سوق: بيع ---- */
let mtab = "buy",
  mpos = "ALL";
const sellP = (k) => {
  const r = P[k].r;
  return r >= 75
    ? Math.round((Math.min(5000, Math.max(1000, price(r))) * 0.25) / 50) * 50
    : r * 2;
};
drawMarket = function () {
  let bar = $("mbar");
  if (!bar) {
    bar = document.createElement("div");
    bar.id = "mbar";
    bar.innerHTML = `<div class="row"><button data-mt="buy">🛒 شراء</button><button data-mt="sell">💰 بيع</button></div><div class="row" id="mpb" style="margin-top:6px"></div>`;
    $("mlist").before(bar);
    bar.querySelectorAll("[data-mt]").forEach(
      (b) =>
        (b.onclick = () => {
          mtab = b.dataset.mt;
          drawMarket();
        }),
    );
    $("mpb").innerHTML = [
      ["ALL", "الكل"],
      ...Object.keys(L).map((k) => [k, L[k]]),
    ]
      .map(([k, t]) => `<button class="chip" data-mp="${k}">${t}</button>`)
      .join("");
    $("mpb")
      .querySelectorAll("[data-mp]")
      .forEach(
        (b) =>
          (b.onclick = () => {
            mpos = b.dataset.mp;
            drawMarket();
          }),
      );
  }
  bar
    .querySelectorAll("[data-mt]")
    .forEach((b) => b.classList.toggle("on", b.dataset.mt == mtab));
  bar
    .querySelectorAll("[data-mp]")
    .forEach((b) => b.classList.toggle("on", b.dataset.mp == mpos));
  const okp = (p) => mpos == "ALL" || p.pos.includes(mpos);
  const row = (p, k, btn) =>
    `<div class="mk"><i class="av" style="background:${col(p.n)}">${ini(p.n)}</i><div style="flex:1"><div class="nm2">${p.n}${p.mk ? " ⭐" : ""}${lu.includes(k) ? " (في التشكيل)" : ""}</div><div class="mut">${p.pos.map((x) => L[x]).join(" / ")}</div>${btn}</div><div class="ovb"><small>الأوفر</small>${p.r}</div></div>`;
  if (mtab == "buy") {
    const own = new Set(G.owned),
      em = P.findIndex((p) => p.mk),
      rows = [];
    if (!own.has(em)) rows.push([em, 7500]);
    P.map((p, k) => [p, k])
      .filter(([p, k]) => !own.has(k) && !p.mk && p.r >= 75)
      .sort((a, b) => a[0].r - b[0].r)
      .forEach(([p, k]) =>
        rows.push([k, Math.min(5000, Math.max(1000, price(p.r)))]),
      );
    $("mlist").innerHTML =
      rows
        .filter(([k]) => okp(P[k]))
        .map(([k, pr]) =>
          row(
            P[k],
            k,
            `<button class="pri" style="margin-top:6px" data-m="${k}" data-p="${pr}">${pr.toLocaleString("en")} 🪙 شراء</button>`,
          ),
        )
        .join("") ||
      `<div class="card">مفيش لاعبين متاحين في المركز ده 👏</div>`;
    $("mlist")
      .querySelectorAll("[data-m]")
      .forEach(
        (b) =>
          (b.onclick = () => {
            const pr = +b.dataset.p;
            if (G.coins < pr) {
              b.textContent = "رصيدك لا يكفي";
              return;
            }
            G.coins -= pr;
            G.owned.push(+b.dataset.m);
            save();
            upd();
            drawMarket();
          }),
      );
    return;
  }
  const rows = G.owned
    .map((k) => [P[k], k])
    .filter(([p]) => okp(p))
    .sort((a, b) => b[0].r - a[0].r);
  $("mlist").innerHTML =
    `<div class="mut" style="margin:6px 0">لازم يفضل معاك 11 لاعب على الأقل. سعر البيع ≈ ربع سعر الشراء.</div>` +
    (rows
      .map(([p, k]) =>
        row(
          p,
          k,
          `<button style="margin-top:6px" data-s="${k}">بيع ${sellP(k).toLocaleString("en")} 🪙</button>`,
        ),
      )
      .join("") || `<div class="card">معاك مفيش لاعبين في المركز ده.</div>`);
  $("mlist")
    .querySelectorAll("[data-s]")
    .forEach(
      (b) =>
        (b.onclick = () => {
          const k = +b.dataset.s;
          if (G.owned.length <= 11) {
            b.textContent = "لازم يفضل 11 لاعب";
            return;
          }
          G.coins += sellP(k);
          G.owned = G.owned.filter((x) => x != k);
          lu = lu.map((x) => (x == k ? null : x));
          save();
          upd();
          render();
          drawMarket();
        }),
    );
};

let registrationMode = false;
function setAuthMode() {
  $("authNameWrap").hidden = !registrationMode;
  $("authPassword").autocomplete = registrationMode
    ? "new-password"
    : "current-password";
  $("usave").textContent = registrationMode
    ? "إنشاء الحساب ومزامنة التقدم"
    : "دخول";
  $("authMode").textContent = registrationMode
    ? "لدي حساب بالفعل — تسجيل الدخول"
    : "إنشاء حساب جديد";
}
function saveGuestBackup() {
  if (authUser || needsReauth) return;
  try {
    localStorage.setItem(GUEST_KEY, JSON.stringify(G));
  } catch {}
}
function applyAccountData(data) {
  authUser = data.user;
  cloudReady = true;
  needsReauth = false;
  const source = data.state && typeof data.state === "object" ? data.state : {};
  G = { ...fresh(), ...source };
  G.economyVersion = 1;
  G.ucl = normalizeUCL(source.ucl);
  G.upgrades = normalizeUpgrades(source.upgrades);
  G.sitOut = normalizeSitOut(source.sitOut);
  G.owned = Array.isArray(source.owned)
    ? [
        ...new Set(
          source.owned.filter(
            (i) => Number.isInteger(i) && i >= 0 && i < P.length,
          ),
        ),
      ]
    : fresh().owned;
  if (!G.owned.length) G.owned = fresh().owned;
  G.coins = Number.isSafeInteger(data.user.coins)
    ? Math.max(0, data.user.coins)
    : 500;
  G.lg = Number.isInteger(source.lg)
    ? Math.max(0, Math.min(LGS.length - 1, source.lg))
    : 0;
  G.done = Array.isArray(source.done)
    ? [...new Set(source.done.filter((matchIndex) => Number.isInteger(matchIndex) && matchIndex >= 0 && matchIndex < LG[LGS[G.lg]].length))]
    : [];
  G.fm = F[source.fm] ? source.fm : "4-3-3";
  G.squad = Array.from({ length: 11 }, (_, i) => {
    const player = Array.isArray(source.squad) ? source.squad[i] : null;
    return Number.isInteger(player) && G.owned.includes(player) ? player : null;
  });
  G.played =
    source.played &&
    typeof source.played === "object" &&
    !Array.isArray(source.played)
      ? source.played
      : {};
  G.saves = Array.from({ length: 4 }, (_, i) => {
    const slot = Array.isArray(source.saves) ? source.saves[i] : null;
    if (
      !slot ||
      typeof slot !== "object" ||
      !F[slot.fm] ||
      !Array.isArray(slot.lu)
    )
      return null;
    return {
      fm: slot.fm,
      lu: Array.from({ length: 11 }, (_, j) => {
        const player = slot.lu[j];
        return Number.isInteger(player) && G.owned.includes(player)
          ? player
          : null;
      }),
      tac:
        Number.isInteger(slot.tac) && slot.tac >= 0 && slot.tac < 6
          ? slot.tac
          : 5,
      ov: Number.isFinite(slot.ov) ? Math.max(0, Math.floor(slot.ov)) : 0,
    };
  });
  G.theme = source.theme === "green" ? "green" : "gold";
  G.speed = [25, 70, 140].includes(source.speed) ? source.speed : 70;
  G.user = { name: data.user.name, team: data.user.team };
  fm = G.fm;
  lu = G.squad.slice();
  applySettings();
  build();
  upd();
  render();
  drawSaves();
  show("home");
  const status = $("saveStatus");
  if (status)
    status.textContent = "تم تحميل تقدمك من حسابك؛ سيُحفظ تلقائيًا على الخادم.";
}
async function restoreAccountSession() {
  if (typeof fetch !== "function") return;
  try {
    applyAccountData(await apiRequest("/api/auth/me"));
  } catch (error) {
    if (error.status && error.status !== 401 && error.status !== 403) {
      const status = $("saveStatus");
      if (status)
        status.textContent =
          "تعذر الاتصال بخدمة الحسابات؛ يمكنك المتابعة كضيف.";
    }
  }
}
$("authMode").onclick = () => {
  registrationMode = !registrationMode;
  setAuthMode();
  $("umsg").textContent = "";
};
$("usave").onclick = async () => {
  const email = $("authEmail").value.trim().toLowerCase();
  const password = $("authPassword").value;
  const body = { email, password };
  if (registrationMode) {
    body.name = $("un").value.trim().slice(0, 24);
    body.team = $("ut").value.trim().slice(0, 24);
    body.state = currentGameState();
    if (!body.name || !body.team) {
      $("umsg").textContent = "اكتب اسم اللاعب واسم الفريق.";
      return;
    }
  }
  if (!email || !password) {
    $("umsg").textContent = "اكتب البريد الإلكتروني وكلمة المرور.";
    return;
  }
  const button = $("usave");
  button.disabled = true;
  $("umsg").textContent = "جارٍ الاتصال بالخادم…";
  saveGuestBackup();
  try {
    const path = registrationMode ? "/api/auth/register" : "/api/auth/login";
    const result = await apiRequest(path, { method: "POST", body });
    applyAccountData(result);
    $("authPassword").value = "";
  } catch (error) {
    $("umsg").textContent = error.message || "تعذر الاتصال بالخادم.";
  } finally {
    button.disabled = false;
  }
};
$("bLogout").onclick = async () => {
  const button = $("bLogout");
  button.disabled = true;
  try {
    await flushCloudSave();
    await apiRequest("/api/auth/logout", { method: "POST", body: {} });
    authUser = null;
    cloudReady = false;
    needsReauth = false;
    const guestText = localStorage.getItem(GUEST_KEY);
    let guest = null;
    try {
      guest = guestText ? JSON.parse(guestText) : null;
    } catch {}
    G =
      guest && typeof guest === "object" && !Array.isArray(guest)
        ? { ...fresh(), ...guest }
        : fresh();
    if (!Number.isInteger(G.economyVersion) || G.economyVersion < 1) {
      G.coins = 500;
      G.economyVersion = 1;
    }
    G.fm = F[G.fm] ? G.fm : "4-3-3";
    G.coins = Number.isSafeInteger(G.coins) ? Math.max(0, G.coins) : 500;
    G.owned = Array.isArray(G.owned)
      ? G.owned.filter((i) => Number.isInteger(i) && i >= 0 && i < P.length)
      : fresh().owned;
    G.squad = Array.from({ length: 11 }, (_, i) =>
      Number.isInteger(G.squad?.[i]) && G.owned.includes(G.squad[i])
        ? G.squad[i]
        : null,
    );
    fm = G.fm;
    lu = G.squad.slice();
    applySettings();
    build();
    upd();
    render();
    drawSaves();
    show("home");
  } catch (error) {
    $("saveStatus").textContent = error.message || "تعذر تسجيل الخروج الآن.";
  } finally {
    button.disabled = false;
  }
};
setAuthMode();

/* ---- أساليب الفرق (معروضة قبل المباراة) ---- */
const STY = {
  "بايرن ميونخ": 0,
  نابولي: 0,
  أتالانتا: 0,
  "باريس سان جيرمان": 0,
  الهلال: 0,
  سيلتيك: 0,
  فلامنغو: 0,
  توتنهام: 0,
  ليفربول: 1,
  دورتموند: 1,
  ليفركوزن: 1,
  لايبزيغ: 1,
  نيوكاسل: 1,
  "ريفر بليت": 1,
  "ريد بول سالزبورغ": 1,
  برشلونة: 2,
  "مان سيتي": 2,
  أرسنال: 2,
  الأهلي: 2,
  "إنتر ميامي": 2,
  الإسماعيلي: 2,
  بنفيكا: 2,
  إنتر: 3,
  يوفنتوس: 3,
  "أتلتيكو مدريد": 3,
  بيراميدز: 3,
  "بوكا جونيورز": 3,
  تشيلسي: 3,
  روما: 3,
  "ريال مدريد": 4,
  ميلان: 4,
  "مان يونايتد": 4,
  الزمالك: 4,
  النصر: 4,
  الاتحاد: 4,
  أياكس: 5,
  آيندهوفن: 5,
  فينورد: 5,
};
const sty = (n) =>
  STY[n] != null ? STY[n] : [...n].reduce((a, c) => a + c.charCodeAt(0), 0) % 6;

/* ---- محرك المباراة الجديد: هجوم/دفاع حسب المراكز والخطة والتكتيك، ونتيجة طبيعية بدون إجبار ---- */
const RWT = {
    GK: [0, 3],
    CB: [0.05, 1.5],
    LB: [0.45, 1],
    RB: [0.45, 1],
    DM: [0.25, 1.2],
    CM: [0.6, 0.7],
    AM: [1, 0.25],
    LW: [1, 0.15],
    RW: [1, 0.15],
    ST: [1.3, 0.05],
  },
  AV0 = 5.75,
  DV0 = 10.95;
function prof(S) {
  let a = 0,
    aw = 0,
    d = 0,
    dw = 0;
  S.forEach((x) => {
    const r = eff(x.p, x.s),
      w = RWT[x.s];
    a += r * w[0];
    aw += w[0];
    d += r * w[1];
    dw += w[1];
  });
  return { att: a / aw, def: d / dw, av: aw, dv: dw };
}
const pk = (S) => {
  if (!S) return null;
  const t = S.reduce((a, x) => a + W[x.s], 0);
  let r = Math.random() * t;
  for (const x of S) {
    r -= W[x.s];
    if (r <= 0) return x.p.n;
  }
  return S[S.length - 1].p.n;
};
function duel(A, B) {
  const adj = (b, q) => (b > 0 ? b * q : b * (2 - q)),
    cl = (x) => Math.max(0.15, Math.min(4.5, x));
  const x1 = (A, B) =>
    cl(
      1.35 *
        Math.exp((A.pr.att - B.pr.def) / 11) *
        Math.sqrt(A.pr.av / AV0) *
        Math.sqrt(DV0 / B.pr.dv) *
        (1 + (TD[A.t][2] - 3) * 0.07) *
        (1 - (TD[B.t][3] - 3) * 0.08) *
        (1 + adj(tbn(A.t, B.t), A.q) * 0.05) *
        A.q,
    );
  const xa = x1(A, B),
    xb = x1(B, A),
    ev = [];
  let a = 0,
    b = 0;
  for (let m = 1; m <= 90; m++) {
    if (Math.random() < xa / 90) {
      a++;
      ev.push([m, `⚽ هدف ${A.n}! سجّله ${pk(A.S) || "لاعبك"}`, 1]);
    } else if (Math.random() < 0.03)
      ev.push([
        m,
        `🎯 فرصة خطيرة ${pk(A.S) ? "لـ" + pk(A.S) : "لفريقك"} والحارس يتصدى`,
        0,
      ]);
    if (Math.random() < xb / 90) {
      b++;
      const s = pk(B.S);
      ev.push([m, `🥅 هدف ${B.n}` + (s ? `! سجّله ${s}` : ""), 2]);
    } else if (Math.random() < 0.025)
      ev.push([m, `🧤 ${B.n} يهدد المرمى والدفاع ينقذ الموقف`, 0]);
    if (Math.random() < 0.015) ev.push([m, "🟨 إنذار في المباراة", 0]);
  }
  return { ev, a, b };
}
function runLive(el, ev, an, bn, fin, foot, inst) {
  clearInterval(timer);
  let min = inst ? 89 : 0;
  const draw = () => {
    const e = min >= 90,
      x = ev.filter((q) => q[0] <= min),
      sa = x.filter((q) => q[2] == 1).length,
      sb = x.filter((q) => q[2] == 2).length,
      ln = x.map((q) => [q[0], q[1]]);
    if (min >= 45) ln.push([45, "⏸️ نهاية الشوط الأول"]);
    ln.sort((p, q) => q[0] - p[0]);
    el.innerHTML =
      `<div class="sb">${an} ${sa} - ${sb} ${bn}</div><div class="mut" style="text-align:center">${e ? "انتهت المباراة" : "الدقيقة " + min}</div>` +
      (e
        ? foot(sa, sb)
        : `<div style="text-align:center;margin-top:6px"><button id="skp">⏩ تخطي — الـ AI يحدد النتيجة</button></div>`) +
      `<div style="margin-top:8px">${ln.map((l) => `<div class="lg">${l[0]}' ${l[1]}</div>`).join("")}</div>`;
    const sk = document.getElementById("skp");
    if (sk)
      sk.onclick = () => {
        min = 89;
      };
  };
  timer = setInterval(() => {
    min++;
    if (min == 90) fin();
    draw();
    if (min >= 90) clearInterval(timer);
  }, speed);
}
function play(opp, li, j) {
  const act = $("act");
  if (act) act.innerHTML = "";
  if (li >= 0 && !G.tb[opp[0]]) G.tb[opp[0]] = { p: 0, pts: 0, gf: 0, ga: 0 };
  const S = lu.map((k, i) => ({ p: P[k], s: F[fm][i][0] })),
    ts = sty(opp[0]),
    bt = tbn(tac, ts);
  const A = { n: "فريقك", pr: prof(S), t: tac, q: G.cust ? G.cq || 1 : 1, S },
    B = {
      n: opp[0],
      pr: { att: opp[1], def: opp[1], av: AV0, dv: DV0 },
      t: ts,
      q: 1,
      S: null,
    };
  const R = duel(A, B);
  let msg = "";
  const fin = () => {
    if (li < 0) {
      msg = "مباراة ودية — بدون كوين";
      freeBtn();
      return;
    }
    const rw = R.a > R.b ? 60 + 10 * li : R.a == R.b ? 25 + 5 * li : 10;
    G.coins += rw;
    msg = `+${rw} 🪙`;
    rec(ME, R.a, opp[0], R.b);
    G.done.push(j);
    aiRound(j);
    if (G.done.length >= LG[LGS[li]].length) {
      const rank = ranked().findIndex((e) => e[0] == ME);
      G.fin = { rank: rank + 1, q: rank < 1 };
    }
    save();
    upd();
    drawTb();
  };
  runLive(
    $("live"),
    R.ev,
    "فريقك",
    opp[0],
    fin,
    (sa, sb) =>
      `<div class="sb">${sa > sb ? "🏆 فزت!" : sa == sb ? "🤝 تعادل" : "😬 خسرت"}</div><div style="text-align:center">${msg}</div><div class="mut" style="text-align:center">أسلوب الخصم: ${T[ts]} (${bt > 0 ? "تكتيكك تفوق ✅" : bt < 0 ? "تكتيكه تفوق ❌" : "متعادل ➖"})</div>`,
  );
}
/* اختيار الخصم + التكتيك قبل المباراة في الدوري */
const tacSel = () =>
  `<div class="row" style="align-items:center"><span class="mut">تكتيكك:</span><select id="qt">${T.map((t, i) => `<option value="${i}" ${i == tac ? "selected" : ""}>${TD[i][0]}</option>`).join("")}</select></div>`;
const _dt = drawTb;
drawTb = function () {
  _dt();
  if (G.fin) return;
  const k = LGS[G.lg],
    rem = LG[k].map((t, j) => j).filter((j) => !G.done.includes(j));
  $("act").innerHTML =
    tacSel() +
    `<button class="pri big" id="go" style="margin-top:8px">⚽ ابدأ المباراة (الخصم عشوائي)</button>`;
  $("qt").onchange = (e) => {
    tac = +e.target.value;
    G.tac = tac;
    G.cust = 0;
    G.cq = 1;
    save();
    $("tcur").textContent = TD[tac][0];
    drawTb();
  };
  $("go").onclick = () => {
    if (lu.includes(null)) {
      $("live").innerHTML = `<div class="card">أكمل التشكيل أولًا.</div>`;
      return;
    }
    const j = rem[Math.floor(Math.random() * rem.length)];
    play(LG[k][j], G.lg, j);
  };
};
const _rf = renderFree;
renderFree = function () {
  _rf();
  if (!$("ft")) return;
  const d = document.createElement("div");
  d.className = "mut";
  d.style.marginBottom = "6px";
  $("act").before(d);
  const u = () => {
    const n = LG[$("fl").value][+$("ft").value][0],
      s = sty(n),
      b = tbn(tac, s);
    d.textContent = `أسلوب ${n}: ${T[s]} — ${b > 0 ? "تكتيكك يتفوق ✅" : b < 0 ? "تكتيكه يتفوق ❌" : "متعادل ➖"}`;
  };
  $("fl").addEventListener("change", u);
  $("ft").addEventListener("change", u);
  u();
};

/* ---- اللعب مع صديق على نفس الهاتف: كل لاعب يكوّن تشكيله ويلعبوا ---- */
const fz = document.createElement("div");
fz.id = "friend";
fz.hidden = true;
document.body.appendChild(fz);
fz.onclick = (e) => {
  if (e.target.id == "frnew") openFriend();
};
{
  const b = document.createElement("button");
  b.className = "big";
  b.id = "bFriend";
  b.textContent = "🤝 العب مع صديقك (نفس الهاتف)";
  b.onclick = () => openFriend();
  $("bFree").after(b);
}
let fr = null;
function openFriend() {
  fr = {
    p: 0,
    f: ["4-3-3", "4-3-3"],
    l: [Array(11).fill(null), Array(11).fill(null)],
  };
  show("friend");
  frDraw();
}
const frPool = () => P.map((p, k) => [p, k]).filter(([p]) => !p.mk);
function frAuto(p) {
  const f = fr.f[p],
    l = Array(11).fill(null),
    pool = frPool();
  F[f]
    .map((s, i) => [i, pool.filter(([q]) => q.pos.includes(s[0])).length])
    .sort((a, b) => a[1] - b[1])
    .forEach(([i]) => {
      const pos = F[f][i][0],
        c = pool
          .filter(([q, k]) => !l.includes(k))
          .sort((a, b) => eff(b[0], pos) - eff(a[0], pos))[0];
      if (c) l[i] = c[1];
    });
  fr.l[p] = l;
}
function frDraw() {
  const top = `<div class="top"><button id="frback">→ الرئيسية</button><b>🤝 تحدي الصديق</b></div>`;
  if (fr.p < 2) {
    const p = fr.p,
      f = fr.f[p],
      l = fr.l[p];
    fz.innerHTML =
      top +
      `<div class="card"><b>اللاعب ${p + 1} — كوّن تشكيلك</b><div class="mut">كل اللاعبين متاحين. اختار الخطة ثم اضغط أي مركز. اللاعب الثاني مايبصّش على الشاشة 😉</div></div><div class="row" style="margin-top:8px">${Object.keys(
        F,
      )
        .map(
          (k) =>
            `<button class="chip ${k == f ? "on" : ""}" data-f="${k}">${k}</button>`,
        )
        .join("")}</div><div class="pitch" id="frp">${F[f]
        .map((s, i) => {
          const q = l[i] != null ? P[l[i]] : null;
          return `<button class="slot ${q ? "" : "empty"}" style="left:${s[1]}%;top:${s[2]}%" data-i="${i}"><div class="dot" style="${q ? `background:${col(q.n)};color:#fff` : ""}">${q ? ini(q.n) + `<i class="bd">${q.r}</i>` : "+"}</div><div class="nm">${q ? q.n : L[s[0]]}</div></button>`;
        })
        .join(
          "",
        )}</div><div class="row" style="margin-top:10px"><button class="pri" id="frauto">✨ أفضل تشكيل</button><button id="frclr">مسح</button></div><button class="pri big" id="frnext" style="margin-top:8px">${p ? "تمام ✅ جهّزوا التكتيك" : "تمام ✅ سلّم الهاتف للاعب 2"}</button><div id="frmsg" class="mut" style="margin-top:6px"></div><div class="sheet" id="frs"><div class="panel" id="frpn"></div></div>`;
    $("frback").onclick = () => show("home");
    fz.querySelectorAll("[data-f]").forEach(
      (b) =>
        (b.onclick = () => {
          fr.f[p] = b.dataset.f;
          fr.l[p] = Array(11).fill(null);
          frDraw();
        }),
    );
    $("frauto").onclick = () => {
      frAuto(p);
      frDraw();
    };
    $("frclr").onclick = () => {
      fr.l[p] = Array(11).fill(null);
      frDraw();
    };
    $("frnext").onclick = () => {
      if (l.includes(null)) {
        $("frmsg").textContent = "كمّل الـ 11 لاعب الأول، أو اضغط «أفضل تشكيل».";
        return;
      }
      fr.p++;
      frDraw();
      scrollTo(0, 0);
    };
    $("frs").onclick = (e) => {
      if (e.target.id == "frs") e.target.classList.remove("show");
    };
    fz.querySelectorAll(".slot").forEach(
      (b) =>
        (b.onclick = () => {
          const i = +b.dataset.i,
            pos = F[f][i][0],
            ls = frPool()
              .filter(([q]) => q.pos.includes(pos))
              .sort((a, b) => b[0].r - a[0].r);
          $("frpn").innerHTML =
            `<b>${L[pos]}</b>${l[i] != null ? ` <button id="frrm" style="margin-inline-start:8px">إزالة</button>` : ""}<input class="s" id="frq" placeholder="ابحث..." style="margin-top:8px"><div id="frl"></div>`;
          const rl = () => {
            const q = $("frq").value.trim();
            $("frl").innerHTML = ls
              .filter(([x]) => x.n.includes(q))
              .map(
                ([x, k]) =>
                  `<button class="it" data-k="${k}" ${l.includes(k) && l[i] != k ? "disabled" : ""}><span style="display:flex;align-items:center;gap:8px"><i class="av" style="background:${col(x.n)}">${ini(x.n)}</i>${x.n}</span><span class="mut">${x.r}</span></button>`,
              )
              .join("");
            $("frl")
              .querySelectorAll(".it")
              .forEach(
                (c) =>
                  (c.onclick = () => {
                    l[i] = +c.dataset.k;
                    frDraw();
                  }),
              );
          };
          $("frq").oninput = rl;
          rl();
          if ($("frrm"))
            $("frrm").onclick = () => {
              l[i] = null;
              frDraw();
            };
          $("frs").classList.add("show");
        }),
    );
  } else {
    const ts = (id) =>
      `<select id="${id}">${TD.map((t, i) => `<option value="${i}" ${i == 5 ? "selected" : ""}>${t[0]}</option>`).join("")}</select>`;
    const sm = (p) => `خطة ${fr.f[p]}`;
    fz.innerHTML =
      top +
      `<div class="card"><b>اللاعب 1</b><div class="mut">${sm(0)}</div><div class="row" style="margin-top:8px;align-items:center"><span class="mut">التكتيك:</span>${ts("fta")}</div></div><div class="card"><b>اللاعب 2</b><div class="mut">${sm(1)}</div><div class="row" style="margin-top:8px;align-items:center"><span class="mut">التكتيك:</span>${ts("ftb")}</div></div><div class="card"><b>كيف تبدأ المباراة؟</b><button class="pri big" id="frgo" style="margin-top:8px">▶️ العب المباراة (مباشر)</button><button class="big" id="frai" style="margin-top:8px">🤖 الـ AI يحدد النتيجة</button></div><div id="frlive"></div>`;
    $("frback").onclick = () => show("home");
    const go = (inst) => {
      $("frgo").disabled = $("frai").disabled = true;
      const ta = +$("fta").value,
        tb = +$("ftb").value,
        mk = (p) => fr.l[p].map((k, i) => ({ p: P[k], s: F[fr.f[p]][i][0] }));
      const SA = mk(0),
        SB = mk(1),
        R = duel(
          { n: "اللاعب 1", pr: prof(SA), t: ta, q: 1, S: SA },
          { n: "اللاعب 2", pr: prof(SB), t: tb, q: 1, S: SB },
        ),
        b1 = tbn(ta, tb);
      runLive(
        $("frlive"),
        R.ev,
        "اللاعب 1",
        "اللاعب 2",
        () => {},
        (sa, sb) =>
          `<div class="sb">${sa > sb ? "🏆 فاز اللاعب 1" : sa < sb ? "🏆 فاز اللاعب 2" : "🤝 تعادل"}</div><div class="mut" style="text-align:center">${b1 > 0 ? "تكتيك اللاعب 1 تفوق ✅" : b1 < 0 ? "تكتيك اللاعب 2 تفوق ✅" : "التكتيكات متعادلة"}</div><div style="text-align:center;margin-top:6px"><button id="frnew">🔄 تحدي جديد</button></div>`,
        inst,
      );
    };
    $("frgo").onclick = () => go(false);
    $("frai").onclick = () => go(true);
  }
}
/* ---- كأس العالم (بعد كل الدوريات) ---- */
const NT = [
  ["الأرجنتين", 91],
  ["فرنسا", 91],
  ["إسبانيا", 90],
  ["البرازيل", 90],
  ["إنجلترا", 89],
  ["ألمانيا", 88],
  ["البرتغال", 88],
  ["هولندا", 87],
  ["إيطاليا", 86],
  ["بلجيكا", 85],
  ["كرواتيا", 84],
  ["أوروغواي", 84],
  ["المغرب", 83],
  ["كولومبيا", 83],
  ["الولايات المتحدة", 80],
  ["المكسيك", 80],
  ["اليابان", 80],
  ["السنغال", 79],
  ["سويسرا", 79],
  ["الدنمارك", 79],
  ["كوريا الجنوبية", 78],
  ["مصر", 77],
  ["نيجيريا", 77],
  ["الإكوادور", 76],
  ["إيران", 76],
  ["أستراليا", 75],
  ["بولندا", 75],
  ["صربيا", 75],
  ["الجزائر", 75],
  ["تونس", 73],
  ["السعودية", 72],
  ["كندا", 74],
];
const KOR = ["دور الـ16", "ربع النهائي", "نصف النهائي", "النهائي"];
const wz = document.createElement("div");
wz.id = "wc";
wz.hidden = true;
document.body.appendChild(wz);
function rec2(tb, x, gx, y, gy) {
  const X = tb[x],
    Y = tb[y];
  X.p++;
  Y.p++;
  X.gf += gx;
  X.ga += gy;
  Y.gf += gy;
  Y.ga += gx;
  if (gx > gy) X.pts += 3;
  else if (gx < gy) Y.pts += 3;
  else {
    X.pts++;
    Y.pts++;
  }
}
function wcPick() {
  const w = G.wc,
    pool = NT.filter((t) => !w.g.includes(t[0]) && !w.used.includes(t[0])).sort(
      (a, b) => b[1] - a[1],
    ),
    lim = [99, 14, 8, 5][w.k],
    c = pool.slice(0, lim),
    o = c[Math.floor(Math.random() * c.length)];
  w.opp = o;
  w.used.push(o[0]);
}
function openWC() {
  if (!G.wc) {
    const g = NT.slice()
        .sort(() => Math.random() - 0.5)
        .slice(0, 3),
      tb = {};
    [ME, ...g.map((t) => t[0])].forEach(
      (n) => (tb[n] = { p: 0, pts: 0, gf: 0, ga: 0 }),
    );
    for (let i = 0; i < 3; i++)
      for (let j = i + 1; j < 3; j++) {
        const A = g[i],
          B = g[j];
        rec2(
          tb,
          A[0],
          pois(Math.min(4, 1.35 * Math.exp((A[1] - B[1]) / 12))),
          B[0],
          pois(Math.min(4, 1.35 * Math.exp((B[1] - A[1]) / 12))),
        );
      }
    G.wc = { st: "group", m: 0, k: 0, g: g.map((t) => t[0]), tb, used: [] };
    save();
  }
  show("wc");
  wcDraw();
}
function wcDraw() {
  const w = G.wc;
  wz.innerHTML = `<div class="top"><button id="wcb">→ رجوع</button><b>🌍 كأس العالم</b></div><div id="wctop"></div><div id="wclive"></div>`;
  $("wcb").onclick = () => {
    show("competitions");
  };
  wcTop();
}
function wcTop() {
  const w = G.wc,
    el = $("wctop");
  let h = "";
  if (w.st == "champ")
    h = `<div class="card" style="text-align:center"><div style="font-size:3rem">🏆🌍👑</div><div class="dev" style="font-size:1.4rem;margin:8px 0">مبروك يا بطل العالم!</div><div>توّجت بكأس العالم المستقل عن الدوريات المحلية. إنجاز أسطوري يستاهل التصفيق! 👏🎉</div><div class="mut" style="margin-top:8px">🎁 مكافأة التتويج: +5,000 🪙</div><button class="pri big" id="wcr" style="margin-top:10px">🔄 العب كأس العالم من جديد</button></div>`;
  else if (w.st == "out")
    h = `<div class="card" style="text-align:center"><div style="font-size:2.5rem">😕</div><b>خرجت من كأس العالم</b><div class="mut" style="margin:6px 0">الحمد لله على المشوار الجميل — جرّب تاني بتكتيك أحسن!</div><button class="pri big" id="wcr">🔄 ابدأ كأس العالم من جديد</button></div>`;
  else {
    const rk = Object.entries(w.tb).sort(
      (a, b) =>
        b[1].pts - a[1].pts ||
        b[1].gf - b[1].ga - (a[1].gf - a[1].ga) ||
        b[1].gf - a[1].gf,
    );
    const opp = w.st == "group" ? w.g[w.m] : w.opp[0];
    h =
      `<div class="card"><b>${w.st == "group" ? "دور المجموعات — مباراة " + (w.m + 1) + " من 3 · الأول والثاني يتأهلوا" : KOR[w.k] + " — خروج المغلوب"}</b>` +
      (w.st == "group"
        ? rk
            .map(
              (e, i) =>
                `<div class="pr" style="${e[0] == ME ? "font-weight:700;color:var(--ac)" : ""}"><span style="width:22px">${i + 1}</span><span class="mt">${e[0]}</span><span style="width:34px">${e[1].p}</span><span style="width:34px;text-align:center">${e[1].pts}</span></div>`,
            )
            .join("")
        : "") +
      `</div><div class="card"><div class="row" style="align-items:center"><span class="mut">تكتيكك:</span><select id="wqt">${T.map((t, i) => `<option value="${i}" ${i == tac ? "selected" : ""}>${TD[i][0]}</option>`).join("")}</select></div><button class="pri big" id="wcgo" style="margin-top:8px">⚽ العب ضد ${opp}</button></div>`;
  }
  el.innerHTML = h;
  if ($("wcr"))
    $("wcr").onclick = () => {
      G.wc = null;
      save();
      openWC();
    };
  if ($("wqt"))
    $("wqt").onchange = (e) => {
      tac = +e.target.value;
      G.tac = tac;
      G.cust = 0;
      G.cq = 1;
      save();
    };
  if ($("wcgo")) $("wcgo").onclick = wcPlay;
}
function wcPlay() {
  const w = G.wc;
  if (lu.includes(null)) {
    $("wclive").innerHTML = `<div class="card">أكمل التشكيل أولًا.</div>`;
    return;
  }
  $("wcgo").disabled = true;
  const opp = w.st == "group" ? NT.find((t) => t[0] == w.g[w.m]) : w.opp,
    ts = sty(opp[0]),
    bt = tbn(tac, ts);
  const S = lu.map((k, i) => ({ p: P[k], s: F[fm][i][0] })),
    A = { n: "فريقك", pr: prof(S), t: tac, q: G.cust ? G.cq || 1 : 1, S },
    B = {
      n: opp[0],
      pr: { att: opp[1], def: opp[1], av: AV0, dv: DV0 },
      t: ts,
      q: 1,
      S: null,
    };
  const R = duel(A, B);
  let note = "";
  const fin = () => {
    const a = R.a,
      b = R.b;
    G.coins += matchReward(a, b);
    if (w.st == "group") {
      rec2(w.tb, ME, a, opp[0], b);
      w.m++;
      if (w.m >= 3) {
        const rk = Object.keys(w.tb).sort(
          (x, y) =>
            w.tb[y].pts - w.tb[x].pts ||
            w.tb[y].gf - w.tb[y].ga - (w.tb[x].gf - w.tb[x].ga) ||
            w.tb[y].gf - w.tb[x].gf,
        );
        if (rk.indexOf(ME) < 2) {
          w.st = "ko";
          w.k = 0;
          wcPick();
          note = "🎉 تأهلت لدور الـ16!";
        } else {
          w.st = "out";
          note = "خرجت من دور المجموعات";
        }
      }
    } else {
      let win = a > b;
      if (a == b) {
        const p = Math.max(
          0.3,
          Math.min(0.7, 0.5 + ((A.pr.att + A.pr.def) / 2 - opp[1]) / 100),
        );
        win = Math.random() < p;
        note = `⚖️ تعادل — ركلات الترجيح: ${win ? "فزت ✅" : "خسرت ❌"}`;
      }
      if (win) {
        w.k++;
        if (w.k >= 4) {
          w.st = "champ";
          G.coins += 5000;
        } else {
          wcPick();
          note += " 🎉 تأهلت للدور التالي!";
        }
      } else {
        w.st = "out";
        note += " خروج من البطولة";
      }
    }
    save();
    upd();
    wcTop();
  };
  runLive(
    $("wclive"),
    R.ev,
    "فريقك",
    opp[0],
    fin,
    (sa, sb) =>
      `<div class="sb">${sa > sb ? "🏆 فزت!" : sa == sb ? "🤝 تعادل" : "😬 خسرت"}</div><div style="text-align:center">${note}</div><div class="mut" style="text-align:center">أسلوب الخصم: ${T[ts]} (${bt > 0 ? "تكتيكك تفوق ✅" : bt < 0 ? "تكتيكه تفوق ❌" : "متعادل ➖"})</div>`,
  );
}
const _dt2 = drawTb;
drawTb = function () {
  _dt2();
  if (G.lg < LGS.length - 1 || !(G.wc || (G.fin && G.fin.q))) return;
  const b = document.createElement("button");
  b.className = "pri big";
  b.style.marginTop = "8px";
  b.textContent =
    G.wc && G.wc.st == "champ" ? "🏆 كأس العالم — أنت البطل" : "🌍 كأس العالم";
  b.onclick = openWC;
  $("act").appendChild(b);
};
/* ===== end patch ===== */

$("ov").parentElement.hidden = true;
build();
upd();
render();
drawSaves();
void restoreAccountSession();

document.querySelectorAll(".code-toggle").forEach((button) => {
  button.addEventListener("click", (event) => {
    event.preventDefault();
    event.stopPropagation();
    const panel = button.nextElementSibling;
    if (!panel || !panel.classList.contains("code-panel")) return;
    panel.hidden = !panel.hidden;
    if (!panel.hidden) panel.querySelector("[data-code-input]")?.focus();
  });
  button.addEventListener("keydown", (event) => event.stopPropagation());
});
document.querySelectorAll(".code-panel").forEach((form) => {
  form.addEventListener("click", (event) => event.stopPropagation());
  form.addEventListener("keydown", (event) => event.stopPropagation());
  form.addEventListener("submit", async (event) => {
    event.preventDefault();
    event.stopPropagation();
    const input = form.querySelector("[data-code-input]");
    const message = form.querySelector("[data-code-message]");
    const code = String(input?.value || "").trim();
    const say = (text, ok = false) => {
      if (!message) return;
      message.textContent = text;
      message.dataset.kind = ok ? "success" : "error";
    };
    if (!authUser) {
      say("سجّل الدخول إلى حسابك أولًا لاسترداد المكافأة.");
      return;
    }
    const submit = form.querySelector('[type="submit"]');
    if (submit) submit.disabled = true;
    say("جارٍ التحقق من الكود على الخادم…");
    try {
      await flushCloudSave();
      const result = await apiRequest("/api/game/redeem", {
        method: "POST",
        body: { code },
      });
      authUser.coins = result.coins;
      authUser.balanceVersion = result.balanceVersion;
      G.coins = result.coins;
      G.economyVersion = 1;
      save();
      upd();
      if (input) input.value = "";
      say("تمت إضافة مكافأة 1,000,000 كوين إلى حسابك.", true);
    } catch (error) {
      say(error.message || "تعذر التحقق من الكود الآن.");
    } finally {
      if (submit) submit.disabled = false;
    }
  });
});


/* ===== بطاقات FUT، تطوير OVR ومحرك المباراة المباشر ===== */
G.upgrades = normalizeUpgrades(G.upgrades);
G.sitOut = normalizeSitOut(G.sitOut);
const FUT_HERO_NAMES = new Set([
  "ديفيد جينولا",
  "إيدن هازارد",
  "ريكاردو كواريسما",
  "ماريو غوميز",
  "ماريو ماندزوكيتش",
  "دافور شوكر",
  "باتريك كلويفرت",
]);
const FUT_HERO_IDS = new Set(
  P.map((player, index) => (FUT_HERO_NAMES.has(player.n) ? index : -1)).filter(
    (index) => index >= 0,
  ),
);
const FUT_TIER_LABELS = {
  all: "الكل",
  gold: "Gold",
  silver: "Silver",
  bronze: "Bronze",
  legend: "Legend",
  hero: "Hero",
  special: "خاص",
};
const playerRating = (index) => {
  const player = P[index];
  if (!player) return 0;
  return player.mk ? player.r : Math.min(99, player.r + (G.upgrades?.[index] || 0));
};
const upgradeLimit = (index) =>
  P[index]?.mk ? 0 : Math.min(5, Math.max(0, 99 - P[index].r));
const isSittingOut = (index) => !!G.sitOut?.[index];
const playerTier = (index) => {
  const player = P[index];
  if (!player) return "bronze";
  if (FUT_HERO_IDS.has(index)) return "hero";
  if (LEG.has(player.n)) return "legend";
  const rating = playerRating(index);
  return rating >= 75 ? "gold" : rating >= 65 ? "silver" : "bronze";
};
const cardMarkup = (index, compact = false) => {
  const player = P[index];
  const tier = player.mk ? "special" : playerTier(index);
  const rating = playerRating(index);
  return `<div class="fifa-card ${tier}${compact ? " compact" : ""}"><b class="fc-rating">${rating}</b><i class="fc-face" style="background:${col(player.n)}">${ini(player.n)}</i><span class="fc-pos">${player.pos[0]}</span><strong class="fc-name">${escapeHTML(player.n)}</strong><span class="fc-rarity">${FUT_TIER_LABELS[tier]}</span></div>`;
};
const tierPill = (index) => {
  const tier = P[index].mk ? "special" : playerTier(index);
  return `<span class="rarity-pill ${tier}">${FUT_TIER_LABELS[tier]}</span>`;
};
const baseRenderWithCards = render;
render = function () {
  baseRenderWithCards();
  const selected = lu.filter((index) => index != null);
  document.querySelectorAll(".slot").forEach((slot) => {
    const fieldIndex = Number(slot.dataset.i);
    const playerIndex = lu[fieldIndex];
    const position = F[fm][fieldIndex][0];
    if (playerIndex == null) {
      slot.setAttribute("aria-label", `اختيار ${L[position]}`);
      return;
    }
    const player = P[playerIndex];
    slot.innerHTML = `${cardMarkup(playerIndex)}<span class="nm">${escapeHTML(player.n)}</span>`;
    slot.setAttribute(
      "aria-label",
      `${player.n}، ${FUT_TIER_LABELS[player.mk ? "special" : playerTier(playerIndex)]}، ${playerRating(playerIndex)} OVR. اضغط للتغيير`,
    );
  });
  $("avg").textContent = selected.length
    ? (selected.reduce((sum, index) => sum + playerRating(index), 0) / selected.length).toFixed(1)
    : "–";
};
function open(i, selectedTier = "all") {
  cur = i;
  const position = F[fm][i][0];
  const list = G.owned
    .filter((index) => P[index]?.pos.includes(position))
    .filter((index) => selectedTier === "all" || playerTier(index) === selectedTier)
    .sort((a, b) => playerRating(b) - playerRating(a));
  const tiers = ["all", "gold", "silver", "bronze", "legend", "hero"];
  $("panel").innerHTML =
    `<div class="top"><b>${L[position]} — اختر بطاقتك</b>${lu[i] != null ? '<button id="rm">إزالة</button>' : ""}</div>` +
    `<div class="card-tabs" role="group" aria-label="تصفية حسب فئة البطاقة">${tiers
      .map(
        (tier) =>
          `<button type="button" class="${tier === selectedTier ? "on" : ""}" data-tier="${tier}" aria-pressed="${tier === selectedTier}">${FUT_TIER_LABELS[tier]}</button>`,
      )
      .join("")}</div>` +
    (list.length
      ? `<div class="card-picker">${list
          .map(
            (index) =>
              `<button type="button" class="card-pick" data-k="${index}" ${isSittingOut(index) || (lu.includes(index) && lu[i] !== index) ? "disabled" : ""}>${cardMarkup(index, true)}<span class="card-pick-copy"><strong>${escapeHTML(P[index].n)}</strong><span>${playerRating(index)} OVR · ${P[index].pos.join("/")}</span>${isSittingOut(index) ? '<span class="mut">راحة مباراة</span>' : tierPill(index)}</span></button>`,
          )
          .join("")}</div>`
      : '<p class="mut">אין לך بطاقة مملوكة من الفئة دي في المركز؛ افتح باكات أو اختار فئة تانية.</p>');
  $("panel")
    .querySelectorAll("[data-tier]")
    .forEach((button) => (button.onclick = () => open(cur, button.dataset.tier)));
  $("panel")
    .querySelectorAll(".card-pick")
    .forEach(
      (button) =>
        (button.onclick = () => {
          lu[cur] = Number(button.dataset.k);
          close();
          render();
          save();
        }),
    );
  if ($("rm"))
    $("rm").onclick = () => {
      lu[cur] = null;
      close();
      render();
      save();
    };
  $("sheet").classList.add("show");
}
function drawPlayers(q = "") {
  const owned = new Set(G.owned);
  const list = P.map((player, index) => [player, index])
    .filter(([player]) => player.n.includes(q))
    .sort((a, b) => playerRating(b[1]) - playerRating(a[1]));
  $("pcount").textContent = `تملك ${G.owned.length} من ${P.length}`;
  $("plist").innerHTML = list
    .map(
      ([player, index]) =>
        `<div class="pr" style="opacity:${owned.has(index) ? 1 : 0.45}"><i class="av" style="background:${col(player.n)}">${ini(player.n)}</i><div class="mt">${escapeHTML(player.n)}<small>${player.pos.map((position) => L[position]).join(" / ")}${owned.has(index) ? " · ✓ معك" : ""} · +${G.upgrades[index] || 0} OVR${isSittingOut(index) ? " · راحة مباراة" : ""}</small></div>${tierPill(index)}<b style="color:var(--ac)">${playerRating(index)}</b></div>`,
    )
    .join("");
}
function drawTraining(query = "") {
  const list = G.owned
    .filter((index) => P[index]?.n.includes(query))
    .sort((a, b) => playerRating(b) - playerRating(a));
  $("training-list").innerHTML = list
    .map((index) => {
      const level = G.upgrades[index] || 0;
      const max = upgradeLimit(index);
      const cost = 120 + level * 80;
      const disabled = !max || level >= max || G.coins < cost;
      const label = !max || level >= max ? "وصل للحد" : `تطوير +1 · ${cost} 🪙`;
      return `<div class="card training-row"><i class="av" style="background:${col(P[index].n)}">${ini(P[index].n)}</i><div class="mt"><b>${escapeHTML(P[index].n)}</b><small class="mut">${playerRating(index)} OVR · تطوير +${level}/${max} · ${FUT_TIER_LABELS[P[index].mk ? "special" : playerTier(index)]}</small></div><button type="button" class="train-action ${disabled ? "" : "pri"}" data-train="${index}" ${disabled ? "disabled" : ""}>${label}</button></div>`;
    })
    .join("");
  $("training-list")
    .querySelectorAll("[data-train]")
    .forEach(
      (button) =>
        (button.onclick = () => {
          const index = Number(button.dataset.train);
          const level = G.upgrades[index] || 0;
          const max = upgradeLimit(index);
          const cost = 120 + level * 80;
          if (!G.owned.includes(index) || level >= max || G.coins < cost) return;
          G.coins -= cost;
          G.upgrades[index] = level + 1;
          save();
          upd();
          drawTraining($("training-search").value.trim());
          drawPlayers($("psearch").value.trim());
          render();
        }),
    );
}
$("bTraining").onclick = () => {
  $("training-search").value = "";
  drawTraining();
  show("training");
};
$("training-search").oninput = (event) => drawTraining(event.target.value.trim());

const MATCH_DURATION_MS = 15_000;
const boundedRate = (value) => Math.max(0.15, Math.min(4.5, value));
const tacticAdjustment = (value, quality) =>
  value > 0 ? value * quality : value * (2 - quality);
const expectedGoals = (attack, defense, attackTactic, defenseTactic, quality) =>
  boundedRate(
    1.35 *
      Math.exp((attack.att - defense.def) / 11) *
      Math.sqrt(attack.av / AV0) *
      Math.sqrt(DV0 / defense.dv) *
      (1 + (TD[attackTactic][2] - 3) * 0.07) *
      (1 - (TD[defenseTactic][3] - 3) * 0.08) *
      (1 + tacticAdjustment(tbn(attackTactic, defenseTactic), quality) * 0.05) *
      quality,
  );
function duel(A, B) {
  const events = [];
  let a = 0;
  let b = 0;
  const power = [1, 1];
  const yellows = [new Map(), new Map()];
  const teams = [A, B];
  for (let minute = 1; minute <= 90; minute++) {
    for (let side = 0; side < 2; side++) {
      const team = teams[side];
      if (team.S?.length && Math.random() < 0.0006) {
        const victimIndex = Math.floor(Math.random() * team.S.length);
        const [victim] = team.S.splice(victimIndex, 1);
        power[side] *= 0.96;
        events.push([minute, `🏥 ${victim.p.n} اتعرض لإصابة وخرج من المباراة`, 0]);
      }
      if (Math.random() < 0.00008) {
        const victim = team.S?.length
          ? team.S.splice(Math.floor(Math.random() * team.S.length), 1)[0]
          : null;
        power[side] *= 0.84;
        events.push([minute, `🟥 ${victim?.p.n || "لاعب"} من ${team.n} اتطرد — يكمل المباراة بعشرة لاعبين`, 0]);
      }
    }
    if (Math.random() < 0.006) {
      const side = Math.random() < 0.5 ? 0 : 1;
      const team = teams[side];
      const player = team.S?.length
        ? team.S[Math.floor(Math.random() * team.S.length)]?.p.n
        : null;
      if (player) {
        const count = (yellows[side].get(player) || 0) + 1;
        yellows[side].set(player, count);
        if (count > 1) {
          const playerIndex = team.S.findIndex((item) => item.p.n === player);
          if (playerIndex >= 0) team.S.splice(playerIndex, 1);
          power[side] *= 0.84;
          events.push([minute, `🟨🟥 ${player} — إنذار ثانٍ وطرد`, 0]);
        } else events.push([minute, `🟨 إنذار ${player}`, 0]);
      } else events.push([minute, `🟨 إنذار على ${team.n}`, 0]);
    }
    const attackA = { ...A.pr, att: A.pr.att * power[0], def: A.pr.def * power[0] };
    const attackB = { ...B.pr, att: B.pr.att * power[1], def: B.pr.def * power[1] };
    const xa = expectedGoals(attackA, attackB, A.t, B.t, A.q) * (2 - power[1]);
    const xb = expectedGoals(attackB, attackA, B.t, A.t, B.q) * (2 - power[0]);
    if (Math.random() < xa / 90) {
      a++;
      events.push([minute, `⚽ هدف ${A.n}! سجّله ${pk(A.S) || "لاعبك"}`, 1]);
    } else if (Math.random() < 0.03)
      events.push([minute, `🎯 فرصة خطيرة لـ${A.n} والحارس يتصدى`, 0]);
    if (Math.random() < xb / 90) {
      b++;
      const scorer = pk(B.S);
      events.push([minute, `🥅 هدف ${B.n}` + (scorer ? `! سجّله ${scorer}` : ""), 2]);
    } else if (Math.random() < 0.025)
      events.push([minute, `🧤 ${B.n} يهدد المرمى والدفاع ينقذ الموقف`, 0]);
  }
  return { ev: events, a, b };
}
runLive = function (element, events, teamA, teamB, finish, footer, instant) {
  clearInterval(timer);
  const start = performance.now();
  let minute = instant ? 89 : 0;
  let skipRequested = false;
  const draw = () => {
    const ended = minute >= 90;
    const visible = events.filter((event) => event[0] <= minute);
    const scoreA = visible.filter((event) => event[2] === 1).length;
    const scoreB = visible.filter((event) => event[2] === 2).length;
    const lines = visible.map((event) => [event[0], event[1]]);
    if (minute >= 45) lines.push([45, "⏸️ نهاية الشوط الأول"]);
    lines.sort((a, b) => b[0] - a[0]);
    element.innerHTML =
      `<div class="sb">${escapeHTML(teamA)} ${scoreA} - ${scoreB} ${escapeHTML(teamB)}</div><div class="match-clock">${ended ? "انتهت المباراة" : `الدقيقة ${minute} من 90 · مدة العرض ${MATCH_DURATION_MS / 1000} ثانية`}</div>` +
      (ended
        ? footer(scoreA, scoreB)
        : '<div style="text-align:center;margin-top:6px"><button id="skp">⏩ تخطي المباراة</button></div>') +
      `<div class="match-events" style="margin-top:8px">${lines.map((line) => `<div class="lg">${line[0]}′ ${escapeHTML(line[1])}</div>`).join("")}</div>`;
    const skip = element.querySelector("#skp");
    if (skip) skip.onclick = () => { skipRequested = true; };
  };
  draw();
  timer = setInterval(() => {
    const next = instant || skipRequested
      ? 90
      : Math.min(90, Math.floor(((performance.now() - start) / MATCH_DURATION_MS) * 90));
    if (next !== minute) {
      minute = next;
      if (minute >= 90) {
        clearInterval(timer);
        finish();
      }
      draw();
    }
  }, 100);
};
play = function (opponent, leagueIndex = -1, matchIndex = -1, liveId = "live") {
  clearInterval(timer);
  if (leagueIndex === -2 || leagueIndex === -3) show("game");
  if (leagueIndex >= 0 && !Array.isArray(G.done)) G.done = [];
  const act = $("act");
  if (act) act.innerHTML = "";
  let live = $(liveId);
  if (!live && (leagueIndex === -2 || leagueIndex === -3)) {
    const matchView = $("match");
    if (matchView) {
      live = document.createElement("div");
      live.id = liveId;
      matchView.replaceChildren(live);
    }
  }
  if (!live) return;
  if (lu.includes(null)) {
    live.innerHTML = '<div class="card">أكمل تشكيل الـ11 لاعب الأول.</div>';
    return;
  }
  if (leagueIndex >= 0 && matchIndex >= 0 && G.done.includes(matchIndex)) {
    live.innerHTML = '<div class="card">انتهت هذه المباراة بالفعل في الموسم الحالي.</div>';
    return;
  }
  if (leagueIndex >= 0 && !G.tb[opponent[0]])
    G.tb[opponent[0]] = { p: 0, pts: 0, gf: 0, ga: 0 };
  const activeLineup = lu.slice();
  const usedPlayers = new Set(lu);
  const sitOutAtStart = new Set(Object.keys(G.sitOut).map(Number));
  const injuredSlots = new Set();
  const suspendedSlots = new Set();
  const requiredSlots = new Set();
  const redSlots = new Set();
  const yellowCards = new Map();
  const events = [];
  let opponentPower = 1;
  let goalsFor = 0;
  let goalsAgainst = 0;
  let minute = 0;
  let substitutions = 0;
  let createdSitOut = false;
  let panelOpen = false;
  let selectedSlot = null;
  let selectedBenchPlayer = null;
  let pauseStartedAt = null;
  let pausedDuration = 0;
  let manualPaused = false;
  let finished = false;
  activeLineup.forEach((index, slot) => {
    if (isSittingOut(index)) {
      activeLineup[slot] = null;
      suspendedSlots.add(slot);
      requiredSlots.add(slot);
    }
  });
  if (requiredSlots.size) {
    panelOpen = true;
    selectedSlot = requiredSlots.values().next().value;
  }
  const opponentTactic = sty(opponent[0]);
  const quality = G.cust ? G.cq || 1 : 1;
  const squad = () =>
    activeLineup
      .map((index, slot) =>
        index == null ? null : { p: P[index], s: F[fm][slot][0], index, slot },
      )
      .filter(Boolean);
  const availableSlots = () =>
    activeLineup
      .map((index, slot) => ({ index, slot }))
      .filter(({ index, slot }) =>
        requiredSlots.size
          ? requiredSlots.has(slot)
          : !redSlots.has(slot) && index != null,
      );
  const eligibleBench = (slot) => {
    const position = F[fm][slot][0];
    const candidates = G.owned.filter((index) => !usedPlayers.has(index) && !isSittingOut(index));
    const matching = candidates.filter((index) => P[index]?.pos.includes(position));
    return matching.length ? matching : candidates;
  };
  const drawLiveBoard = () => {
    const pitch = $("pitch");
    if (!pitch) return;
    pitch.innerHTML = F[fm]
      .map((position, slot) => {
        const index = activeLineup[slot];
        const selectable =
          pauseStartedAt !== null &&
          availableSlots().some((candidate) => candidate.slot === slot);
        const player = index == null ? null : P[index];
        const emptyLabel = injuredSlots.has(slot)
          ? "مصاب — اختر البديل"
          : suspendedSlots.has(slot)
            ? "موقوف — اختر البديل"
            : L[position[0]];
        return `<button class="slot ${player ? "" : "empty"} ${slot === selectedSlot && pauseStartedAt !== null ? "on" : ""}" style="left:${position[1]}%;top:${position[2]}%" data-live-slot="${slot}" ${selectable ? "" : "disabled"}><div class="dot" ${player ? `style="background:${col(player.n)};color:#fff"` : ""}>${player ? ini(player.n) : "+"}${player ? `<i class="bd">${playerRating(index)}</i>` : ""}</div><div class="nm">${player ? escapeHTML(player.n) : escapeHTML(emptyLabel)}</div></button>`;
      })
      .join("");
    pitch.querySelectorAll("[data-live-slot]").forEach((button) => {
      button.onclick = () => {
        const slot = Number(button.dataset.liveSlot);
        if (
          pauseStartedAt === null ||
          !availableSlots().some((candidate) => candidate.slot === slot)
        ) return;
        selectedSlot = slot;
        selectedBenchPlayer = null;
        panelOpen = true;
        draw();
      };
    });
    $("cnt").textContent = squad().length;
  };
  const endMessage = () => {
    const result =
      goalsFor > goalsAgainst ? "🏆 فزت!" : goalsFor === goalsAgainst ? "🤝 تعادل" : "😬 خسرت";
    const injuries = events.filter((event) => event.kind === "injury").length;
    const reds = events.filter((event) => event.kind === "red").length;
    return `<div class="sb">${result}</div><div class="mut" style="text-align:center">تبديلات ${substitutions}/5 · إصابات ${injuries} · طرد ${reds} (أحداث هذه المباراة فقط)</div><div class="mut" style="text-align:center">أسلوب الخصم: ${T[opponentTactic]} (${tbn(tac, opponentTactic) > 0 ? "تكتيكك تفوق ✅" : tbn(tac, opponentTactic) < 0 ? "تكتيكه تفوق ❌" : "متعادل ➖"})</div>`;
  };
  const finish = () => {
    if (finished) return;
    finished = true;
    sitOutAtStart.forEach((index) => delete G.sitOut[index]);
    if (sitOutAtStart.size || createdSitOut) save();
    if (leagueIndex === -2) {
      const worldCup = G.wc;
      const regularTimeDraw = goalsFor === goalsAgainst;
      G.coins += matchReward(goalsFor, goalsAgainst);
      if (worldCup.st === "group") {
        rec2(worldCup.tb, ME, goalsFor, opponent[0], goalsAgainst);
        worldCup.m++;
        if (worldCup.m >= 3) {
          const ranking = Object.keys(worldCup.tb).sort(
            (left, right) =>
              worldCup.tb[right].pts - worldCup.tb[left].pts ||
              worldCup.tb[right].gf - worldCup.tb[right].ga - (worldCup.tb[left].gf - worldCup.tb[left].ga) ||
              worldCup.tb[right].gf - worldCup.tb[left].gf,
          );
          if (ranking.indexOf(ME) < 2) {
            worldCup.st = "ko";
            worldCup.k = 0;
            wcPick();
          } else worldCup.st = "out";
        }
      } else {
        let won = goalsFor > goalsAgainst;
        if (goalsFor === goalsAgainst) {
          const profile = prof(squad());
          const chance = Math.max(0.3, Math.min(0.7, 0.5 + ((profile.att + profile.def) / 2 - opponent[1]) / 100));
          won = Math.random() < chance;
        }
        if (won) {
          worldCup.k++;
          if (worldCup.k >= 4) {
            worldCup.st = "champ";
            G.coins += 5000;
          } else wcPick();
        } else worldCup.st = "out";
      }
      save();
      upd();
      wcTop();
      show("wc");
      return;
    }
    if (leagueIndex === -3) {
      const tournament = G.ucl;
      const regularTimeDraw = goalsFor === goalsAgainst;
      let advanced = goalsFor > goalsAgainst;
      if (regularTimeDraw) {
        const profile = prof(squad());
        const chance = Math.max(0.3, Math.min(0.7, 0.5 + ((profile.att + profile.def) / 2 - opponent[1]) / 100));
        advanced = Math.random() < chance;
      }
      G.coins += matchReward(goalsFor, goalsAgainst);
      tournament.last = { opponent: opponent[0], goalsFor, goalsAgainst, advanced };
      if (advanced) {
        tournament.stage++;
        if (tournament.stage >= KOR.length) {
          tournament.status = "champ";
          tournament.championReward = 2500;
          G.coins += tournament.championReward;
        }
      } else tournament.status = "out";
      save();
      upd();
      renderUCL();
      show("ucl");
      return;
    }
    if (leagueIndex < 0) {
      if (typeof freeBtn === "function") freeBtn();
      return;
    }
    const reward = matchReward(goalsFor, goalsAgainst, leagueIndex);
    G.coins += reward;
    rec(ME, goalsFor, opponent[0], goalsAgainst);
    G.done.push(matchIndex);
    aiRound(matchIndex);
    if (G.done.length >= LG[LGS[leagueIndex]].length) {
      const rank = ranked().findIndex((entry) => entry[0] === ME);
      G.fin = { rank: rank + 1, q: rank < 1 };
      if (rank === 0) {
        const championReward = leagueChampionReward(leagueIndex);
        G.coins += championReward;
        G.fin.championReward = championReward;
      }
    }
    save();
    upd();
    drawTb();
  };
  const processMinute = () => {
    let active = squad();
    const injuryCandidates =
      substitutions < 5 ? active.filter((player) => eligibleBench(player.slot).length) : [];
    if (injuryCandidates.length && Math.random() < 0.0008) {
      const victim = injuryCandidates[Math.floor(Math.random() * injuryCandidates.length)];
      activeLineup[victim.slot] = null;
      injuredSlots.add(victim.slot);
      requiredSlots.add(victim.slot);
      selectedSlot = victim.slot;
      panelOpen = true;
      pauseStartedAt = performance.now();
      G.sitOut[victim.index] = 1;
      createdSitOut = true;
      save();
      events.push({ minute, text: `🏥 ${victim.p.n} اتصاب وخرج؛ المباراة متوقفة حتى استبداله`, kind: "injury" });
      return;
    }
    active = squad();
    if (active.length && Math.random() < 0.00008) {
      const victim = active[Math.floor(Math.random() * active.length)];
      activeLineup[victim.slot] = null;
      injuredSlots.delete(victim.slot);
      redSlots.add(victim.slot);
      G.sitOut[victim.index] = 1;
      createdSitOut = true;
      save();
      events.push({ minute, text: `🟥 طرد ${victim.p.n} — فريقك يكمل بعشرة لاعبين`, kind: "red" });
    }
    const stillActive = squad();
    if (stillActive.length && Math.random() < 0.006) {
      const offender = stillActive[Math.floor(Math.random() * stillActive.length)];
      const count = (yellowCards.get(offender.index) || 0) + 1;
      yellowCards.set(offender.index, count);
      if (count > 1) {
        activeLineup[offender.slot] = null;
        injuredSlots.delete(offender.slot);
        redSlots.add(offender.slot);
        G.sitOut[offender.index] = 1;
        createdSitOut = true;
        save();
        events.push({ minute, text: `🟨🟥 ${offender.p.n} — إنذار ثانٍ وطرد`, kind: "red" });
      } else events.push({ minute, text: `🟨 إنذار ${offender.p.n}`, kind: "yellow" });
    }
    if (Math.random() < 0.001) {
      opponentPower *= 0.96;
      events.push({ minute, text: `🏥 إصابة لاعب من ${opponent[0]}`, kind: "opponent-injury" });
    }
    if (Math.random() < 0.00008) {
      opponentPower *= 0.84;
      events.push({ minute, text: `🟥 بطاقة حمراء على ${opponent[0]}`, kind: "opponent-red" });
    }
    const activeSquad = squad();
    if (!activeSquad.length) return;
    const profileA = prof(activeSquad);
    const profileB = {
      att: opponent[1] * opponentPower,
      def: opponent[1] * opponentPower,
      av: AV0,
      dv: DV0,
    };
    const chanceA = expectedGoals(profileA, profileB, tac, opponentTactic, quality) / 90;
    const chanceB = expectedGoals(profileB, profileA, opponentTactic, tac, 1) / 90;
    if (Math.random() < chanceA) {
      goalsFor++;
      const scorer = pk(activeSquad);
      events.push({ minute, text: `⚽ هدف لفريقك! سجّله ${scorer || "لاعبك"}`, kind: "goal-for" });
    }
    if (Math.random() < chanceB) {
      goalsAgainst++;
      events.push({ minute, text: `🥅 ${opponent[0]} يسجّل`, kind: "goal-against" });
    }
    if (minute === 45) events.push({ minute, text: "⏸️ نهاية الشوط الأول", kind: "break" });
  };
  const draw = () => {
    const now = performance.now();
    const elapsed = now - start - pausedDuration - (pauseStartedAt === null ? 0 : now - pauseStartedAt);
    const remaining = Math.max(0, Math.ceil((MATCH_DURATION_MS - elapsed) / 1000));
    const clockText =
      pauseStartedAt !== null
        ? requiredSlots.size
          ? "متوقفة — بدّل اللاعب المصاب للمتابعة"
          : "متوقفة — اختر لاعبًا من لوحة التشكيلة أو تابع"
        : `الدقيقة ${minute}′ / 90 · الوقت ${String(Math.floor(remaining / 60)).padStart(2, "0")}:${String(remaining % 60).padStart(2, "0")}`;
    const sortedEvents = events.slice(-30).sort((a, b) => b.minute - a.minute);
    if (substitutions >= 5) panelOpen = false;
    live.innerHTML =
      `<div class="sb">فريقك ${goalsFor} - ${goalsAgainst} ${escapeHTML(opponent[0])}</div><div class="match-clock">${clockText}</div>` +
      (!finished
        ? `<div class="match-tools"><div class="row" style="align-items:center;justify-content:space-between"><b>التبديلات ${substitutions}/5</b><button id="match-pause" ${substitutions >= 5 && pauseStartedAt === null ? "disabled" : ""}>${pauseStartedAt === null ? "⏸ إيقاف للتبديل" : requiredSlots.size ? "استبدل الغائب للمتابعة" : "▶ متابعة المباراة"}</button></div><div class="mut">عند الإيقاف استخدم لوحة التشكيلة أعلاه لاختيار الخانة، ثم أكّد البديل هنا.</div>${requiredSlots.size ? '<p class="mut">المباراة متوقفة؛ استبدل كل لاعب مصاب أو موقوف ظاهر هنا لاستكمالها.</p>' : ""}${panelOpen ? (() => {
            const slots = availableSlots();
            const slot = selectedSlot == null || !slots.some((item) => item.slot === selectedSlot) ? slots[0]?.slot : selectedSlot;
            selectedSlot = slot ?? null;
            const candidates = slot == null ? [] : eligibleBench(slot);
            const replacement = candidates.includes(selectedBenchPlayer)
              ? selectedBenchPlayer
              : candidates[0] ?? null;
            selectedBenchPlayer = replacement;
            return slot == null
              ? '<p class="mut">لا يوجد لاعب قابل للتبديل حاليًا.</p>'
              : `<div class="row"><select id="sub-slot" aria-label="المركز المستبدل">${slots.map((item) => `<option value="${item.slot}" ${item.slot === slot ? "selected" : ""}>${item.index == null ? injuredSlots.has(item.slot) ? "تعويض إصابة — إلزامي" : "تعويض غياب — إلزامي" : "استبدال " + escapeHTML(P[item.index].n)} — ${L[F[fm][item.slot][0]]}</option>`).join("")}</select><select id="sub-player" aria-label="البديل">${candidates.map((index) => `<option value="${index}" ${index === replacement ? "selected" : ""}>${escapeHTML(P[index].n)} · ${playerRating(index)} OVR</option>`).join("")}</select><button id="sub-confirm" class="pri" ${!candidates.length ? "disabled" : ""}>تأكيد التبديل</button></div>${candidates.length ? "" : '<p class="mut">مافيش بديل مملوك؛ المباراة تفضل متوقفة لحد ما يبقى فيه لاعب متاح للتبديل.</p>'}`;
          })() : '<div class="mut">الحد الأقصى 5 تبديلات. الإصابات والطرد يخرجون اللاعب من هذه المباراة فقط.</div>'}</div>`
        : endMessage()) +
      `<div class="match-events">${sortedEvents.map((event) => `<div class="lg">${event.minute}′ ${escapeHTML(event.text)}</div>`).join("")}</div>`;
    const toggle = live.querySelector("#sub-toggle");
    if (toggle) toggle.onclick = () => { if (requiredSlots.size) return; panelOpen = !panelOpen; draw(); };
    const pause = live.querySelector("#match-pause");
    if (pause)
      pause.onclick = () => {
        if (requiredSlots.size) return;
        if (pauseStartedAt === null) {
          pauseStartedAt = performance.now();
          manualPaused = true;
          panelOpen = true;
          selectedSlot = null;
        } else if (manualPaused) {
          pausedDuration += performance.now() - pauseStartedAt;
          pauseStartedAt = null;
          manualPaused = false;
          panelOpen = false;
        }
        draw();
      };
    const slotSelect = live.querySelector("#sub-slot");
    if (slotSelect) slotSelect.onchange = (event) => { selectedSlot = Number(event.target.value); selectedBenchPlayer = null; draw(); };
    const playerSelect = live.querySelector("#sub-player");
    if (playerSelect) playerSelect.onchange = (event) => { selectedBenchPlayer = Number(event.target.value); };
    const confirm = live.querySelector("#sub-confirm");
    if (confirm)
      confirm.onclick = () => {
        const slot = Number(live.querySelector("#sub-slot")?.value);
        const replacement = selectedBenchPlayer ?? Number(live.querySelector("#sub-player")?.value);
        const returningFromRest = suspendedSlots.has(slot);
        if (!Number.isInteger(slot) || !G.owned.includes(replacement) || !eligibleBench(slot).includes(replacement) || (!returningFromRest && substitutions >= 5)) return;
        const outgoing = activeLineup[slot];
        const outgoingName = outgoing == null ? (injuredSlots.has(slot) ? "المصاب" : suspendedSlots.has(slot) ? "الموقوف" : "اللاعب الغائب") : P[outgoing].n;
        activeLineup[slot] = replacement;
        usedPlayers.add(replacement);
        selectedBenchPlayer = null;
        injuredSlots.delete(slot);
        suspendedSlots.delete(slot);
        requiredSlots.delete(slot);
        if (!returningFromRest) substitutions++;
        events.push({ minute, text: `🔄 تبديل: ${outgoingName} ← ${P[replacement].n}`, kind: "substitution" });
        if (requiredSlots.size === 0 && pauseStartedAt !== null && !manualPaused) {
          pausedDuration += performance.now() - pauseStartedAt;
          pauseStartedAt = null;
        }
        draw();
      };
    if (finished) render();
    else drawLiveBoard();
  };
  const start = performance.now();
  if (requiredSlots.size) pauseStartedAt = start;
  let processedMinute = 0;
  draw();
  timer = setInterval(() => {
    if (pauseStartedAt !== null) {
      draw();
      return;
    }
    const elapsed = performance.now() - start - pausedDuration;
    const target = Math.min(90, Math.floor((elapsed / MATCH_DURATION_MS) * 90));
    if (target > processedMinute) {
      while (processedMinute < target) {
        minute = ++processedMinute;
        processMinute();
        if (pauseStartedAt !== null) break;
      }
    }
    if (minute >= 90 && pauseStartedAt === null) {
      clearInterval(timer);
      finish();
    }
    draw();
  }, 100);
};
render();
/* ===== نهاية ميزات البطاقات والتدريب والمباراة ===== */


/* كأس العالم يستخدم محرك المباراة الحي نفسه، بما فيه التبديلات والإصابات والطرد. */
wcPlay = function () {
  const worldCup = G.wc;
  if (!worldCup) return;
  if (lu.includes(null)) {
    $("wclive").innerHTML = '<div class="card">أكمل التشكيل أولًا.</div>';
    return;
  }
  const opponent =
    worldCup.st === "group"
      ? NT.find((team) => team[0] === worldCup.g[worldCup.m])
      : worldCup.opp;
  if (!opponent) return;
  if ($("wcgo")) $("wcgo").disabled = true;
  show("game");
  play(opponent, -2, -2, "live");
};

function clubCompetitionPool() {
  const seen = new Set();
  return Object.values(LG)
    .flat()
    .filter(([name]) => {
      if (seen.has(name)) return false;
      seen.add(name);
      return name !== ME;
    });
}
function newUCL() {
  const pool = clubCompetitionPool().sort(() => Math.random() - 0.5);
  return {
    stage: 0,
    status: "playing",
    opponents: pool.slice(0, KOR.length),
    last: null,
    championReward: 0,
  };
}
function openUCL() {
  if (!G.ucl) {
    G.ucl = newUCL();
    save();
  }
  renderUCL();
  show("ucl");
}
function renderUCL() {
  const content = $("ucl-content");
  const tournament = G.ucl;
  if (!content || !tournament) return;
  const resetButton = '<button class="pri big" id="ucl-new">ابدأ دوري أبطال جديدًا</button>';
  if (tournament.status === "champ") {
    content.innerHTML = `<div class="card"><b>🏆 بطل دوري أبطال أوروبا!</b><p class="mut">مكافأة التتويج: +${Number(tournament.championReward || 2500).toLocaleString("en")} كوين.</p>${resetButton}</div>`;
  } else if (tournament.status === "out") {
    content.innerHTML = `<div class="card"><b>انتهى مشوارك في دوري الأبطال.</b><p class="mut">الخسارة لا تمنح كوين؛ التعادل يمنح 25 كوين حتى عند الحسم بركلات الترجيح.</p>${resetButton}</div>`;
  } else {
    const opponent = tournament.opponents[tournament.stage];
    const stage = KOR[Math.min(tournament.stage, KOR.length - 1)];
    content.innerHTML = `<div class="card"><b>${stage} · المباراة ${tournament.stage + 1} من ${KOR.length}</b><p class="mut">المنافس: ${escapeHTML(opponent?.[0] || "غير متاح")}. الفوز يمنح 50 كوين، والتعادل 25، والخسارة صفر.</p>${tournament.last?.advanced && tournament.stage ? '<p class="mut">تأهلت في المباراة السابقة.</p>' : ""}<button class="pri big" id="ucl-play" ${opponent ? "" : "disabled"}>⚽ ابدأ المباراة</button></div>`;
  }
  const next = $("ucl-new");
  if (next)
    next.onclick = () => {
      G.ucl = newUCL();
      save();
      renderUCL();
    };
  const playButton = $("ucl-play");
  if (playButton)
    playButton.onclick = () => {
      const opponent = G.ucl?.opponents?.[G.ucl.stage];
      if (opponent) play(opponent, -3, G.ucl.stage, "live");
    };
}
