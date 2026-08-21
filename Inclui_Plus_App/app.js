const STORAGE_USERS = "incluiplus_users";
const STORAGE_SESSION = "incluiplus_session";
const STORAGE_THEME = "incluiplus_theme";
const STORAGE_NOTIFICATIONS = "incluiplus_notifications";

const disabilityData = {
  visual: {
    label: "Visual", icon: "👁️",
    resources: [
      ["🟨","Piso tátil","Orientação para deslocamento em calçadas e áreas públicas.","Orientação"],
      ["🔊","Semáforo sonoro","Sinalização sonora para auxiliar na travessia.","Travessia"],
      ["🧭","Rota guiada","Prioriza caminhos com sinalização e obstáculos reduzidos.","Rotas"]
    ]
  },
  auditiva: {
    label: "Auditiva", icon: "👂",
    resources: [
      ["📱","Alertas visuais","Notificações visuais para eventos importantes no trajeto.","Alertas"],
      ["🚦","Semáforo visual","Informações de travessia apresentadas de forma visual.","Travessia"],
      ["🗺️","Informações escritas","Orientações detalhadas sem depender de áudio.","Orientação"]
    ]
  },
  "fisico-motora": {
    label: "Físico-motora", icon: "♿",
    resources: [
      ["♿","Rotas sem barreiras","Caminhos priorizando rampas e acessos sem degraus.","Mobilidade"],
      ["🛗","Acessos adaptados","Locais com rampas, elevadores ou entradas acessíveis.","Acessibilidade"],
      ["🚧","Alerta de obstáculos","Avisos sobre obras e bloqueios que dificultam o trajeto.","Segurança"]
    ]
  },
  intelectual: {
    label: "Intelectual", icon: "🧠",
    resources: [
      ["🧩","Interface simplificada","Informações organizadas de forma objetiva e fácil de entender.","Facilidade"],
      ["📍","Orientação passo a passo","Instruções curtas para auxiliar durante o trajeto.","Orientação"],
      ["🔔","Alertas importantes","Avisos destacados sobre mudanças no caminho.","Alertas"]
    ]
  },
  multipla: {
    label: "Múltipla", icon: "🧩",
    resources: [
      ["♿","Rota acessível completa","Combina recursos de mobilidade e acessibilidade.","Mobilidade"],
      ["🔊","Sinalização sonora e visual","Recursos combinados para facilitar a orientação.","Orientação"],
      ["🚧","Condições do trajeto","Alertas sobre obras, obstáculos e alterações.","Segurança"]
    ]
  }
};

const routes = [
  ["🛣️","Praça Central → Terminal","1,2 km • calçada acessível • 2 rampas","Acessível"],
  ["🏫","Escola → Praça","850 m • piso tátil • travessia sinalizada","Acessível"],
  ["🏥","Terminal → Unidade de Saúde","1,5 km • rota sem degraus","Acessível"]
];

const $ = (id) => document.getElementById(id);
const getUsers = () => JSON.parse(localStorage.getItem(STORAGE_USERS) || "[]");
const saveUsers = (users) => localStorage.setItem(STORAGE_USERS, JSON.stringify(users));
const getSession = () => localStorage.getItem(STORAGE_SESSION);
const setSession = (email) => localStorage.setItem(STORAGE_SESSION, email);
const clearSession = () => localStorage.removeItem(STORAGE_SESSION);

function getCurrentUser() {
  return getUsers().find(u => u.email === getSession());
}

function hashPassword(text) {
  // Protótipo local: não substitui hash de senha em produção.
  return btoa(unescape(encodeURIComponent(text)));
}

function showMessage(id, text, ok = false) {
  const el = $(id);
  el.textContent = text;
  el.style.color = ok ? "var(--success)" : "#d64545";
}

function setAuthTab(tab) {
  document.querySelectorAll(".tab").forEach(b => b.classList.toggle("active", b.dataset.authTab === tab));
  $("loginForm").classList.toggle("hidden", tab !== "login");
  $("registerForm").classList.toggle("hidden", tab !== "register");
}

document.querySelectorAll("[data-auth-tab]").forEach(btn => {
  btn.addEventListener("click", () => setAuthTab(btn.dataset.authTab));
});

$("registerForm").addEventListener("submit", (e) => {
  e.preventDefault();
  const name = $("registerName").value.trim();
  const email = $("registerEmail").value.trim().toLowerCase();
  const password = $("registerPassword").value;
  const disability = $("registerDisability").value;

  const users = getUsers();
  if (users.some(u => u.email === email)) {
    showMessage("registerMessage", "Este e-mail já está cadastrado.");
    return;
  }

  users.push({ name, email, password: hashPassword(password), disability, createdAt: new Date().toISOString() });
  saveUsers(users);
  setSession(email);
  showToast("Conta criada com sucesso!");
  openApp();
});

