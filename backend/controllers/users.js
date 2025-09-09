import usersDAO from '../dao/usersDao.js';

import { generateToken } from '../helpers/autentication.js';



/**
 * Controller for handling user-related operations.
 * Provides endpoints for creating users, authentication, and password recovery.
 */
class usersController {

    /**
     * Creates a new user.
     *
     * @async
     * @function create
     * @memberof usersController
     * @param {import('express').Request} req - Express request object containing user data in `req.body`.
     * @param {import('express').Response} res - Express response object used to send the result.
     * @returns {Promise<void>} Responds with the created user in JSON format or an error message.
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

        res.status(200).json({ message: "Usuario autenticado", token });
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