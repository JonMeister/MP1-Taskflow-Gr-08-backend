import express from 'express';
const route = express.Router();
import usersController from '../controllers/users.js';

//URL routes to access CRUD functions

route.post('/', usersController.create );
route.get('/', usersController.getAll );
route.get('/:id', usersController.getOne );

export default route;