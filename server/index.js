require("dotenv").config();

const express = require("express");
const helmet = require("helmet");
const rateLimit = require("express-rate-limit").rateLimit;
const { createHash, randomBytes, timingSafeEqual } = require("node:crypto");
const path = require("node:path");
const { db, hashPassword, verifyPassword, ensureFirstAdmin } = require("./db");

ensureFirstAdmin();

const app = express();
const root = path.resolve(__dirname, "..");
const port = Number(process.env.PORT) || 3000;
const SESSION_COOKIE = "football_session";
const SESSION_MS = 7 * 24 * 60 * 60 * 1000;
const isProduction = process.env.NODE_ENV === "production";

app.disable("x-powered-by");
if (process.env.TRUST_PROXY === "1") app.set("trust proxy", 1);
app.use(
  helmet({
    contentSecurityPolicy: {
      directives: {
        defaultSrc: ["'self'"],
        scriptSrc: ["'self'"],
        styleSrc: ["'self'", "'unsafe-inline'"],
        imgSrc: ["'self'", "data:"],
        connectSrc: ["'self'"],
        objectSrc: ["'none'"],
        baseUri: ["'self'"],
        formAction: ["'self'"],
        frameAncestors: ["'none'"],
      },
    },
    crossOriginEmbedderPolicy: false,
  }),
);
app.use(express.json({ limit: "256kb", strict: true }));
app.use((req, res, next) => {
  if (["POST", "PUT", "PATCH", "DELETE"].includes(req.method)) {
    const origin = req.get("origin");
    if (!origin || origin !== `${req.protocol}://${req.get("host")}`) {
      return res
        .status(403)
        .json({ error: "الطلب مرفوض بسبب مصدر غير موثوق." });
    }
  }
  next();
});

const authLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  limit: 20,
  standardHeaders: "draft-8",
  legacyHeaders: false,
  message: { error: "محاولات كثيرة. انتظر قليلًا ثم أعد المحاولة." },
});
const registerLimiter = rateLimit({
  windowMs: 60 * 60 * 1000,
  limit: 8,
  standardHeaders: "draft-8",
  legacyHeaders: false,
  message: { error: "وصلت إلى حد إنشاء الحسابات. حاول لاحقًا." },
});
const rewardLimiter = rateLimit({
  windowMs: 60 * 60 * 1000,
  limit: 5,
  standardHeaders: "draft-8",
  legacyHeaders: false,
  message: { error: "محاولات كثيرة لاسترداد المكافأة. حاول لاحقًا." },
});

const cookieOptions = () => ({
  httpOnly: true,
  secure: isProduction,
  sameSite: "lax",
  path: "/",
  maxAge: SESSION_MS,
});
const hashToken = (token) => createHash("sha256").update(token).digest("hex");
const parseCookies = (header = "") =>
  Object.fromEntries(
    header.split(";").map((part) => {
      const index = part.indexOf("=");
      if (index < 0) return ["", ""];
      let value = part.slice(index + 1).trim();
      try {
        value = decodeURIComponent(value);
      } catch {
        return ["", ""];
      }
      return [part.slice(0, index).trim(), value];
    }),
  );
const publicUser = (row) => ({
  id: row.id,
  email: row.email,
  name: row.display_name,
  team: row.team_name,
  role: row.role,
  coins: row.coins,
  balanceVersion: row.balance_version,
});
const validText = (value, max) =>
  typeof value === "string" &&
  value.trim().length > 0 &&
  value.trim().length <= max;

function cleanState(input) {
  if (!input || typeof input !== "object" || Array.isArray(input)) return {};
  const clone = JSON.parse(JSON.stringify(input));
  delete clone.user;
  delete clone.redeemedCodes;
  clone.economyVersion = 1;
  if (
    !Number.isSafeInteger(clone.coins) ||
    clone.coins < 0 ||
    clone.coins > 1_000_000_000
  ) {
    clone.coins = 500;
  }
  if (Array.isArray(clone.owned)) {
    clone.owned = [
      ...new Set(
        clone.owned.filter((x) => Number.isInteger(x) && x >= 0 && x < 5000),
      ),
    ].slice(0, 5000);
  }
  if (Array.isArray(clone.squad)) clone.squad = clone.squad.slice(0, 11);
  if (Array.isArray(clone.saves)) clone.saves = clone.saves.slice(0, 4);
  return clone;
}
const readState = (row) => {
  let state = {};
  try {
    state = cleanState(JSON.parse(row.state_json));
  } catch {}
  state.coins = row.coins;
  return state;
};

