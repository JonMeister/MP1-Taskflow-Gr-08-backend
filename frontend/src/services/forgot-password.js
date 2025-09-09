/**
 * @file forgot-password.js
 * @description Handles the password recovery request flow:
 * - Validates email in real time.
 * - Shows spinner and feedback.
 * - Sends request to backend for recovery.
 * - Displays success toast.
 */

document.addEventListener("DOMContentLoaded", () => {
  initForgotPasswordForm();
});

/**
 * Initialize form validation and submission
 * @function initForgotPasswordForm
 */
function initForgotPasswordForm() {
  const form = document.getElementById("forgotForm");
  const emailInput = form.querySelector("input[name='email']");
  const errorDiv = document.getElementById("emailError");
  const submitButton = form.querySelector(".submit-button");

  // disable button by default
  submitButton.disabled = true;

  // live validation
  emailInput.addEventListener("input", () => {
    if (isValidEmail(emailInput.value)) {
      errorDiv.textContent = "";
      submitButton.disabled = false;
    } else {
      errorDiv.textContent = "Correo no válido";
      submitButton.disabled = true;
    }
  });

  // submit handler
  form.addEventListener("submit", async (e) => {
    e.preventDefault();
    if (!isValidEmail(emailInput.value)) return;

    // show spinner
    submitButton.disabled = true;
    submitButton.innerHTML = `<span class="spinner"></span> Enviando...`;

    try {
      // send request to API
      const res = await fetch("https://API", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email: emailInput.value }),
      });

      if (res.ok) {
        showToast("Revisa tu correo para continuar");
      } else {
        showToast("No se pudo enviar el correo", true);
      }
    } catch (err) {
      console.error(err);
      showToast("Error en la conexión", true);
    } finally {
      // reset button
      setTimeout(() => {
        submitButton.disabled = false;
        submitButton.textContent = "Enviar instrucciones";
      }, 2000);
    }
  });
}

/**
 * Show toast feedback message
 * @param {string} message
 * @param {boolean} isError
 */
function showToast(message, isError = false) {
  const toast = document.createElement("div");
  toast.className = `toast ${isError ? "error" : "success"}`;
  toast.textContent = message;
  document.body.appendChild(toast);

  setTimeout(() => {
    toast.remove();
  }, 3000);
}
