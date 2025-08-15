import express from 'express';
import controller from '../controller/Category.controller.js';

const router = express.Router();

router
    .post('/', controller.create)
    .get('/', controller.findAll)
    .get('/:id', controller.findOne)
    .patch('/:id', controller.update)
    .delete('/:id', controller.remove)



export default router;