function createSession(userId, res) {
  const token = randomBytes(32).toString("base64url");
  db.prepare(
    "INSERT INTO sessions(token_hash, user_id, expires_at) VALUES (?, ?, ?)",
  ).run(hashToken(token), userId, Date.now() + SESSION_MS);
  res.cookie(SESSION_COOKIE, token, cookieOptions());
}
function clearSessionCookie(res) {
  res.clearCookie(SESSION_COOKIE, { ...cookieOptions(), maxAge: undefined });
}
function requireAuth(req, res, next) {
  const token = parseCookies(req.headers.cookie)[SESSION_COOKIE];
  if (!token) return res.status(401).json({ error: "سجّل الدخول أولًا." });
  const row = db
    .prepare(
      `
    SELECT u.*, s.expires_at
    FROM sessions s JOIN users u ON u.id = s.user_id
    WHERE s.token_hash = ? AND s.expires_at > ?
  `,
    )
    .get(hashToken(token), Date.now());
  if (!row) {
    db.prepare("DELETE FROM sessions WHERE token_hash = ?").run(
      hashToken(token),
    );
    clearSessionCookie(res);
    return res
      .status(401)
      .json({ error: "انتهت الجلسة؛ سجّل الدخول مرة أخرى." });
  }
  if (row.disabled) {
    db.prepare("DELETE FROM sessions WHERE token_hash = ?").run(
      hashToken(token),
    );
    clearSessionCookie(res);
    return res
      .status(403)
      .json({ error: "تم إيقاف هذا الحساب. تواصل مع الإدارة." });
  }
  req.auth = row;
  req.sessionTokenHash = hashToken(token);
  next();
}
function requireAdmin(req, res, next) {
  if (!req.auth || req.auth.role !== "admin") {
    return res.status(403).json({ error: "هذه الصفحة متاحة للمشرف فقط." });
  }
  next();
}
const createAuth = (row, res) => {
  createSession(row.id, res);
  return { user: publicUser(row), state: readState(row) };
};

app.get("/healthz", (req, res) => res.status(200).json({ ok: true }));

app.post("/api/auth/register", registerLimiter, (req, res) => {
  const email = String(req.body?.email || "")
    .trim()
    .toLowerCase();
  const password = String(req.body?.password || "");
  const name = String(req.body?.name || "").trim();
  const team = String(req.body?.team || "").trim();
  if (!/^\S+@\S+\.\S+$/.test(email) || email.length > 254) {
    return res.status(400).json({ error: "اكتب بريدًا إلكترونيًا صحيحًا." });
  }
  if (password.length < 10 || password.length > 128) {
    return res
      .status(400)
      .json({ error: "كلمة المرور يجب أن تكون من 10 إلى 128 حرفًا." });
  }
  if (!validText(name, 24) || !validText(team, 24)) {
    return res
      .status(400)
      .json({ error: "اكتب اسمًا واسم فريق من 1 إلى 24 حرفًا." });
  }
  const credentials = hashPassword(password);
  const state = cleanState(req.body?.state);
  state.coins = 500;
  state.economyVersion = 1;
  try {
    const result = db
      .prepare(
        `
      INSERT INTO users(email, display_name, team_name, password_salt, password_hash, coins, state_json)
      VALUES (?, ?, ?, ?, ?, ?, ?)
    `,
      )
      .run(
        email,
        name,
        team,
        credentials.salt,
        credentials.hash,
        500,
        JSON.stringify(state),
      );
    const row = db
      .prepare("SELECT * FROM users WHERE id = ?")
      .get(result.lastInsertRowid);
    return res.status(201).json(createAuth(row, res));
  } catch (error) {
    if (String(error.code).includes("CONSTRAINT")) {
      return res.status(409).json({ error: "هذا البريد مسجل بالفعل." });
    }
    console.error("Registration failed:", error.message);
    return res.status(500).json({ error: "تعذر إنشاء الحساب الآن." });
  }
});

app.post("/api/auth/login", authLimiter, (req, res) => {
  const email = String(req.body?.email || "")
    .trim()
    .toLowerCase();
  const password = String(req.body?.password || "");
  if (email.length > 254 || password.length > 128) {
    return res.status(400).json({ error: "بيانات الدخول غير صحيحة." });
  }
  const row = db.prepare("SELECT * FROM users WHERE email = ?").get(email);
  const valid =
    row && verifyPassword(password, row.password_salt, row.password_hash);
  if (!valid || row.disabled) {
    return res.status(401).json({ error: "البريد أو كلمة المرور غير صحيحة." });
  }
  const oldToken = parseCookies(req.headers.cookie)[SESSION_COOKIE];
  if (oldToken)
    db.prepare("DELETE FROM sessions WHERE token_hash = ?").run(
      hashToken(oldToken),
    );
  return res.json(createAuth(row, res));
});

