/**
 * @fileoverview Dashboard service for user interface management and interactions.
 * @module services/dashboard
 * @requires services/utils
 * @author Nova Five Web Development
 * @version 1.0.0
 * @description This module handles all dashboard-related functionality including:
 * - User authentication verification
 * - User menu and dropdown interactions
 * - Logout functionality
 * - Dashboard UI initialization and management
 * - User data loading and display
 */

import {getToken, requireAuth} from './utils'



/** ---------------------------
 *  UI Setup and Event Handlers
 * ----------------------------*/

/**
 * Sets up active state toggle functionality for dashboard buttons.
 * 
 * @function setupDashboardButtons
 * @returns {void}
 * 
 * @description
 * Initializes click event listeners for all dashboard buttons with the class
 * 'dashboard-btn'. When a button is clicked, it removes the 'active' class
 * from all buttons and adds it to the clicked button, creating a single-select
 * behavior for the dashboard navigation.
 * 
 * @example
 * // Called during dashboard initialization
 * setupDashboardButtons();
 * 
 * @listens click - Button clicks to toggle active state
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
 * Displays a personalized greeting message for the user.
 * 
 * @function showGreetingMessage
 * @param {string} username - The user's name to display in the greeting.
 * @returns {void}
 * 
 * @description
 * Shows a personalized greeting message that appears for 3 seconds and then
 * automatically fades out. The greeting element must have the ID 'greeting-message'
 * and should have corresponding CSS classes for the show/hide animation.
 * 
 * @example
 * showGreetingMessage('John');
 * // Displays: "¡Hola, John!" for 3 seconds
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
 * Sets up the user menu dropdown functionality.
 * 
 * @function setupUserMenu
 * @returns {void}
 * 
 * @description
 * Initializes the user avatar dropdown menu with the following features:
 * - Toggle dropdown visibility on avatar click
 * - Close dropdown when clicking outside
 * - Prevent dropdown from closing when clicking inside it
 * - Navigate to settings page
 * - Handle logout functionality
 * 
 * The function looks for specific DOM elements by ID:
 * - 'menu': The user avatar button
 * - 'user-dropdown': The dropdown container
 * - 'settings-option': Settings menu item
 * - 'logout-option': Logout menu item
 * 
 * @example
 * // Called during dashboard initialization
 * setupUserMenu();
 * 
 * @listens click - Avatar click to toggle dropdown
 * @listens click - Document click to close dropdown
 * @listens click - Settings option click for navigation
 * @listens click - Logout option click for logout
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
 * Logs out the current user and redirects to login page.
 * 
 * @function logout
 * @returns {void}
 * 
 * @description
 * Performs a complete logout by:
 * 1. Clearing the authentication token from localStorage
 * 2. Removing user session data from sessionStorage
 * 3. Redirecting to the login page
 * 
 * This function ensures all user data is properly cleared from the browser
 * to prevent unauthorized access and maintains security best practices.
 * 
 * @example
 * // Called when user clicks logout button
 * logout();
 * // User is redirected to /login and all session data is cleared
 */
function logout() {
  // Clear authentication data
  localStorage.removeItem("authToken");
  sessionStorage.removeItem("userName");
  
  // Redirect to login
  window.location.href = "/login";
}

/**
 * Loads and displays user information in the dashboard interface.
 * 
 * @function loadUserData
 * @returns {void}
 * 
 * @description
 * Retrieves user data from sessionStorage and populates the dashboard UI:
 * - Updates the user name display in the header
 * - Sets the user avatar with the first letter of their name
 * - Shows a personalized greeting message
 * 
 * If no user name is found in sessionStorage, defaults to "Usuario".
 * 
 * @example
 * // Called during dashboard initialization
 * loadUserData();
 * // Updates UI with user's name and shows greeting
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
 *  Initialization
 * ----------------------------*/

/**
 * Initializes the dashboard application.
 * 
 * @function initDashboard
 * @returns {void}
 * 
 * @description
 * Main initialization function that sets up the dashboard by calling all
 * necessary setup functions in the correct order:
 * 
 * 1. `requireAuth()` - Verifies user authentication
 * 2. `setupUserMenu()` - Initializes user dropdown menu
 * 3. `loadUserData()` - Loads and displays user information
 * 4. `setupDashboardButtons()` - Sets up navigation button interactions
 * 
 * This function should be called once when the DOM is fully loaded.
 * 
 * @example
 * // Called automatically when DOM is ready
 * document.addEventListener("DOMContentLoaded", initDashboard);
 */
function initDashboard() {
  requireAuth();
  setupUserMenu();
  loadUserData();
  setupDashboardButtons();
}

// Run init after DOM is ready
document.addEventListener("DOMContentLoaded", initDashboard);
