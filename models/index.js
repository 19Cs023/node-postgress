import User from './User.js';
import Shop from './Shop.js';
import Product from './Product.js';
import Order from './Order.js';
import CartItem from './CartItem.js';
import { sequelize } from '../config/db.js';

User.hasMany(Shop, { foreignKey: 'ownerId' });
Shop.belongsTo(User, { foreignKey: 'ownerId' });

Shop.hasMany(Product, { foreignKey: 'shopId' });
Product.belongsTo(Shop, { foreignKey: 'shopId' });

User.hasMany(Order, { foreignKey: 'userId' });
Order.belongsTo(User, { foreignKey: 'userId' });

Order.hasMany(CartItem, { foreignKey: 'orderId' });
CartItem.belongsTo(Order, { foreignKey: 'orderId' });

Product.hasMany(CartItem, { foreignKey: 'productId' });
CartItem.belongsTo(Product, { foreignKey: 'productId' });

Shop.hasMany(CartItem, { foreignKey: 'shopId' });
CartItem.belongsTo(Shop, { foreignKey: 'shopId' });

export { User, Shop, Product, Order, CartItem, sequelize };
