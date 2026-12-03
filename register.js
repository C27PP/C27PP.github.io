// --1. Registro (POST /auth/register)--
const registerForm = document.getElementById("registerForm");
if (registerForm) {
  if (getToken()) window.location.href = "index.html";

  registerForm.addEventListener("submit", async (e) => {
    e.preventDefault();
    const btn = registerForm.querySelector("button[type='submit']");
    btn.disabled = true;
    btn.textContent = "Registrando...";

    const payload = {
      name: document.getElementById("name").value.trim(),
      email: document.getElementById("email").value.trim(),
      itsonId: document.getElementById("itsonId").value.trim(),
      password: document.getElementById("password").value
    };

    try {
      const res = await fetch(`${API_BASE}/auth/register`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload)
      });

      const data = await res.json();
      if (!res.ok) throw new Error(data.message || "Error al registrar usuario.");

      showMessage("¡Registro exitoso! Redirigiendo al login...", false);
      setTimeout(() => (window.location.href = "login.html"), 1500);
    } catch (error) {
      showMessage(error.message, true);
      btn.disabled = false;
      btn.textContent = "Registrarse";
    }
  });
}