app.post("/api/auth/logout", requireAuth, (req, res) => {
  db.prepare("DELETE FROM sessions WHERE token_hash = ?").run(
    req.sessionTokenHash,
  );
  clearSessionCookie(res);
  res.json({ ok: true });
});
app.get("/api/auth/me", requireAuth, (req, res) => {
  res.json({ user: publicUser(req.auth), state: readState(req.auth) });
});
app.post("/api/game/redeem", rewardLimiter, requireAuth, (req, res) => {
  const configuredCode = String(process.env.PRIVATE_REWARD_CODE || "");
  if (!configuredCode) {
    return res.status(503).json({ error: "خدمة الكود غير مفعّلة على الخادم." });
  }
  const submittedCode = String(req.body?.code || "").trim();
  const expectedHash = createHash("sha256").update(configuredCode).digest();
  const submittedHash = createHash("sha256").update(submittedCode).digest();
  if (!submittedCode || !timingSafeEqual(expectedHash, submittedHash)) {
    return res.status(400).json({ error: "الكود غير صحيح؛ راجع كتابته وحاول تاني." });
  }
  const rewardId = "private-reward-1000000-v1";
  const existing = db
    .prepare("SELECT 1 FROM reward_redemptions WHERE user_id = ? AND reward_id = ?")
    .get(req.auth.id, rewardId);
  if (existing) {
    return res.status(409).json({ error: "تم استرداد هذا الكود لهذا الحساب من قبل." });
  }
  const grant = db.transaction(() => {
    const current = db
      .prepare("SELECT coins, balance_version, state_json FROM users WHERE id = ? AND role = 'player'")
      .get(req.auth.id);
    if (!current) throw Object.assign(new Error("الحساب غير متاح."), { status: 404 });
    const coins = current.coins + 1_000_000;
    if (coins > 1_000_000_000) {
      throw Object.assign(new Error("الرصيد الناتج يتجاوز الحد الأعلى المسموح."), { status: 409 });
    }
    let state = {};
    try {
      const parsed = JSON.parse(current.state_json);
      if (parsed && typeof parsed === "object" && !Array.isArray(parsed)) state = parsed;
    } catch {}
    state.coins = coins;
    state.economyVersion = 1;
    db.prepare(
      "UPDATE users SET coins = ?, balance_version = balance_version + 1, state_json = ?, updated_at = CURRENT_TIMESTAMP WHERE id = ?",
    ).run(coins, JSON.stringify(state), req.auth.id);
    db.prepare(
      "INSERT INTO reward_redemptions(user_id, reward_id, coins_added) VALUES (?, ?, 1000000)",
    ).run(req.auth.id, rewardId);
    return { coins, balanceVersion: current.balance_version + 1 };
  });
  try {
    res.json({ ok: true, ...grant() });
  } catch (error) {
    const status = error.status || (String(error.code || "").includes("CONSTRAINT") ? 409 : 500);
    res.status(status).json({
      error: status === 409
        ? "تم استرداد هذا الكود لهذا الحساب من قبل أو تجاوز الرصيد الحد المسموح."
        : "تعذر إضافة المكافأة الآن.",
    });
  }
});
app.put("/api/game/state", requireAuth, (req, res) => {
  const state = cleanState(req.body?.state);
  const clientVersion = Number(req.body?.balanceVersion);
  const externalBalanceChange = clientVersion !== req.auth.balance_version;
  const coins = externalBalanceChange ? req.auth.coins : state.coins;
  state.coins = coins;
  db.prepare(
    `
    UPDATE users SET state_json = ?, coins = ?, updated_at = CURRENT_TIMESTAMP WHERE id = ?
  `,
  ).run(JSON.stringify(state), coins, req.auth.id);
  res.json({
    ok: true,
    coins,
    balanceVersion: req.auth.balance_version,
    savedAt: new Date().toISOString(),
  });
});

app.get("/api/admin/users", requireAuth, requireAdmin, (req, res) => {
  const search = String(req.query.q || "")
    .trim()
    .slice(0, 100);
  const query = `%${search.replace(/[\\%_]/g, "\\$&")}%`;
  const users = db
    .prepare(
      `
    SELECT id, email, display_name, team_name, role, disabled, coins, created_at, updated_at
    FROM users WHERE role = 'player' AND (email LIKE ? ESCAPE '\\' OR display_name LIKE ? ESCAPE '\\' OR team_name LIKE ? ESCAPE '\\')
    ORDER BY id DESC LIMIT 200
  `,
    )
    .all(query, query, query);
  const audit = db
    .prepare(
      `
    SELECT a.id, a.action, a.delta, a.reason, a.created_at,
      actor.email AS actor_email, target.email AS target_email
    FROM admin_audit a JOIN users actor ON actor.id = a.actor_id
    JOIN users target ON target.id = a.target_id
    ORDER BY a.id DESC LIMIT 30
  `,
    )
    .all();
  res.json({ users, audit });
});

