// --2. Login (POST /auth/login)--
const loginForm = document.getElementById("loginForm");
if (loginForm) {
  if (getToken()) window.location.href = "index.html";

  loginForm.addEventListener("submit", async (e) => {
    e.preventDefault();
    const btn = loginForm.querySelector("button[type='submit']");
    btn.disabled = true;
    btn.textContent = "Ingresando...";

    const payload = {
      email: document.getElementById("email").value.trim(),
      password: document.getElementById("password").value
    };

    try {
      const res = await fetch(`${API_BASE}/auth/login`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload)
      });

      const data = await res.json();
      if (!res.ok) throw new Error(data.message || "Credenciales incorrectas.");

      saveSession(data.token, data.user);
      window.location.href = "index.html";
    } catch (error) {
      showMessage(error.message, true);
      btn.disabled = false;
      btn.textContent = "Entrar";
    }
  });
}
