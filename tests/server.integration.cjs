const assert = require("node:assert/strict");
const { spawn } = require("node:child_process");
const fs = require("node:fs");
const os = require("node:os");
const path = require("node:path");
const net = require("node:net");
const Database = require("better-sqlite3");

const projectRoot = path.resolve(__dirname, "..");
const tempRoot = fs.mkdtempSync(path.join(os.tmpdir(), "football-e3-test-"));
const dbPath = path.join(tempRoot, "test.sqlite3");
const testRewardCode = "football-e3-integration-test-only";
let serverProcess;
let baseUrl;

async function freePort() {
  return await new Promise((resolve, reject) => {
    const server = net.createServer();
    server.once("error", reject);
    server.listen(0, "127.0.0.1", () => {
      const { port } = server.address();
      server.close((error) => (error ? reject(error) : resolve(port)));
    });
  });
}

async function waitForServer() {
  const deadline = Date.now() + 8000;
  while (Date.now() < deadline) {
    if (serverProcess.exitCode !== null) throw new Error("Test server exited early.");
    try {
      const response = await fetch(`${baseUrl}/healthz`);
      if (response.ok) return;
    } catch {}
    await new Promise((resolve) => setTimeout(resolve, 100));
  }
  throw new Error("Test server did not become ready.");
}

async function startServer() {
  const port = await freePort();
  baseUrl = `http://127.0.0.1:${port}`;
  serverProcess = spawn(process.execPath, ["server/index.js"], {
    cwd: projectRoot,
    env: {
      ...process.env,
      NODE_ENV: "test",
      PORT: String(port),
      DB_PATH: dbPath,
      ADMIN_EMAIL: "admin@example.test",
      ADMIN_PASSWORD: "integration-test-owner-2026",
      PRIVATE_REWARD_CODE: testRewardCode,
    },
    stdio: "ignore",
  });
  await waitForServer();
}

async function stopServer() {
  if (!serverProcess || serverProcess.exitCode !== null) return;
  await new Promise((resolve) => {
    const timer = setTimeout(() => {
      serverProcess.kill("SIGKILL");
    }, 3000);
    serverProcess.once("exit", () => {
      clearTimeout(timer);
      resolve();
    });
    serverProcess.kill("SIGTERM");
  });
}

async function request(route, { method = "GET", cookie, body } = {}) {
  const response = await fetch(`${baseUrl}${route}`, {
    method,
    headers: {
      ...(method !== "GET" ? { Origin: baseUrl } : {}),
      ...(body ? { "Content-Type": "application/json" } : {}),
      ...(cookie ? { Cookie: cookie } : {}),
    },
    ...(body ? { body: JSON.stringify(body) } : {}),
  });
  const text = await response.text();
  return {
    status: response.status,
    body: text ? JSON.parse(text) : null,
    cookie: response.headers.get("set-cookie")?.split(";")[0] || cookie,
  };
}

async function register(email, state) {
  const response = await request("/api/auth/register", {
    method: "POST",
    body: {
      email,
      password: "player-test-password-123",
      name: "لاعب اختبار",
      team: "فريق الاختبار",
      state,
    },
  });
  assert.equal(response.status, 201, "registration succeeds");
  assert.ok(response.cookie, "registration creates a session cookie");
  assert.equal(response.body.user.coins, 500, "new accounts always start at 500");
  assert.equal(response.body.state.coins, 500, "new saved state starts at 500");
  assert.equal(response.body.state.economyVersion, 1);
  return response.cookie;
}

async function main() {
  try {
    await startServer();

    const cookie = await register("player-one@example.test", {
      coins: 987654321,
      owned: [1, 2],
      redeemedCodes: ["obsolete-client-code"],
    });
    const wrong = await request("/api/game/redeem", {
      method: "POST",
      cookie,
      body: { code: "not-the-test-code" },
    });
    assert.equal(wrong.status, 400, "wrong reward code is rejected");

    const redeemed = await request("/api/game/redeem", {
      method: "POST",
      cookie,
      body: { code: testRewardCode },
    });
    assert.equal(redeemed.status, 200, "the configured test reward code is accepted");
    assert.equal(redeemed.body.coins, 1000500, "reward adds exactly one million");
    assert.equal(redeemed.body.balanceVersion, 1, "redemption advances balance version");

    const duplicate = await request("/api/game/redeem", {
      method: "POST",
      cookie,
      body: { code: testRewardCode },
    });
    assert.equal(duplicate.status, 409, "the same account cannot redeem twice");

    const secondCookie = await register("player-two@example.test", { coins: 800000000 });
    const current = await request("/api/auth/me", { cookie });
    assert.equal(current.status, 200);
    assert.equal(current.body.user.coins, 1000500);
    assert.equal(current.body.state.coins, 1000500);
    assert.deepEqual(current.body.state.owned, [1, 2], "account gameplay progress remains saved");
    assert.equal("redeemedCodes" in current.body.state, false, "client reward history is not trusted");
    assert.equal(secondCookie.startsWith("football_session="), true);

    await stopServer();
    const db = new Database(dbPath);
    db.prepare(
      "UPDATE users SET coins = 9000000, state_json = ? WHERE email = ?",
    ).run(
      JSON.stringify({ coins: 9000000, economyVersion: 0, owned: [1, 2], redeemedCodes: ["legacy"] }),
      "player-one@example.test",
    );
    db.prepare("DELETE FROM app_migrations WHERE migration_id = ?").run(
      "reset-player-coins-to-500-v1",
    );
    db.close();

    await startServer();
    const migratedDb = new Database(dbPath, { readonly: true });
    const migrated = migratedDb
      .prepare("SELECT coins, balance_version, state_json FROM users WHERE email = ?")
      .get("player-one@example.test");
    migratedDb.close();
    const migratedState = JSON.parse(migrated.state_json);
    assert.equal(migrated.coins, 500, "one-time migration resets existing player coins");
    assert.equal(migratedState.coins, 500);
    assert.equal(migratedState.economyVersion, 1);
    assert.deepEqual(migratedState.owned, [1, 2], "migration preserves unrelated progress");
    assert.equal("redeemedCodes" in migratedState, false);
    assert.ok(migrated.balance_version >= 2, "reset invalidates stale balance versions");

    console.log("Server integration tests passed.");
  } finally {
    await stopServer();
    fs.rmSync(tempRoot, { recursive: true, force: true });
  }
}

main().catch((error) => {
  console.error(error);
  process.exitCode = 1;
});
