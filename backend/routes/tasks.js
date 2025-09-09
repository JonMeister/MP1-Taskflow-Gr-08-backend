import express from 'express';
const route = express.Router();
import tasksController from '../controllers/tasks.js';


//URL routes to access CRUD functions

route.post('/', tasksController.create )
route.get('/:id', tasksController.getOne)
route.get('/', tasksController.getAll)
route.put('/:id', tasksController.update)


export default route;