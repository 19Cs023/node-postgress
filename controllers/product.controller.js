import { Product } from '../models/index.js';

export const create = async (req, res) => {
  try {
    const product = await Product.create({
      ...req.body,
      shopId: req.shop.id
    });
    res.json(product);
  } catch (err) {
    return res.status(400).json({
      error: err.message
    });
  }
};

export const listByShop = async (req, res) => {
  try {
    const products = await Product.findAll({
      where: { shopId: req.shop.id }
    });
    res.json(products);
  } catch (err) {
    return res.status(400).json({
      error: err.message
    });
  }
};

export const list = async (req, res) => {
  try {
    const products = await Product.findAll();
    res.json(products);
  } catch (err) {
    return res.status(400).json({
      error: err.message
    });
  }
};

export const productByID = async (req, res, next, id) => {
  try {
    const product = await Product.findByPk(id);
    if (!product) {
      return res.status(400).json({
        error: 'Product not found'
      });
    }
    req.product = product;
    next();
  } catch (err) {
    return res.status(400).json({
      error: 'Could not retrieve product'
    });
  }
};

export const read = (req, res) => {
  return res.json(req.product);
};

export const update = async (req, res) => {
  try {
    let product = req.product;
    await product.update(req.body);
    res.json(product);
  } catch (err) {
    return res.status(400).json({
      error: err.message
    });
  }
};

export const remove = async (req, res) => {
  try {
    const product = req.product;
    await product.destroy();
    res.json(product);
  } catch (err) {
    return res.status(400).json({
      error: err.message
    });
  }
};
