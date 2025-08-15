import sequelize from "../db/index.js";
import { DataTypes } from "sequelize";

const Order = sequelize.define('Order', {
    quantity: { type: DataTypes.STRING, allowNull: false },
    price: { type: DataTypes.INTEGER, allowNull: false }
});

export default Order;