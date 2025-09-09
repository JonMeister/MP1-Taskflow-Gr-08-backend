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
 * Navigate to settings page
 * @returns {void}
 */
function navigateToSettings() {
  const menu = document.getElementById("menu");
  if (!menu) return;
  menu.addEventListener("click", () => {
    window.location.href = "settings.html";
  });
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
  navigateToSettings();
  loadUserData();
  setupDashboardButtons();
  setupNewTaskNavigation();
}

// Run init after DOM is ready
document.addEventListener("DOMContentLoaded", initDashboard);
