import express from 'express';
import Controller from '../controller/Product.controller.js';

const router = express.Router();

router 
    .post('/', Controller.create)
    .get('/', Controller.findAll)
    .get('/:id', Controller.findOne)
    .patch('/:id', Controller.update)
    .delete('/:id', Controller.remove)

export default router;