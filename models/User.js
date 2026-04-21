import { sequelize, DataTypes } from '../config/db.js';

const User = sequelize.define('User', {
  name: {
    type: DataTypes.STRING,
    allowNull: false
  },
  email: {
    type: DataTypes.STRING,
    allowNull: false,
    unique: true,
    validate: {
      isEmail: true
    }
  },
  hashed_password: {
    type: DataTypes.STRING,
    allowNull: false
  },
  salt: {
    type: DataTypes.STRING
  },
  is_shop_keeper: {
    type: DataTypes.BOOLEAN,
    defaultValue: false
  },
  stripe_customer: {
    type: DataTypes.STRING
  }
});

export default User;
