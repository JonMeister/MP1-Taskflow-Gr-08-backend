import {getToken, requireAuth} from './utils'

/**
 * @file dashcoard.js
 * @description Dashboard logic: tasks modal, navigation, greeting, user session.
 */



/** ---------------------------
 *  UI Setup
 * ----------------------------*/


/**
 * Setup active state toggle for dashboard buttons
 * @returns {void}
 */
function setupDashboardButtons() {
  const btns = document.querySelectorAll(".dashboard-btn");
  btns.forEach((btn) => {
    btn.addEventListener("click", function () {
      btns.forEach((b) => b.classList.remove("active"));
      this.classList.add("active");
    });
  });
}


/**
 * Show greeting message for 3 seconds
 * @param {string} username
 * @returns {void}
 */
function showGreetingMessage(username) {
  const greeting = document.getElementById("greeting-message");
  if (!greeting) return;
  greeting.textContent = `¡Hola, ${username}!`;
  greeting.classList.add("show");
  setTimeout(() => {
    greeting.classList.remove("show");
  }, 3000);
}

/**
 * Setup user dropdown menu
 * @returns {void}
 */
function setupUserMenu() {
  const menu = document.getElementById("menu");
  const dropdown = document.getElementById("user-dropdown");
  const settingsOption = document.getElementById("settings-option");
  const logoutOption = document.getElementById("logout-option");

  if (!menu || !dropdown) return;

  // Toggle dropdown on avatar click
  menu.addEventListener("click", (e) => {
    e.stopPropagation();
    dropdown.classList.toggle("show");
  });

  // Close dropdown when clicking outside
  document.addEventListener("click", () => {
    dropdown.classList.remove("show");
  });

  // Prevent dropdown from closing when clicking inside it
  dropdown.addEventListener("click", (e) => {
    e.stopPropagation();
  });

  // Settings navigation
  if (settingsOption) {
    settingsOption.addEventListener("click", () => {
      window.location.href = "settings.html";
    });
  }

  // Logout functionality
  if (logoutOption) {
    logoutOption.addEventListener("click", logout);
  }
}

/**
 * Logout user - clear token and redirect to login
 * @returns {void}
 */
function logout() {
  // Clear authentication data
  localStorage.removeItem("authToken");
  sessionStorage.removeItem("userName");
  
  // Redirect to login
  window.location.href = "/login";
}

/**
 * Load user info into header and greeting
 * @returns {void}
 */
function loadUserData() {
  const name = sessionStorage.getItem("userName") || "Usuario";

  // Header
  const userNameEl = document.getElementById("user-name");
  if (userNameEl) userNameEl.textContent = name;

  // Avatar
  const avatarEl = document.getElementById("menu");
  if (avatarEl) avatarEl.textContent = name.charAt(0).toUpperCase();

  // Greeting
  showGreetingMessage(name);
}


/** ---------------------------
 *  Init
 * ----------------------------*/


/**
 * Initialize dashboard
 * @returns {void}
 */
function initDashboard() {
  requireAuth();
  setupUserMenu();
  loadUserData();
  setupDashboardButtons();
}

// Run init after DOM is ready
document.addEventListener("DOMContentLoaded", initDashboard);
