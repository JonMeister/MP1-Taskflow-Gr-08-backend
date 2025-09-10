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

import {getToken, requireAuth} from './utils';
import {fetchTasks, createTask} from '../api/apiTasks.js';

// Global state
let tasks = [];
let currentEditingTask = null;

/** ---------------------------
 *  Task Management Functions
 * ----------------------------*/

/**
 * Loads and displays all tasks for the current user
 */
async function loadTasks() {
  try {
    tasks = await fetchTasks();
    renderTasks();
    updateTaskCounters();
  } catch (error) {
    console.error('Error loading tasks:', error);
  }
}

/**
 * Renders tasks in the UI
 */
function renderTasks() {
  const emptyState = document.getElementById('empty-state');
  const tasksContainer = document.getElementById('tasks-container');
  const tasksList = document.getElementById('tasks-list');

  if (tasks.length === 0) {
    emptyState.style.display = 'flex';
    tasksContainer.style.display = 'none';
  } else {
    emptyState.style.display = 'none';
    tasksContainer.style.display = 'block';
    
    tasksList.innerHTML = tasks.map(task => createTaskHTML(task)).join('');
    
    // Remove click listeners from task items since we're not editing
    // tasksList.querySelectorAll('.task-item').forEach((item, index) => {
    //   item.addEventListener('click', () => editTask(tasks[index]));
    // });
  }
}

/**
 * Creates HTML for a single task
 */
function createTaskHTML(task) {
  const priorityClass = task.prioridad.toLowerCase();
  const statusClass = task.estado.toLowerCase().replace(' ', '-');
  const dueDate = task.fechaLimite ? new Date(task.fechaLimite).toLocaleDateString() : '';
  
  return `
    <div class="task-item" data-task-id="${task._id}">
      <div class="task-header">
        <div class="task-title-section">
          <h3 class="task-title">${task.titulo}</h3>
          <span class="task-priority ${priorityClass}">${task.prioridad}</span>
        </div>
        <div class="task-actions">
          <button class="task-action-btn edit-btn disabled" title="Funcionalidad próximamente">
            ✏️
          </button>
          <button class="task-action-btn delete-btn disabled" title="Funcionalidad próximamente">
            🗑️
          </button>
        </div>
      </div>
      ${task.descripcion ? `<p class="task-description">${task.descripcion}</p>` : ''}
      <div class="task-footer">
        <span class="task-status ${statusClass}">${task.estado}</span>
        ${dueDate ? `<span>Vence: ${dueDate}</span>` : ''}
      </div>
    </div>
  `;
}

/**
 * Updates task counters in the summary cards
 */
function updateTaskCounters() {
  const pendingCount = tasks.filter(task => task.estado === 'Por hacer').length;
  const inProgressCount = tasks.filter(task => task.estado === 'Haciendo').length;
  const completedCount = tasks.filter(task => task.estado === 'Hecho').length;

  const cards = document.querySelectorAll('.card');
  if (cards[0]) cards[0].querySelector('.card-count').textContent = pendingCount;
  if (cards[1]) cards[1].querySelector('.card-count').textContent = inProgressCount;
  if (cards[2]) cards[2].querySelector('.card-count').textContent = completedCount;
}

/**
 * Opens the task modal for creating tasks only
 */
function openTaskModal() {
  const modal = document.getElementById('task-modal');
  const form = document.getElementById('task-form');
  
  if (!modal || !form) {
    console.error('Modal elements not found');
    return;
  }
  
  currentEditingTask = null;
  form.reset();
  clearErrors();
  
  // Remove inline display:none and add show class
  modal.style.display = 'flex';
  modal.classList.add('show');
  document.body.style.overflow = 'hidden';
}

/**
 * Closes the task modal
 */
function closeTaskModal() {
  const modal = document.getElementById('task-modal');
  modal.classList.remove('show');
  // Wait for animation to complete before hiding
  setTimeout(() => {
    modal.style.display = 'none';
  }, 300);
  document.body.style.overflow = '';
  currentEditingTask = null;
  clearErrors();
}

