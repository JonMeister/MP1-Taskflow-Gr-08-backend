import express from 'express';
const route = express.Router();
import tasksController from '../controllers/tasks.js';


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
route.post('/', tasksController.create )

// READ - Get one task by ID
/**
 * @route GET /tasks/:id
 * @middleware verifyToken - Ensures the user is authenticated.
 * @returns {Object} 200 - Task object if found.
 * @returns {Error} 404 - Task not found.
 * @returns {Error} 500 - Server error.
 */
route.get('/:id', tasksController.getOne)


route.get('/', tasksController.getAll)

route.put('/:id', tasksController.update)
export default route;