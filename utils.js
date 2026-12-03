const API_BASE = "https://portfolio-api-three-black.vercel.app/api/v1";

// --Utilidades--
function showMessage(text, isError = true) {
  const msgBox = document.getElementById("message");
  if (!msgBox) return;
  msgBox.textContent = text;
  msgBox.className = isError ? "msg error" : "msg success";
  msgBox.style.display = "block";
  setTimeout(() => {
    msgBox.style.display = "none";
  }, 4000);
}

function getToken() {
  return localStorage.getItem("authToken");
}

function getUser() {
  try {
    return JSON.parse(localStorage.getItem("authUser") || "{}");
  } catch {
    return {};
  }
}

function saveSession(token, user) {
  localStorage.setItem("authToken", token);
  if (user) {
    localStorage.setItem("authUser", JSON.stringify(user));
  }
}

function logout() {
  localStorage.removeItem("authToken");
  localStorage.removeItem("authUser");
  window.location.href = "login.html";
}
