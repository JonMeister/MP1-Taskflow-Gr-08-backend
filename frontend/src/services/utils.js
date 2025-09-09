/**
 * @file utils.js
 * @description Utility functions for authentication and session handling.
 */

/**
 * Get token from localStorage
 * @returns {string|null}
 */
export function getToken() {
  return localStorage.getItem("authToken");
}

/**
 * Require authentication to access protected pages
 * Redirects to /login if no token is found
 */
export function requireAuth() {
  const token = getToken();
  if (!token) {
    window.location.href = "login.html";
  }
}

/**
 * Validate password with rules:
 * - Minimum 8 characters
 * - At least one uppercase, one lowercase, one digit, one special character
 * @param {string} password - User password
 * @returns {boolean} True if valid, false otherwise
 */
export function validatePassword(password) {
  const regex =
    /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[\W_]).{8,}$/;
  return regex.test(password);
}


/**
 * Validate email with RFC 5322 pattern
 * @param {string} email 
 * @returns {boolean}
 */
export function validateEmail(email) {
  const regex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return regex.test(email);
}