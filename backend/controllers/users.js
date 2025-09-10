/**
 * @fileoverview User controller for handling authentication and CRUD operations.
 * @module controllers/users
 * @requires dao/usersDao
 * @requires helpers/autentication
 * @author Nova Five Web Development
 * @version 1.0.0
 */

import usersDAO from '../dao/usersDao.js';
import crypto from "crypto";
import bcrypt from "bcrypt";
import { sendRecoveryEmail } from '../helpers/emailRecovery.js';
import { generateToken } from '../helpers/autentication.js';


/**
 * Controller class for handling user-related HTTP operations.
 * 
 * This controller provides endpoints for user registration, authentication,
 * profile management, and other user-related functionality. It acts as an
 * intermediary between the HTTP routes and the data access layer.
 * 
 * @class usersController
 * @description Handles all user-related HTTP requests including:
 * - User registration and authentication
 * - User profile retrieval and updates
 * - JWT token generation and validation
 * - Password management and recovery
 */
class usersController {

    /**
     * Creates a new user account.
     * 
     * Validates and creates a new user with the provided information.
     * The user data should include name, surname, age, email, and password.
     * Returns the created user object without the password field.
     *
     * @async
     * @function create
     * @memberof usersController
     * @param {import('express').Request} req - Express request object.
     * @param {Object} req.body - Request body containing user data.
     * @param {string} req.body.name - User's first name (required, min 2 chars).
     * @param {string} req.body.surname - User's last name (required, min 2 chars).
     * @param {number} req.body.age - User's age (required, min 13).
     * @param {string} req.body.email - User's email address (required, unique).
     * @param {string} req.body.password - User's password (required, min 6 chars).
     * @param {import('express').Response} res - Express response object.
     * @returns {Promise<void>} HTTP response with created user data.
     * 
     * @description
     * - Validates all required fields according to schema constraints
     * - Checks for email uniqueness in the database
     * - Hashes the password before storage (handled by DAO layer)
     * - Returns 201 status with user object on success
     * - Returns 500 status with error details on failure
     * 
     * @example
     * // POST /users
     * // Body: { name: "John", surname: "Doe", age: 25, email: "john@example.com", password: "securepass123" }
     * // Response: { _id: "...", name: "John", surname: "Doe", age: 25, email: "john@example.com" }
     * 
     * @throws {500} When validation fails or database operation fails
     * @throws {400} When required fields are missing or invalid
     */  
    async create(req, res) {
        try{
            const userData = req.body;
            const newUser = await usersDAO.create(userData);
            res.status(201).json(newUser);
        } catch (e) {
            res.status(500).send(e);
        }
    }
    
    /**
     * Retrieves a single user by ID.
     *
     * @async
     * @function getOne
     * @memberof usersController
     * @param {import('express').Request} req - Express request object containing `id` in `req.params`.
     * @param {import('express').Response} res - Express response object used to send the result.
     * @returns {Promise<void>} Responds with the user object in JSON format, 404 if not found, or an error message.
     */  
    async getOne(req, res) {
        try {
            const { id } = req.params;
            const user = await usersDAO.getOne(id);
            if (!user) return res.status(404).json({ error: 'Usuario no encontrado' });
            res.status(200).json(user);
        } catch (e) {
            res.status(500).send(e);
        }
    }

    
    /**
     * Retrieves all users.
     *
     * @async
     * @function getAll
     * @memberof usersController
     * @param {import('express').Request} req - Express request object.
     * @param {import('express').Response} res - Express response object used to send the result.
     * @returns {Promise<void>} Responds with an array of users in JSON format or an error message.
     */
    async getAll(req, res) {
        try {
            const users = await usersDAO.getAll();
            res.status(200).json(users);
        } catch (e) {
            res.status(500).send(e);
        }
    }


    /**
     * Authenticates a user with email and password.
     *
     * @async
     * @function login
     * @memberof usersController
     * @param {import('express').Request} req - Express request object containing `email` and `password` in `req.body`.
     * @param {import('express').Response} res - Express response object used to send the result.
     * @returns {Promise<void>} Responds with a JWT token if authentication is successful, or an error message otherwise.
     */
    async login(req, res) {
        const { email, password } = req.body;
        const userExists = await usersDAO.findForLogin(email, password);

        if (!userExists) {
            return res.status(401).json({ message: "Credenciales inválidas" });
        }

        const token = generateToken(userExists);

        res.status(200).json({
            message: "Usuario autenticado",
            token,
            user: {
                name: userExists.name,   
                email: userExists.email
            }
        });
    }

