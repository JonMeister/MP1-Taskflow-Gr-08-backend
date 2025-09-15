import express from 'express';
const route = express.Router();
import tasksController from '../controllers/tasks.js';
import { verifyToken } from '../helpers/autentication.js';


/**
 * Task routes for CRUD operations.
 *
 * @module routes/tasks
 * @requires express
 * @requires controllers/tasks
 * @requires helpers/autentication
 *
 * All routes are protected with JWT authentication middleware (`verifyToken`).
 */


// CREATE - Create a new task
/**
 * @route POST /tasks
 * @middleware verifyToken - Ensures the user is authenticated.
 * @returns {Object} 201 - The newly created task.
 * @returns {Error} 500 - Server error.
 */
route.post('/', verifyToken, tasksController.create)

// READ - Get one task by ID
/**
 * @route GET /tasks/:id
 * @middleware verifyToken - Ensures the user is authenticated.
 * @returns {Object} 200 - Task object if found.
 * @returns {Error} 404 - Task not found.
 * @returns {Error} 500 - Server error.
 */
route.get('/:id', verifyToken, tasksController.getOne)

// READ - Get all tasks for authenticated user
/**
 * @route GET /tasks
 * @middleware verifyToken - Ensures the user is authenticated.
 * @returns {Array} 200 - Array of task objects.
 * @returns {Error} 500 - Server error.
 */
route.get('/', verifyToken, tasksController.getAll)


/**
 * PUT /:id
 * 
 * Route to update a task by its ID.  
 * Requires authentication via `verifyToken`.
 *
 * @name UpdateTask
 * @route {PUT} /:id
 * @middleware verifyToken - Middleware to validate the JWT token.
 * @param {string} id - The ID of the task to update (passed as a URL parameter).
 * @returns {Object} 200 - The updated task object.
 * @returns {Object} 403 - Unauthorized if the user does not own the task.
 * @returns {Object} 404 - Task not found.
 * @returns {Object} 500 - Internal server error.
 */
route.put('/:id', verifyToken, tasksController.update);

/**
 * DELETE - Remove a task by its ID.
 * @route DELETE /tasks/{id}
 * @param {string} id.path.required - The unique identifier of the task.
 * @security BearerAuth - Requires a valid JWT token.
 * @returns {Object} 200 - Confirmation message that the task was deleted.
 * @returns {Error} 401 - Unauthorized, invalid or missing token.
 * @returns {Error} 404 - Task not found.
 * @returns {Error} 500 - Server error.
 */
route.delete('/:id', verifyToken, tasksController.delete)

export default route;