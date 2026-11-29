const $ = (id) => document.getElementById(id);
const api = async (path, options = {}) => {
  const response = await fetch(path, {
    credentials: "same-origin",
    headers: { "Content-Type": "application/json", ...(options.headers || {}) },
    ...options,
    body: options.body ? JSON.stringify(options.body) : undefined,
  });
  const data = await response.json().catch(() => ({}));
  if (!response.ok) {
    const error = new Error(data.error || "تعذر الاتصال بالخادم.");
    error.status = response.status;
    throw error;
  }
  return data;
};
const message = (node, text, isError = false) => {
  node.textContent = text;
  node.classList.toggle("error", isError);
};
let searchTimer;
let currentAdmin;

function makeUserCard(user) {
  const card = document.createElement("article");
  card.className = "user-card";
  const details = document.createElement("div");
  const head = document.createElement("div");
  head.className = "user-head";
  const name = document.createElement("span");
  name.className = "user-name";
  name.textContent = user.display_name;
  const email = document.createElement("span");
  email.className = "user-email";
  email.textContent = user.email;
  const badge = document.createElement("span");
  badge.className = `badge${user.disabled ? " off" : ""}`;
  badge.textContent = user.disabled ? "موقوف" : "نشط";
  head.append(name, badge);
  const meta = document.createElement("div");
  meta.className = "user-meta";
  meta.textContent = `الفريق: ${user.team_name || "—"} · رقم الحساب: ${user.id}`;
  const created = document.createElement("div");
  created.className = "user-meta";
  created.textContent = `تاريخ الإنشاء: ${new Date(user.created_at + "Z").toLocaleString("ar-EG")}`;
  details.append(head, email, meta, created);

  const balance = document.createElement("div");
  balance.className = "user-balance";
  balance.textContent = `${Number(user.coins).toLocaleString("ar-EG")} 🪙`;

  const actions = document.createElement("div");
  actions.className = "user-actions";
  const amount = document.createElement("input");
  amount.className = "amount";
  amount.type = "number";
  amount.step = "1";
  amount.min = "-100000";
  amount.max = "100000";
  amount.placeholder = "± مبلغ العملات";
  amount.setAttribute("aria-label", `تعديل رصيد ${user.display_name}`);
  const reason = document.createElement("input");
  reason.maxLength = 160;
  reason.placeholder = "سبب التعديل (مطلوب)";
  reason.setAttribute("aria-label", "سبب تعديل الرصيد أو الحالة");
  const adjust = document.createElement("button");
  adjust.className = "primary";
  adjust.textContent = "تعديل الرصيد";
  adjust.onclick = async () => {
    const delta = Number(amount.value);
    if (!Number.isSafeInteger(delta) || !delta || !reason.value.trim()) {
      message($("usersMessage"), "أدخل مبلغًا صحيحًا وسببًا واضحًا.", true);
      return;
    }
    adjust.disabled = true;
    try {
      await api(`/api/admin/users/${user.id}/coins`, {
        method: "POST",
        body: { delta, reason: reason.value.trim() },
      });
      message(
        $("usersMessage"),
        "تم تعديل الرصيد وتسجيل السبب في سجل الإدارة.",
      );
      await refresh();
    } catch (error) {
      message($("usersMessage"), error.message, true);
    } finally {
      adjust.disabled = false;
    }
  };
  const toggle = document.createElement("button");
  toggle.className = user.disabled ? "quiet" : "danger";
  toggle.textContent = user.disabled ? "إعادة تفعيل" : "إيقاف الحساب";
  toggle.onclick = async () => {
    const disabled = !user.disabled;
    if (
      disabled &&
      !window.confirm(`إيقاف حساب ${user.display_name} وإلغاء جلساته؟`)
    )
      return;
    if (!reason.value.trim()) {
      message($("usersMessage"), "اكتب سببًا قبل تغيير حالة الحساب.", true);
      return;
    }
    toggle.disabled = true;
    try {
      await api(`/api/admin/users/${user.id}/status`, {
        method: "POST",
        body: { disabled, reason: reason.value.trim() },
      });
      message(
        $("usersMessage"),
        disabled ? "تم إيقاف الحساب وإلغاء جلساته." : "تمت إعادة تفعيل الحساب.",
      );
      await refresh();
    } catch (error) {
      message($("usersMessage"), error.message, true);
    } finally {
      toggle.disabled = false;
    }
  };
  actions.append(amount, reason, adjust, toggle);
  card.append(details, balance, actions);
  return card;
}

