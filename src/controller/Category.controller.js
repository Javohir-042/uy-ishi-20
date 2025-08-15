import { BaseController } from "./base.controller.js";
import { Category } from '../models/index.models.js';

class CategoryController extends BaseController {
    constructor() {
        super(Category);
    }
}

export default new CategoryController();