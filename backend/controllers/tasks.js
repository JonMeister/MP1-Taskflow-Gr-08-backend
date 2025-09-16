/**
 * @fileoverview Tasks controller for creating and retrieving tasks.
 * @module controllers/tasks
 */
import tasksDAO from '../dao/tasksDao.js';

/**
 * Controller class for handling task-related HTTP operations.
 * @class tasksController
 */
class tasksController {

    /**
     * Creates a new task.
     *
     * @async
     * @function create
     * @memberof tasksController
     * @param {import('express').Request} req - Express request object containing the task data in `req.body`.
     * @param {import('express').Response} res - Express response object used to send the result.
     * @returns {Promise<void>} Responds with the created task in JSON format or an error message.
     */
    /**
     * Creates a new task for the authenticated user.
     * @async
     * @function create
     * @param {import('express').Request} req
     * @param {import('express').Response} res
     * @returns {Promise<void>}
     */
    async create(req, res) {
        try{
            const taskData = {
                ...req.body,
                userId: req.user.id
            };
            const newTask = await tasksDAO.create(taskData);
            res.status(201).json(newTask);
        } catch (e) {
            if (e.name === 'ValidationError') {
                return res.status(400).json({ message: 'Error al crear la tarea' });
            }
            if (e.code === 11000) {
                return res.status(400).json({ message: 'Error al crear la tarea' });
            }
            res.status(500).json({ message: 'Error al crear la tarea' });
        }
    }

    /**
     * Retrieves a single task by ID.
     *
     * @async
     * @function getOne
     * @memberof tasksController
     * @param {import('express').Request} req - Express request object containing task ID in params.
     * @param {import('express').Response} res - Express response object used to send the result.
     * @returns {Promise<void>} Responds with the task data or an error message.
     */
    /**
     * Retrieves a single task by ID.
     * @async
     * @function getOne
     * @param {import('express').Request} req
     * @param {import('express').Response} res
     * @returns {Promise<void>}
     */
    async getOne(req, res) {
        try {
            const { id } = req.params;
            const task = await tasksDAO.getById(id);
            
            if (!task) {
                return res.status(404).json({ message: 'Tarea no encontrada' });
            }
            
            res.status(200).json(task);
        } catch (e) {
            res.status(500).json({ message: 'Error al obtener la tarea', error: e.message });
        }
    }

    /**
     * Retrieves all tasks belonging to the authenticated user.
     *
     * @async
     * @function getAll
     * @memberof tasksController
     * @param {import('express').Request} req - Express request object containing `req.user.id`.
     * @param {import('express').Response} res - Express response object used to send the result.
     * @returns {Promise<void>} Responds with a JSON array of tasks or an error message.
     */
    /**
     * Retrieves all tasks belonging to the authenticated user.
     * @async
     * @function getAll
     * @param {import('express').Request} req
     * @param {import('express').Response} res
     * @returns {Promise<void>}
     */
    async getAll(req, res) {
        try {
            const userId = req.user.id;
            const tasks = await tasksDAO.getAllByUser(userId);
            res.status(200).json(tasks);
        } catch (e) {
            res.status(500).send('Error del servidor');
        }
    }


    /**
     * Updates an existing task by its ID.
     *
     * @async
     * @function update
     * @param {Object} req - Express request object.
     * @param {Object} req.params - URL parameters.
     * @param {string} req.params.id - The ID of the task to update.
     * @param {Object} req.body - Data sent in the request body to update the task.
     * @param {Object} req.user - Authenticated user making the request.
     * @param {string} req.user.id - ID of the authenticated user.
     * @param {Object} res - Express response object.
     * @returns {Promise<void>} Sends a JSON response with the updated task or an error message.
     */
    async update(req, res) {
        try {
            const { id } = req.params;
            const task = await tasksDAO.getById(id);
            if (!task) {
                return res.status(404).json({ message: 'Tarea no encontrada' });
            }
            if (task.userId.toString() !== req.user.id) {
                return res.status(403).json({ message: 'No autorizado para actualizar esta tarea' });
            }
            const updatedTask = await tasksDAO.updateById(id, req.body);
            res.status(200).json(updatedTask);
        } catch (e) {
            res.status(500).json({ message: 'Error al actualizar la tarea', error: e.message });
        }
    }

    /**
     * Deletes an existing task by its ID.
     *
     * @async
     * @function delete
     * @param {Object} req - Express request object.
     * @param {Object} req.params - URL parameters.
     * @param {string} req.params.id - The ID of the task to delete.
     * @param {Object} req.user - Authenticated user making the request.
     * @param {string} req.user.id - ID of the authenticated user.
     * @param {Object} res - Express response object.
     * @returns {Promise<void>} Sends a JSON response confirming deletion or an error message.
     */

    async delete(req, res) {
        try {
            const { id } = req.params;
            const deletedTask = await tasksDAO.deleteById(id);
            if (!deletedTask) {
                    return res.status(404).json({ message: "La tarea ya no está disponible" });
            }
            res.status(200).json({status: 'Tarea eliminada'});
        } catch (e) {
            res.status(500).json({ message: "Error al eliminar tarea", error: e.message });
        }
    }


}



export default new tasksController();
