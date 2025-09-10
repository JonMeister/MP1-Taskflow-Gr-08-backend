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
            const taskData = req.body;
            const newTask = await tasksDAO.create(taskData);
                res.status(201).json(newTask);
            } catch (e) {
                res.status(500).send(e);
            }
        }

    /**
     * Retrieves a single task (currently returns a placeholder response).
     *
     * @async
     * @function getOne
     * @memberof tasksController
     * @param {import('express').Request} req - Express request object.
     * @param {import('express').Response} res - Express response object used to send the result.
     * @returns {Promise<void>} Responds with a JSON confirmation or an error message.
     */
    async getOne(req, res) {
        try {
            res.status(201).json({status: 'getOneTask-ok'});
        } catch (e) {
            res.status(500).send(e);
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
            res.status(200).json({status: 'getAllTasks-ok'});
        } catch (e) {
            res.status(500).send(e);
        }
    }


    // PUT
    async update(req, res) {
        try {
            const { id } = req.params;
            const updateTasks = await tasksDAO.update(id, req.body);
            res.status(200).json(updateTasks);
        } catch (e) {
            res.status(500).json({ error: e.message });
        }
    }

}

export default new tasksController();
