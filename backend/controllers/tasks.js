import tasksDAO from '../dao/tasksDao.js';

class tasksController {

    // POST
    async create(req, res) {
        try{
            const taskData = req.body;
            const newTask = await tasksDAO.create(taskData);
                res.status(201).json(newTask);
            } catch (e) {
                res.status(500).send(e);
            }
        }

    // GET
    async getOne(req, res) {
        try {
            res.status(201).json({status: 'getOneTask-ok'});
        } catch (e) {
            res.status(500).send(e);
        }
    }

    // GET
    async getAll(req, res) {
        try {
            res.status(201).json({status: 'getAllTasks-ok'});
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
