import express from 'express';
const route = express.Router();
import usersController from '../controllers/users.js';

//URL routes to access CRUD functions

route.post('/', usersController.create );
route.get('/', usersController.getAll );
route.get('/:id', usersController.getOne );
route.put('/:id', usersController.update );

export default route;