// Removed populateForm function - no longer needed since we're not editing

/**
 * Clears form validation errors
 */
function clearErrors() {
  document.getElementById('title-error').textContent = '';
  document.getElementById('date-error').textContent = '';
  
  // Reset custom datetime picker
  const displayInput = document.getElementById('task-due-date-display');
  const hiddenInput = document.getElementById('task-due-date');
  const picker = document.getElementById('datetime-picker');
  
  if (displayInput) displayInput.value = '';
  if (hiddenInput) hiddenInput.value = '';
  if (picker) picker.style.display = 'none';
}

/**
 * Validates the task form
 */
function validateTaskForm() {
  const title = document.getElementById('task-title').value.trim();
  const dueDate = document.getElementById('task-due-date').value;
  const titleError = document.getElementById('title-error');
  const dateError = document.getElementById('date-error');
  
  let isValid = true;
  
  // Clear previous errors
  titleError.textContent = '';
  dateError.textContent = '';
  
  if (!title) {
    titleError.textContent = 'El título es obligatorio';
    isValid = false;
  }
  
  if (!dueDate) {
    dateError.textContent = 'La fecha y hora son obligatorias';
    isValid = false;
  } else {
    // Validate that the date is not in the past
    const selectedDate = new Date(dueDate);
    const now = new Date();
    
    if (selectedDate <= now) {
      dateError.textContent = 'La fecha debe ser futura';
      isValid = false;
    }
  }
  
  return isValid;
}

/**
 * Handles task form submission
 */
async function handleTaskSubmit(e) {
  e.preventDefault();
  
  if (!validateTaskForm()) {
    return;
  }
  
  const formData = new FormData(e.target);
  const taskData = {
    titulo: formData.get('titulo').trim(),
    descripcion: formData.get('descripcion').trim(),
    prioridad: formData.get('prioridad'),
    estado: formData.get('estado'),
  };
  
  // Add required date
  const dueDate = formData.get('fechaLimite');
  if (dueDate) {
    taskData.fechaLimite = new Date(dueDate).toISOString();
  }
  
  try {
    // Only create tasks, no editing
    await createTask(taskData);
    
    closeTaskModal();
    await loadTasks();
  } catch (error) {
    console.error('Error saving task:', error);
  }
}

// Removed edit and delete functionality - only creating tasks is allowed

/**
 * Sets up custom datetime picker functionality
 */
function setupCustomDateTimePicker() {
  const displayInput = document.getElementById('task-due-date-display');
  const hiddenInput = document.getElementById('task-due-date');
  const picker = document.getElementById('datetime-picker');
  const tempDate = document.getElementById('temp-date');
  const tempTime = document.getElementById('temp-time');
  const confirmBtn = document.getElementById('confirm-datetime');
  const cancelBtn = document.getElementById('cancel-datetime');
  
  if (!displayInput || !picker) return;
  
  // Show picker when clicking display input
  displayInput.addEventListener('click', () => {
    // Set current values if they exist
    if (hiddenInput.value) {
      const currentDate = new Date(hiddenInput.value);
      tempDate.value = currentDate.toISOString().split('T')[0];
      tempTime.value = currentDate.toTimeString().slice(0, 5);
    } else {
      // Set default to current date/time
      const now = new Date();
      tempDate.value = now.toISOString().split('T')[0];
      tempTime.value = now.toTimeString().slice(0, 5);
    }
    
    picker.style.display = 'block';
  });
  
  // Confirm button functionality
  if (confirmBtn) {
    confirmBtn.addEventListener('click', () => {
      const dateValue = tempDate.value;
      const timeValue = tempTime.value;
      
      if (dateValue && timeValue) {
        // Combine date and time
        const combinedDateTime = new Date(`${dateValue}T${timeValue}`);
        
        // Validate that date is in the future
        const now = new Date();
        if (combinedDateTime <= now) {
          const dateError = document.getElementById('date-error');
          if (dateError) {
            dateError.textContent = 'La fecha debe ser futura';
            setTimeout(() => {
              dateError.textContent = '';
            }, 3000);
          }
          return;
        }
        
        // Set values
        hiddenInput.value = combinedDateTime.toISOString();
        displayInput.value = formatDisplayDate(combinedDateTime);
        
        // Close picker
        picker.style.display = 'none';
        
        // Clear any previous errors
        const dateError = document.getElementById('date-error');
        if (dateError) dateError.textContent = '';
      } else {
        const dateError = document.getElementById('date-error');
        if (dateError) {
          dateError.textContent = 'Selecciona fecha y hora';
          setTimeout(() => {
            dateError.textContent = '';
          }, 3000);
        }
      }
    });
  }
  
  // Cancel button functionality
  if (cancelBtn) {
    cancelBtn.addEventListener('click', () => {
      picker.style.display = 'none';
    });
  }
  
  // Close picker when clicking outside
  document.addEventListener('click', (e) => {
    if (!picker.contains(e.target) && e.target !== displayInput) {
      picker.style.display = 'none';
    }
  });
}

