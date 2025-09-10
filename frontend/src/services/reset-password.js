import {validateEmail, validatePassword} from '../services/utils.js'

/**
 * @file reset-password.js
 * @description Handles password reset flow with token verification.
 */

document.addEventListener("DOMContentLoaded", () => {
  initResetForm();
});

/**
 * Initialize reset form validation and submission
 */
function initResetForm() {
  const form = document.getElementById("resetForm");
  const passwordInput = form.querySelector("input[name='password']");
  const confirmInput = form.querySelector("input[name='confirm']");
  const passwordError = document.getElementById("passwordError");
  const confirmError = document.getElementById("confirmError");
  const invalidLink = document.getElementById("invalidLink");
  const submitButton = form.querySelector(".submit-button");

  const params = new URLSearchParams(window.location.search);
  const token = params.get("token");

  if (!token) {
    invalidLink.style.display = "block";
    form.style.display = "none";
    return;
  }

  form.addEventListener("input", () => {
    let valid = true;

    if (!validatePassword(passwordInput.value)) {
      passwordError.textContent = "La contraseña debe tener mínimo 8 caracteres, mayúscula, minúscula y número.";
      valid = false;
    } else {
      passwordError.textContent = "";
    }

    if (passwordInput.value !== confirmInput.value) {
      confirmError.textContent = "Las contraseñas no coinciden.";
      valid = false;
    } else {
      confirmError.textContent = "";
    }

    submitButton.disabled = !valid;
  });

  form.addEventListener("submit", async (e) => {
    e.preventDefault();
    if (submitButton.disabled) return;

    submitButton.disabled = true;
    submitButton.innerHTML = `<span class="spinner"></span> Guardando...`;

    try {
      const API_BASE = import.meta.env.VITE_API_URL || 
                       (window.location.hostname === 'localhost' ? 'http://localhost:8080' : '');
      
      const res = await fetch(`${API_BASE}/users/reset-password?token=${token}`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ password: passwordInput.value }),
      });

      if (res.ok) {
        showToast("Contraseña actualizada con éxito");
        setTimeout(() => (window.location.href = "login.html"), 1500);
      } else {
        invalidLink.style.display = "block";
        form.style.display = "none";
      }
    } catch (err) {
      console.error(err);
      showToast("Error en la conexión", true);
    }
  });
}

function showToast(message, isError = false) {
  const toast = document.createElement("div");
  toast.className = `toast ${isError ? "error" : "success"}`;
  toast.textContent = message;
  document.body.appendChild(toast);
  setTimeout(() => toast.remove(), 3000);
}
