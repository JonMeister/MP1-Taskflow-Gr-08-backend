/**
 * @fileoverview Authentication utilities for JWT token generation and validation.
 * @module helpers/autentication
 * @requires dotenv/config
 * @requires jsonwebtoken
 * @author Nova Five Web Development
 * @version 1.0.0
 */

import 'dotenv/config';
import jwt from 'jsonwebtoken';

/**
 * Generates a JSON Web Token (JWT) for a given user.
 * 
 * The token includes the user's ID and email, and is signed with the secret key
 * from environment variables. The token expires after 1 hour.
 *
 * @function generateToken
 * @param {Object} user - The user object used to generate the token.
 * @param {string} user._id - The unique MongoDB ObjectId of the user.
 * @param {string} user.email - The user's email address.
 * @returns {string} A signed JWT valid for 1 hour containing user ID and email.
 * @throws {Error} Throws error if JWT_SECRET is not defined in environment variables.
 * 
 * @example
 * const user = { _id: '507f1f77bcf86cd799439011', email: 'user@example.com' };
 * const token = generateToken(user);
 * console.log(token); // eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...
 */
export function generateToken(user){
   return jwt.sign({id: user._id, email:user.email}, process.env.JWT_SECRET, {expiresIn: '1h'});
}


/**
 * Express middleware to verify a JSON Web Token (JWT).
 * 
 * This middleware extracts the JWT from the Authorization header, validates it,
 * and attaches the decoded user information to the request object for use in
 * subsequent middleware or route handlers.
 * 
 * @function verifyToken
 * @param {import('express').Request} req - Express request object.
 * @param {string} req.headers.authorization - Authorization header containing Bearer token.
 * @param {import('express').Response} res - Express response object.
 * @param {import('express').NextFunction} next - Express next middleware function.
 * @returns {void} Calls next() if token is valid, or sends 401 response if invalid.
 * 
 * @description
 * - Extracts token from `Authorization: Bearer <token>` header
 * - Verifies token signature using JWT_SECRET from environment variables
 * - On success: attaches decoded user data to `req.user` and calls `next()`
 * - On failure: returns 401 Unauthorized response with error message
 * 
 * @example
 * // Usage as middleware in routes
 * app.get('/protected', verifyToken, (req, res) => {
 *   console.log(req.user.id); // User ID from token
 *   res.json({ message: 'Access granted' });
 * });
 * 
 * @throws {401} When no token is provided in Authorization header
 * @throws {401} When token is invalid, expired, or malformed
 */   
export function verifyToken(req,res,next){
    const token = req.header('Authorization')?.replace('Bearer ', '');
    if (!token) {
        return res.status(401).json({ message: 'Token requerido' });
    }

    try {
        const dataToken = jwt.verify(token, process.env.JWT_SECRET);
        req.user = dataToken;
        next();
    } catch (e) {
        res.status(401).json({ message: 'Token inválido' });
    }
}

