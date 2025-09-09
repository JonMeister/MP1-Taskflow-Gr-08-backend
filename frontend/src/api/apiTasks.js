import {getToken, requireAuth} from '../services/utils'

/**
 * @file apiTasks.js
 * @description none
 */


/**
 * @type {string} Endpoint tasks
 */
const API_GET_ALL_TASKS = import.meta.env.VITE_API_GET_ALL_TASKS;

/**
 * Fetch tasks for the logged user
 * @returns {Promise<Array>}
 */
export async function fetchTasks() {
  const token = getToken();
  try {
    const res = await fetch(`${API_GET_ALL_TASKS}`, {
      headers: {
        "Authorization": `Bearer ${token}`
      }
    });

    if (res.status === 401) {
      alert("Inicia sesión de nuevo");
      window.location.href = "login.html";
      return [];
    }

    if (!res.ok) {
      alert("No pudimos obtener tus tareas, inténtalo más tarde");
      return [];
    }

    return await res.json();
  } catch (error) {
    console.error("Error fetching tasks:", error);
    alert("No pudimos obtener tus tareas, inténtalo más tarde");
    return [];
  }
}