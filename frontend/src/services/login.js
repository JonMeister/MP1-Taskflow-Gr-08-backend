import {validateEmail, getToken} from './utils'

/**
 * @file login.js
 * @description Handles login validation, API request, JWT storage, and session persistence.
 */


/**
 * Show error message in aria-live region
 * @param {string} message
 */
function showError(message) {
  const errorRegion = document.getElementById("errorRegion");
  errorRegion.textContent = message || "";
}

/**
 * Save JWT securely
 * @param {string} token 
 */
function saveToken(token) {
  localStorage.setItem("authToken", token);
}

/**
 * Check if user is already logged in with valid token
 */
async function checkSession() {
  const token = getToken();
  if (!token) return; // No token, stay on login page
  
  try {
    // API endpoint - works for both dev and production
    const API_BASE = import.meta.env.VITE_API_URL || 
                     (window.location.hostname === 'localhost' ? 'http://localhost:8080' : '');
    
    // Verify token with backend
    const response = await fetch(`${API_BASE}/users/verify-token`, {
      method: 'GET',
      headers: { 
        'Authorization': `Bearer ${token}`,
        'Content-Type': 'application/json'
      }
    });

    if (response.ok) {
      // Token is valid, redirect to dashboard
      window.location.href = "/src/views/dashboard.html";
    } else {
      // Token is invalid, remove it and stay on login
      localStorage.removeItem("authToken");
    }
  } catch (error) {
    // Network error or invalid token, remove it
    console.warn('Token validation failed:', error);
    localStorage.removeItem("authToken");
  }
}

/**
 * Initialize login form
 */
function initLoginForm() {
  // prevent access to /login if already authenticated
  checkSession();

  const form = document.getElementById("loginForm");
  const submitButton = form.querySelector(".submit-button");

  // Validate on input
  form.addEventListener("input", () => {
    const email = form.email.value.trim();
    const password = form.password.value.trim();

    if (validateEmail(email) && password.length >= 8) {
      submitButton.disabled = false;
      showError("");
    } else {
      submitButton.disabled = true;
      showError("Correo o contraseña no validos");
    }
  });

  // Submit event
  form.addEventListener("submit", async (e) => {
    e.preventDefault();

    const email = form.email.value.trim();
    const password = form.password.value;

    if (!validateEmail(email)) {
      showError("Correo electrónico no válido");
      return;
    }

    if (password.length < 8) {
      showError("La contraseña debe tener al menos 8 caracteres");
      return;
    }

    // Show spinner
    submitButton.disabled = true;
    submitButton.innerHTML = `<span class="spinner"></span> Procesando...`;

    try {
      // API endpoint - works for both dev and production
      const API_BASE = import.meta.env.VITE_API_URL || 
                       (window.location.hostname === 'localhost' ? 'http://localhost:8080' : '');
      
      const response = await fetch(`${API_BASE}/users/login`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, password })
      });

      if (!response.ok) {
        throw new Error("Credenciales invalidas");
      }

      const data = await response.json();

      // Save JWT
      saveToken(data.token);

      // Redirect to dashboard
      submitButton.innerHTML = "Iniciar sesión";
      setTimeout(() => {
        window.location.href = "/src/views/dashboard.html";
        // Optional: show greeting in dashboard with user's name
        sessionStorage.setItem("userName", data.name || "");
      }, 500);

    } catch (error) {
      console.error(error);
      showError("Error al iniciar sesión. Verifica tus datos.");
      submitButton.innerHTML = "Iniciar sesión";
      submitButton.disabled = false;
    }
  });
}

document.addEventListener("DOMContentLoaded", initLoginForm);
