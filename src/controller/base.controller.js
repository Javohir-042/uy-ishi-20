import { SuccessRes } from '../utils/SuccessRes.js';

export class BaseController {
    constructor(table){
        this.table = table
    }
    create = async(req, res) => {
        try {
            const data = await this.table.create(req.body);
            return SuccessRes(res, data, 201);

        } catch (error) {
            console.log('Error', error)
            return res.status(500).json({
                error: {
                    message: error.message
                }
            });
        }
    }

    findAll = async (_req, res) => {
        const data = await this.table.findAll({ order: [['createdAt', 'DESC']], include: { all: true } });
        return SuccessRes(res, data);
    }

    findOne = async (req, res) => {
        const data = await this.table.findByPk(req.params.id, { include: { all: true } });
        if (!data) {
            return res.status(404).json({
                error: {
                    message: 'Table not found'
                }
            });
        }
        return SuccessRes(res, data);
    }

    update = async (req, res) => {
        const data = await this.table.update(req.body, { where: { id: req.params.id }, returning: true });
        if(data[0] === 0) {
            return res.status(404).json({
                error: {
                    message: 'Table not found'
                }
            });
        }
        return SuccessRes(res, data[1][0]);
    }

    remove = async (req, res) => {
        const data = await this.table.destroy({ where: { id: req.params.id } });
        if (!data) {
            return res.status(404).json({
                error: {
                    message: 'table not found'
                }
            });
        }
        return SuccessRes(res);
    }
}