function renderAudit(entries) {
  const root = $("audit");
  root.replaceChildren();
  if (!entries.length) {
    const empty = document.createElement("div");
    empty.className = "empty";
    empty.textContent = "لا توجد تعديلات إدارية حتى الآن.";
    root.append(empty);
    return;
  }
  for (const entry of entries) {
    const row = document.createElement("div");
    row.className = "audit-row";
    const action = document.createElement("strong");
    action.textContent =
      entry.action === "coins"
        ? `تعديل رصيد ${entry.delta > 0 ? "+" : ""}${entry.delta}`
        : entry.action === "disable"
          ? "إيقاف حساب"
          : "إعادة تفعيل حساب";
    const target = document.createElement("span");
    target.textContent = entry.target_email;
    const detail = document.createElement("span");
    detail.className = "muted";
    detail.textContent = `${entry.reason} · بواسطة ${entry.actor_email} · ${new Date(entry.created_at + "Z").toLocaleString("ar-EG")}`;
    row.append(action, target, detail);
    root.append(row);
  }
}

async function refresh() {
  const root = $("users");
  const button = $("refreshButton");
  button.disabled = true;
  try {
    const data = await api(
      `/api/admin/users?q=${encodeURIComponent($("search").value.trim())}`,
    );
    root.replaceChildren();
    $("userCount").textContent =
      `${data.users.length} حساب${data.users.length === 200 ? " (حد العرض)" : ""}`;
    if (!data.users.length) {
      const empty = document.createElement("div");
      empty.className = "empty";
      empty.textContent = "لا توجد حسابات مطابقة.";
      root.append(empty);
    } else {
      for (const user of data.users) root.append(makeUserCard(user));
    }
    renderAudit(data.audit);
  } catch (error) {
    if (error.status === 401 || error.status === 403) {
      $("dashboard").hidden = true;
      $("loginPanel").hidden = false;
    }
    message($("usersMessage"), error.message, true);
  } finally {
    button.disabled = false;
  }
}

async function openDashboard(user) {
  if (user.role !== "admin") {
    message($("loginMessage"), "الحساب الذي دخلت به ليس حساب مشرف.", true);
    return;
  }
  currentAdmin = user;
  $("adminIdentity").textContent = `${user.name} · ${user.email}`;
  $("loginPanel").hidden = true;
  $("dashboard").hidden = false;
  await refresh();
}

$("loginForm").addEventListener("submit", async (event) => {
  event.preventDefault();
  const button = event.currentTarget.querySelector("button[type=submit]");
  button.disabled = true;
  message($("loginMessage"), "جارٍ التحقق من بيانات الدخول…");
  try {
    const result = await api("/api/auth/login", {
      method: "POST",
      body: { email: $("email").value.trim(), password: $("password").value },
    });
    $("password").value = "";
    await openDashboard(result.user);
  } catch (error) {
    message($("loginMessage"), error.message, true);
  } finally {
    button.disabled = false;
  }
});

$("logoutButton").onclick = async () => {
  $("logoutButton").disabled = true;
  try {
    await api("/api/auth/logout", { method: "POST", body: {} });
  } catch (error) {
    message($("usersMessage"), error.message, true);
  }
  currentAdmin = null;
  $("dashboard").hidden = true;
  $("loginPanel").hidden = false;
  $("password").value = "";
  $("logoutButton").disabled = false;
};
$("refreshButton").onclick = refresh;
$("search").oninput = () => {
  clearTimeout(searchTimer);
  searchTimer = setTimeout(refresh, 250);
};

api("/api/auth/me")
  .then(({ user }) => openDashboard(user))
  .catch(() => {
    $("loginPanel").hidden = false;
    $("dashboard").hidden = true;
  });
