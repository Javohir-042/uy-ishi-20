import {BaseController} from "./base.controller.js";
import { Product } from '../models/index.models.js';

class ProductController extends BaseController {
    constructor() {
        super(Product);
    }
}

export default new ProductController();