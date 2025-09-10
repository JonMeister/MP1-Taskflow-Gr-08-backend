import {getToken} from '../services/utils';

/**
 * @fileoverview API service for task operations
 * @module api/apiTasks
 * @author Nova Five Web Development
 * @version 1.0.0
 * @description This module provides API functions for task management including:
 * - Fetching all tasks for the authenticated user
 * - Creating new tasks
 * - Updating existing tasks
 * - Deleting tasks
 */

// API Base URL
// Priority: VITE env → localhost fallback (dev) → deployed API (prod)
const API_BASE = (import.meta.env && import.meta.env.VITE_API_URL) ||
                 (window.location.hostname === 'localhost'
                   ? 'http://localhost:8080'
                   : 'https://taskflow-back-x6b9.onrender.com');

/**
 * Handles API errors and shows appropriate notifications
 * @param {Response} response - Fetch response object
 * @param {string} operation - Description of the operation for error messages
 * @returns {Promise<any>} Parsed JSON response or throws error
 */
async function handleApiResponse(response, operation) {
  if (response.status === 401) {
    alert("Tu sesión ha expirado. Inicia sesión de nuevo.");
    localStorage.removeItem("authToken");
    setTimeout(() => window.location.href = "login.html", 2000);
    throw new Error("Unauthorized");
  }

  if (!response.ok) {
    const errorData = await response.json().catch(() => ({}));
    const message = errorData.message || `Error al ${operation}`;
    alert(message);
    throw new Error(message);
  }

  return await response.json();
}

/**
 * Gets authorization headers for API requests
 * @returns {Object} Headers object with Authorization
 */
function getAuthHeaders() {
  const token = getToken();
  return {
    "Authorization": `Bearer ${token}`,
    "Content-Type": "application/json"
  };
}

/**
 * Fetch all tasks for the authenticated user
 * @returns {Promise<Array>} Array of task objects
 */
export async function fetchTasks() {
  try {
    const response = await fetch(`${API_BASE}/tasks`, {
      method: 'GET',
      headers: getAuthHeaders()
    });

    return await handleApiResponse(response, "obtener las tareas");
  } catch (error) {
    console.error("Error fetching tasks:", error);
    return [];
  }
}

/**
 * Create a new task
 * @param {Object} taskData - Task data object
 * @param {string} taskData.titulo - Task title (required)
 * @param {string} [taskData.descripcion] - Task description
 * @param {string} [taskData.fechaLimite] - Due date (ISO string)
 * @param {string} [taskData.recordatorio] - Reminder date (ISO string)
 * @param {string} [taskData.prioridad] - Priority: "Alta", "Media", "Baja"
 * @param {string} [taskData.estado] - Status: "Por hacer", "Pendiente", "Hecho"
 * @returns {Promise<Object>} Created task object
 */
export async function createTask(taskData) {
  try {
    const response = await fetch(`${API_BASE}/tasks`, {
      method: 'POST',
      headers: getAuthHeaders(),
      body: JSON.stringify(taskData)
    });

    const newTask = await handleApiResponse(response, "crear la tarea");
    console.log("Tarea creada exitosamente:", newTask);
    return newTask;
  } catch (error) {
    console.error("Error creating task:", error);
    throw error;
  }
}