$("loginForm").addEventListener("submit", (e) => {
  e.preventDefault();
  const email = $("loginEmail").value.trim().toLowerCase();
  const password = hashPassword($("loginPassword").value);
  const user = getUsers().find(u => u.email === email && u.password === password);

  if (!user) {
    showMessage("loginMessage", "E-mail ou senha incorretos.");
    return;
  }

  setSession(email);
  showToast("Login realizado!");
  openApp();
});

$("logoutBtn").addEventListener("click", () => {
  clearSession();
  $("mainView").classList.add("hidden");
  $("authView").classList.remove("hidden");
  $("loginForm").reset();
  setAuthTab("login");
});

$("themeBtn").addEventListener("click", () => {
  const dark = document.body.classList.toggle("dark");
  localStorage.setItem(STORAGE_THEME, dark ? "dark" : "light");
  $("themeBtn").textContent = dark ? "☀️" : "🌙";
});

function applyTheme() {
  const dark = localStorage.getItem(STORAGE_THEME) === "dark";
  document.body.classList.toggle("dark", dark);
  $("themeBtn").textContent = dark ? "☀️" : "🌙";
}

function renderResources(user) {
  const data = disabilityData[user.disability] || disabilityData.multipla;
  $("resourcesGrid").innerHTML = data.resources.map(([icon,title,desc,tag]) => `
    <article class="resource-card">
      <div class="resource-icon">${icon}</div>
      <h4>${title}</h4>
      <p>${desc}</p>
      <span class="tag">${tag}</span>
    </article>
  `).join("");
}

function renderRoutes() {
  $("routesList").innerHTML = routes.map(([icon,title,desc,status]) => `
    <article class="route-card">
      <div class="route-info">
        <div class="route-icon">${icon}</div>
        <div><strong>${title}</strong><p>${desc}</p></div>
      </div>
      <span class="status">● ${status}</span>
    </article>
  `).join("");
}

function getNotifications() {
  const stored = localStorage.getItem(STORAGE_NOTIFICATIONS);
  if (stored) return JSON.parse(stored);
  return [
    { text: "Semáforo da Avenida Central com tempo estendido.", time: "Agora" },
    { text: "Rota Praça Central → Terminal está acessível.", time: "Hoje" },
    { text: "Nenhuma interdição registrada nas rotas favoritas.", time: "Hoje" }
  ];
}

function renderNotifications() {
  const items = getNotifications();
  $("notificationCount").textContent = items.length;
  $("notificationList").innerHTML = items.map(n => `
    <div class="notification-item">🔔 ${n.text}<small>${n.time}</small></div>
  `).join("");
}

$("notifyBtn").addEventListener("click", () => {
  $("notificationPanel").classList.toggle("hidden");
});

$("closeNotifications").addEventListener("click", () => {
  $("notificationPanel").classList.add("hidden");
});

$("refreshBtn").addEventListener("click", async () => {
  $("refreshBtn").disabled = true;
  $("refreshBtn").textContent = "Atualizando...";
  await new Promise(resolve => setTimeout(resolve, 650));
  renderNotifications();
  renderRoutes();
  $("refreshBtn").disabled = false;
  $("refreshBtn").textContent = "Atualizar";
  showToast("Condições de acessibilidade atualizadas!");
});

$("profileNav").addEventListener("click", () => {
  const user = getCurrentUser();
  if (!user) return;
  showToast(`${user.name} • ${disabilityData[user.disability]?.label || "Múltipla"}`);
});

// Lazy loading real: o componente de perfil é carregado somente quando solicitado.
$("profileNav").addEventListener("click", async () => {
  const module = await import("./components/profile.js");
  module.showProfile(getCurrentUser(), showToast);
}, { once: true });

function showToast(text) {
  const toast = $("toast");
  toast.textContent = text;
  toast.classList.add("show");
  clearTimeout(window.__toastTimer);
  window.__toastTimer = setTimeout(() => toast.classList.remove("show"), 2800);
}

function openApp() {
  const user = getCurrentUser();
  if (!user) return;
  $("authView").classList.add("hidden");
  $("mainView").classList.remove("hidden");
  $("userName").textContent = user.name.split(" ")[0];
  const d = disabilityData[user.disability] || disabilityData.multipla;
  $("profilePill").textContent = `${d.icon} ${d.label}`;
  renderResources(user);
  renderRoutes();
  renderNotifications();
  applyTheme();
}

if (getSession() && getCurrentUser()) {
  openApp();
} else {
  applyTheme();
}
