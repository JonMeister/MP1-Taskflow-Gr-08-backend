import express from 'express';
const route = express.Router();
import usersController from '../controllers/users.js';

/**
 * User routes for CRUD operations and authentication.
 *
 * @module routes/users
 * @requires express
 * @requires controllers/users
 */


// CREATE - Register a new user
/**
 * @route POST /users
 * @returns {Object} 201 - The newly created user.
 * @returns {Error} 500 - Server error.
 */
route.post('/register', usersController.create );

// READ - Get all users
/**
 * @route GET /users
 * @returns {Array<Object>} 200 - List of all users.
 * @returns {Error} 500 - Server error.
 */
route.get('/', usersController.getAll );

// READ - Get a single user by ID
/**
 * @route GET /users/:id
 * @param {string} id - User ID.
 * @returns {Object} 200 - User object if found.
 * @returns {Error} 404 - User not found.
 * @returns {Error} 500 - Server error.
 */
route.get('/:id', usersController.getOne );

// LOGIN - Authenticate a user
/**
 * @route POST /users/login
 * @param {string} email - User email.
 * @param {string} password - User password.
 * @returns {Object} 200 - Authenticated user with JWT.
 * @returns {Error} 401 - Invalid credentials.
 */
route.post('/login', usersController.login );

export default route;