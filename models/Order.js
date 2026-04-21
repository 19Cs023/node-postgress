import { sequelize, DataTypes } from '../config/db.js';

const Order = sequelize.define('Order', {
  customer_name: DataTypes.STRING,
  customer_email: DataTypes.STRING,
  delivery_address: DataTypes.JSONB,
  payment_id: DataTypes.STRING,
  userId: {
    type: DataTypes.INTEGER,
    references: {
      model: 'Users',
      key: 'id'
    }
  }
});

export default Order;