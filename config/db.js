import { Sequelize, DataTypes } from 'sequelize';
import dotenv from 'dotenv';
dotenv.config();

const sequelize = new Sequelize(process.env.DATABASE_URL || 'postgres://postgres:password@localhost:5432/food_delivery', {
  dialect: 'postgres',
  logging: false,
});

export { sequelize, DataTypes };
