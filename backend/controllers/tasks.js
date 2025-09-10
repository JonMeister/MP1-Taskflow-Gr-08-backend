import tasksDAO from '../dao/tasksDao.js';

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
    async create(req, res) {
        try{
            const taskData = {
                ...req.body,
                userId: req.user.id
            };
            const newTask = await tasksDAO.create(taskData);
            res.status(201).json(newTask);
        } catch (e) {
            res.status(500).json({ message: 'Error al crear la tarea', error: e.message });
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
    async getAll(req, res) {
        try {
            const userId = req.user.id; 
            console.log("Buscando tareas para userId:", userId);
            const tasks = await tasksDAO.getAllByUser(userId);
            console.log("Tareas encontradas:", tasks);
            res.status(200).json(tasks);
        } catch (e) {
            res.status(500).send(e);
        }
    }



}

export default new tasksController();
