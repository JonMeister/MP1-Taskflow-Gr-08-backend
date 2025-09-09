import usersDAO from '../dao/usersDao.js';


class usersController {

    // POST 
    async create(req, res) {
        try{
            const userData = req.body;
            const newUser = await usersDAO.create(userData);
            res.status(201).json(newUser);
        } catch (e) {
            res.status(500).send(e);
        }
    }
    
    //GET 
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

   // GET
    async getAll(req, res) {
        try {
            const users = await usersDAO.getAll();
            res.status(200).json(users);
        } catch (e) {
            res.status(500).send(e);
        }
    }
    
}

export default new usersController();