    /**
     * Initiates the password recovery process.
     * If the email exists, a recovery link with a secure token is sent to the user.
     *
     * @async
     * @function forgotPassword
     * @memberof usersController
     * @param {import('express').Request} req - Express request object containing `email` in `req.body`.
     * @param {import('express').Response} res - Express response object used to send the result.
     * @returns {Promise<void>} Responds with a confirmation message regardless of whether the email exists.
     */
    async forgotPassword(req, res) {
        const { email } = req.body;
        const user = await usersDAO.findByEmail(email);
        if (!user) return res.status(200).json({ message: "Si el correo existe, se enviará un enlace" });

        const resetToken = crypto.randomBytes(32).toString("hex");
        user.resetPasswordToken = resetToken;
        user.resetPasswordExpires = Date.now() + 60 * 60 * 1000; // 1 hora
        await user.save();

        // Build a production-safe reset link.
        // FRONTEND_URL must be set in backend env to your deployed frontend domain.
        const baseUrl = (process.env.FRONTEND_URL || 'http://localhost:5173').replace(/\/$/, '');
        // Prefer a pretty path that is rewritten by the frontend host (Vercel) to the real file
        const resetPath = process.env.RESET_PATH || '/reset-password';
        const resetLink = `${baseUrl}${resetPath}?token=${resetToken}`;
        await sendRecoveryEmail(email, resetLink);

        res.status(200).json({ message: "Si el correo existe, se enviará un enlace" });
    }

    /**
     * Resets the user's password using a valid token.
     *
     * @async
     * @function resetPassword
     * @memberof usersController
     * @param {import('express').Request} req - Express request object containing `token`, `newPassword`, and `confirmPassword` in `req.body`.
     * @param {import('express').Response} res - Express response object used to send the result.
     * @returns {Promise<void>} Responds with a success message if the password is updated, or an error message if validation fails.
     */
    async resetPassword(req, res) {
        const { token } = req.query;
        const { password: newPassword } = req.body;

        const passwordRegex = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d).{8,}$/;
        if (!passwordRegex.test(newPassword)) {
            return res.status(400).json({ message: "La contraseña debe tener al menos 8 caracteres, una mayúscula, una minúscula y un número." });
        }

        const user = await usersDAO.findByResetToken(token);
        if (!user || user.resetPasswordExpires < Date.now()) {
            return res.status(400).json({ message: "Enlace inválido o caducado" });
        }

        user.password = newPassword; // El middleware del modelo se encargará del hash
        user.resetPasswordToken = null;
        user.resetPasswordExpires = null;
        await user.save();

        res.status(200).json({ message: "Contraseña actualizada" });
    }

    /**
     * Initiates the password recovery process.
     * If the email exists, a recovery link with a secure token is sent to the user.
     *
     * @async
     * @function forgotPassword
     * @memberof usersController
     * @param {import('express').Request} req - Express request object containing `email` in `req.body`.
     * @param {import('express').Response} res - Express response object used to send the result.
     * @returns {Promise<void>} Responds with a confirmation message regardless of whether the email exists.
     */
    async forgotPassword(req, res) {
        const { email } = req.body;
        const user = await usersDAO.findByEmail(email);
        if (!user) return res.status(200).json({ message: "Si el correo existe, se enviará un enlace" });

        const resetToken = crypto.randomBytes(32).toString("hex");
        user.resetPasswordToken = resetToken;
        user.resetPasswordExpires = Date.now() + 60 * 60 * 1000; // 1 hora
        await user.save();

        const resetLink = `${process.env.FRONTEND_URL}/reset?token=${resetToken}`;
        await sendRecoveryEmail(email, resetLink);

        res.status(200).json({ message: "Si el correo existe, se enviará un enlace" });
    }

    /**
     * Resets the user's password using a valid token.
     *
     * @async
     * @function resetPassword
     * @memberof usersController
     * @param {import('express').Request} req - Express request object containing `token`, `newPassword`, and `confirmPassword` in `req.body`.
     * @param {import('express').Response} res - Express response object used to send the result.
     * @returns {Promise<void>} Responds with a success message if the password is updated, or an error message if validation fails.
     */
    async resetPassword(req, res) {
        const { token, newPassword, confirmPassword } = req.body;

        const passwordRegex = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d).{8,}$/;
        if (!passwordRegex.test(newPassword)) {
            return res.status(400).json({ message: "La contraseña debe tener al menos 8 caracteres, una mayúscula, una minúscula y un número." });
        }
        if (newPassword !== confirmPassword) {
            return res.status(400).json({ message: "Las contraseñas no coinciden." });
        }

        const user = await usersDAO.findByResetToken(token);
        if (!user || user.resetPasswordExpires < Date.now()) {
            return res.status(400).json({ message: "Enlace inválido o caducado" });
        }

        user.password = await bcrypt.hash(newPassword, 10);
        user.resetPasswordToken = null;
        user.resetPasswordExpires = null;
        await user.save();

        res.status(200).json({ message: "Contraseña actualizada" });
    }

    //PUT
    async update(req, res) {
        try {
            const { id } = req.params;
            const updateUser = await usersDAO.update(id, req.body)
            res.status(200).json(updateUser);
        } catch (e) {
            res.status(500).send(e);
        }
    }

    
}

export default new usersController();