/* ============================================================
   CONFIGURACIÓN DE ACCESO FARO LIGHT
   Edita esta lista para cambiar/agregar usuarios.
   IMPORTANTE: al ser autenticación solo del lado del navegador,
   no protege secretos ni documentos frente a alguien técnico.
   No usar para información confidencial o acceso de alta seguridad.
   ============================================================ */
const FARO_USERS = [
  { username: "admin", password: "FaroLight2026!" }
  // Para agregar otro usuario, copia una línea y cambia sus datos:
  // { username: "operador", password: "OtraClave2026!" }
];

const AUTH_SESSION_KEY = "faroLightSession";
const loginScreen = document.getElementById("loginScreen");
const appShell = document.getElementById("appShell");
const loginForm = document.getElementById("loginForm");
const loginError = document.getElementById("loginError");

function showAuthenticatedApp() {
  loginScreen.hidden = true;
  appShell.hidden = false;
  if (typeof showApp === "function") showApp();
}
function showLogin() {
  appShell.hidden = true;
  loginScreen.hidden = false;
  document.getElementById("loginPassword").value = "";
}

if (sessionStorage.getItem(AUTH_SESSION_KEY) === "ok") {
  showAuthenticatedApp();
} else {
  showLogin();
}

loginForm.addEventListener("submit", (event) => {
  event.preventDefault();
  const username = document.getElementById("loginUsername").value.trim();
  const password = document.getElementById("loginPassword").value;
  const valid = FARO_USERS.some(user => user.username === username && user.password === password);
  if (!valid) {
    loginError.textContent = "Usuario o contraseña incorrectos.";
    return;
  }
  sessionStorage.setItem(AUTH_SESSION_KEY, "ok");
  loginError.textContent = "";
  showAuthenticatedApp();
});

document.getElementById("logoutBtn").addEventListener("click", () => {
  sessionStorage.removeItem(AUTH_SESSION_KEY);
  showLogin();
});
