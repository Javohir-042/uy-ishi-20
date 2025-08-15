import User from "./user.models.js";
import Product from "./Product.models.js";
import Order from "./Order.models.js";
import Category from "./Category.models.js";

User.hasMany(Product, { foreignKey: 'userId', onDelete: 'CASCADE', onUpdate: 'CASCADE' });
Product.belongsTo(User, { foreignKey: 'userId' });

Category.belongsTo(Product, { foreignKey: 'productId' });
Order.belongsTo(Product, { foreignKey: 'productId' });


export { User, Product, Category, Order };