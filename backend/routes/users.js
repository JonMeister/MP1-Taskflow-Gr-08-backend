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


// PASSWORD RECOVERY - Send reset link
/**
 * @route POST /users/forgot-password
 * @param {string} email - User email.
 * @returns {Object} 200 - Message indicating if recovery link was sent.
 */
route.post('/forgot-password', usersController.forgotPassword);


// PASSWORD RESET - Reset password with token
/**
 * @route POST /users/reset-password
 * @param {string} token - Reset token.
 * @param {string} newPassword - New password.
 * @param {string} confirmPassword - Confirmation of new password.
 * @returns {Object} 200 - Message confirming password reset.
 * @returns {Error} 400 - Invalid or expired token / password validation error.
 */
route.post('/reset-password', usersController.resetPassword);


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

// CHANGE PASSWORD - Authenticated
/**
 * Change password for authenticated user
 * @route POST /users/change-password
 * @group Users
 * @param {string} currentPassword.form.required - Current password
 * @param {string} newPassword.form.required - New password (min 8)
 * @returns {object} 200 - { message: 'Contraseña actualizada' }
 * @returns {Error} 400 - Invalid payload or current password mismatch
 * @returns {Error} 401 - Unauthorized (missing/invalid token)
 * @returns {Error} 404 - User not found
 */
route.post('/change-password', verifyToken, usersController.changePassword);

// READ - Get a single user 
/**
 * @route GET /users/me
 * @middleware verifyToken - Ensures the user is authenticated.
 * @param {string} id - User ID.
 * @returns {Object} 200 - User object if found.
 * @returns {Error} 404 - User not found.
 * @returns {Error} 500 - Server error.
 */
route.get('/me', verifyToken, usersController.getOne); 

/**
 * PUT /:id
 *
 * Route to update a user by their ID.  
 * Requires authentication via `verifyToken`.
 *
 * @name UpdateUser
 * @route {PUT} /:id
 * @middleware verifyToken - Middleware that validates the JWT token.
 * @param {string} id - The ID of the user to update (passed as a URL parameter).
 * @returns {Object} 200 - The updated user object.
 * @returns {Object} 403 - Unauthorized if the user is not allowed to update this resource.
 * @returns {Object} 404 - User not found.
 * @returns {Object} 500 - Internal server error.
 */
route.put('/:id', verifyToken, usersController.update );

/**
 * DELETE /:id
 */

route.delete('/:id', usersController.delete );


export default route;