/**
 * Formats date for display
 */
function formatDisplayDate(date) {
  const options = {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
    hour12: true
  };
  return date.toLocaleDateString('es-ES', options);
}

/**
 * Sets up task modal event listeners
 */
function setupTaskModal() {
  const modal = document.getElementById('task-modal');
  const form = document.getElementById('task-form');
  const closeBtn = document.getElementById('modal-close');
  const cancelBtn = document.getElementById('cancel-task');
  const confirmDatetimeBtn = document.getElementById('confirm-datetime');
  const datetimeInput = document.getElementById('task-due-date');
  
  // Close modal events
  closeBtn.addEventListener('click', closeTaskModal);
  cancelBtn.addEventListener('click', closeTaskModal);
  
  // Close on backdrop click
  modal.addEventListener('click', (e) => {
    if (e.target === modal) {
      closeTaskModal();
    }
  });
  
  // Form submission
  form.addEventListener('submit', handleTaskSubmit);
  
  // Close on Escape key
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && modal.classList.contains('show')) {
      closeTaskModal();
    }
  });
  
  // Custom DateTime Picker functionality
  setupCustomDateTimePicker();
}

/**
 * Sets up add task button event listeners
 */
function setupAddTaskButtons() {
  const addTaskMain = document.getElementById('add-task-main');
  const addTaskHeader = document.getElementById('add-task-header');
  const floatingBtn = document.getElementById('floating-add-task');
  
  if (addTaskMain) {
    addTaskMain.addEventListener('click', (e) => {
      e.preventDefault();
      openTaskModal();
    });
  }
  if (addTaskHeader) {
    addTaskHeader.addEventListener('click', (e) => {
      e.preventDefault();
      openTaskModal();
    });
  }
  if (floatingBtn) {
    floatingBtn.addEventListener('click', (e) => {
      e.preventDefault();
      openTaskModal();
    });
  }
}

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

  if (!menu || !dropdown) {
    console.error('User menu elements not found');
    return;
  }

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
  window.location.href = "login.html";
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
 * 5. `setupTaskModal()` - Initializes task modal functionality
 * 6. `setupAddTaskButtons()` - Sets up add task button events
 * 7. `loadTasks()` - Loads and displays user tasks
 * 
 * This function should be called once when the DOM is fully loaded.
 * 
 * @example
 * // Called automatically when DOM is ready
 * document.addEventListener("DOMContentLoaded", initDashboard);
 */
async function initDashboard() {
  try {
  requireAuth();
  setupUserMenu();
  loadUserData();
  setupDashboardButtons();
    setupTaskModal();
    setupAddTaskButtons();
    await loadTasks();
  } catch (error) {
    console.error('Error during dashboard initialization:', error);
  }
}

// Run init after DOM is ready
document.addEventListener("DOMContentLoaded", initDashboard);
