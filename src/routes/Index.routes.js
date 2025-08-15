import express from 'express';
import ProductRouter from './Product.routes.js';
import UserRouter from './User.routes.js';
import OrderRouter from './Order.routes.js';
import CategoryRouter from './Category.routes.js';

const router = express.Router();

router.use('/User', UserRouter);
router.use('/Product', ProductRouter);
router.use('/Order', OrderRouter);
router.use('/Category', CategoryRouter);


export default router;