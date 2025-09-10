/**
 * @file apiUser.js
 * @description none
 */

/**
 * @type {string} Endpoint create user
 */
API_CREATE_USER = import.meta.env.VITE_API_CREATE_USER;

/**
 * @type {string} Endpoint login user
 */
API_USER_LOGIN = import.meta.env.VITE_API_CREATE_USER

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


