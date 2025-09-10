/**
 * @file apiUser.js
 * @description none
 */

// API base
const API_BASE = (import.meta.env && import.meta.env.VITE_API_URL) ||
                 (window.location.hostname === 'localhost'
                   ? 'http://localhost:8080'
                   : 'https://taskflow-back-x6b9.onrender.com');

/**
 * @type {string} Endpoint create user
 */
const API_CREATE_USER = `${API_BASE}/users/register`;

/**
 * @type {string} Endpoint login user
 */
const API_USER_LOGIN = `${API_BASE}/users/login`;

/**
 * Register a user
 * @param {Object} payload 
 * @returns 
 */
export async function fecthUserRegister(payload) {
    try {
        const response = await fetch(`${API_CREATE_USER}`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
        });   

      if (!response.ok) {
        throw new Error("Fallo en el registro");
      }

      return response.json();
    } catch (error) {
        console.error("Error fetching user:", error);
        alert("No pudimos crear el usuario");
        return [];
    }
}

/**
 * 
 * @param {*} param0 
 * @returns none
 */
export async function fetchUserLogin({email, password}) {
    try {
        const response = await fetch(`${API_USER_LOGIN}`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, password })
      });

      if (!response.ok) {
        throw new Error("Credenciales invalidas");
      }

      return response.json()
    } catch (error) {
        console.error("Error fetching user:", error);
        alert("No pudimos crear el usuario");
        return [];
    }
}


