import {BaseController} from "./base.controller.js";
import {User} from '../models/index.models.js';

class UserController extends BaseController {
    constructor() {
        super(User);
    }
}

export default new UserController();