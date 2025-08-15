import { BaseController } from "./base.controller.js";
import { Order } from '../models/index.models.js';

class OrderController extends BaseController {
    constructor() {
        super(Order);
    }
}

export default new OrderController();