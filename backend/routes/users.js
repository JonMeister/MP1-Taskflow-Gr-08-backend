import express from 'express';
const route = express.Router();
import usersController from '../controllers/users.js';
import { verifyToken } from '../helpers/autentication.js';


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
route.post('/', usersController.create );

// READ - Get all users
/**
 * @route GET /users
 * @returns {Array<Object>} 200 - List of all users.
 * @returns {Error} 500 - Server error.
 */
route.get('/', usersController.getAll );

// LOGIN - Authenticate a user
/**
 * @route POST /users/login
 * @param {string} email - User email.
 * @param {string} password - User password.
 * @returns {Object} 200 - Authenticated user with JWT.
 * @returns {Error} 401 - Invalid credentials.
 */
route.post('/login', usersController.login );

// VERIFY TOKEN - Validate JWT token
/**
 * @route GET /users/verify-token
 * @returns {Object} 200 - Token is valid.
 * @returns {Error} 401 - Invalid or expired token.
 */
route.get('/verify-token', verifyToken, (req, res) => {
    // If middleware passes, token is valid
    res.status(200).json({ valid: true, userId: req.user.id });
});


route.get('/:id', usersController.getOne );
route.put('/:id', usersController.update );

export default route;