app.post(
  "/api/admin/users/:id/coins",
  requireAuth,
  requireAdmin,
  (req, res) => {
    const targetId = Number(req.params.id);
    const delta = Number(req.body?.delta);
    const reason = String(req.body?.reason || "").trim();
    if (
      !Number.isSafeInteger(targetId) ||
      targetId < 1 ||
      !Number.isSafeInteger(delta) ||
      delta === 0 ||
      Math.abs(delta) > 100_000
    ) {
      return res.status(400).json({
        error: "معرّف أو قيمة تعديل الرصيد غير صالحة (الحد ±100,000).",
      });
    }
    if (!validText(reason, 160)) {
      return res
        .status(400)
        .json({ error: "اكتب سببًا واضحًا من 1 إلى 160 حرفًا." });
    }
    const target = db
      .prepare("SELECT * FROM users WHERE id = ? AND role = 'player'")
      .get(targetId);
    if (!target)
      return res.status(404).json({ error: "حساب اللاعب غير موجود." });
    const balance = target.coins + delta;
    if (balance < 0 || balance > 1_000_000_000) {
      return res
        .status(400)
        .json({ error: "الرصيد الناتج خارج الحدود المسموحة." });
    }
    const state = readState(target);
    state.coins = balance;
    const transaction = db.transaction(() => {
      db.prepare(
        "UPDATE users SET coins = ?, balance_version = balance_version + 1, state_json = ?, updated_at = CURRENT_TIMESTAMP WHERE id = ?",
      ).run(balance, JSON.stringify(state), targetId);
      db.prepare(
        `INSERT INTO admin_audit(actor_id, target_id, action, delta, reason) VALUES (?, ?, 'coins', ?, ?)`,
      ).run(req.auth.id, targetId, delta, reason);
    });
    transaction();
    res.json({ ok: true, coins: balance });
  },
);

app.post(
  "/api/admin/users/:id/status",
  requireAuth,
  requireAdmin,
  (req, res) => {
    const targetId = Number(req.params.id);
    const disabled = req.body?.disabled;
    const reason = String(req.body?.reason || "").trim();
    if (
      !Number.isSafeInteger(targetId) ||
      targetId < 1 ||
      typeof disabled !== "boolean"
    ) {
      return res.status(400).json({ error: "بيانات حالة الحساب غير صالحة." });
    }
    if (!validText(reason, 160)) {
      return res
        .status(400)
        .json({ error: "اكتب سببًا واضحًا من 1 إلى 160 حرفًا." });
    }
    if (targetId === req.auth.id) {
      return res
        .status(400)
        .json({ error: "لا يمكنك إيقاف حسابك الإداري الحالي." });
    }
    const target = db
      .prepare("SELECT id, role FROM users WHERE id = ?")
      .get(targetId);
    if (!target || target.role !== "player")
      return res.status(404).json({ error: "حساب اللاعب غير موجود." });
    const transaction = db.transaction(() => {
      db.prepare(
        "UPDATE users SET disabled = ?, updated_at = CURRENT_TIMESTAMP WHERE id = ?",
      ).run(disabled ? 1 : 0, targetId);
      db.prepare(
        `INSERT INTO admin_audit(actor_id, target_id, action, reason) VALUES (?, ?, ?, ?)`,
      ).run(req.auth.id, targetId, disabled ? "disable" : "enable", reason);
      if (disabled)
        db.prepare("DELETE FROM sessions WHERE user_id = ?").run(targetId);
    });
    transaction();
    res.json({ ok: true, disabled });
  },
);

app.use((req, res, next) => {
  if (
    /^\/(?:server|data|node_modules|package(?:-lock)?\.json)(?:\/|$)/.test(
      req.path,
    ) ||
    req.path.startsWith("/.env")
  ) {
    return res.sendStatus(404);
  }
  next();
});
app.use(
  express.static(root, {
    dotfiles: "deny",
    index: "index.html",
    fallthrough: true,
  }),
);
app.use((req, res) => res.status(404).send("غير موجود"));
app.use((error, req, res, next) => {
  if (res.headersSent) return next(error);
  console.error("Request failed:", error.message);
  res.status(error.status === 413 ? 413 : 400).json({
    error:
      error.status === 413
        ? "الطلب أكبر من الحد المسموح."
        : "تعذر معالجة الطلب.",
  });
});

const cleanupTimer = setInterval(
  () => {
    db.prepare("DELETE FROM sessions WHERE expires_at <= ?").run(Date.now());
  },
  60 * 60 * 1000,
);
cleanupTimer.unref();
const server = app.listen(port, "0.0.0.0", () =>
  console.log(`Football-E3 server listening on port ${port}`),
);
function shutdown() {
  server.close(() => {
    db.close();
    process.exit(0);
  });
}
process.on("SIGINT", shutdown);
process.on("SIGTERM", shutdown);
