import { Shop } from '../models/index.js';

export const create = async (req, res) => {
  try {
    const shop = await Shop.create({
      ...req.body,
      ownerId: req.profile.id
    });
    res.status(200).json(shop);
  } catch (err) {
    return res.status(400).json({
      error: err.message
    });
  }
};

export const listByOwner = async (req, res) => {
  try {
    const shops = await Shop.findAll({
      where: { ownerId: req.profile.id }
    });
    res.json(shops);
  } catch (err) {
    return res.status(400).json({
      error: err.message
    });
  }
};

export const list = async (req, res) => {
  try {
    const shops = await Shop.findAll();
    res.json(shops);
  } catch (err) {
    return res.status(400).json({
      error: err.message
    });
  }
};

export const shopByID = async (req, res, next, id) => {
  try {
    const shop = await Shop.findByPk(id);
    if (!shop) {
      return res.status(400).json({
        error: 'Shop not found'
      });
    }
    req.shop = shop;
    next();
  } catch (err) {
    return res.status(400).json({
      error: 'Could not retrieve shop'
    });
  }
};

export const read = (req, res) => {
  return res.json(req.shop);
};

export const update = async (req, res) => {
  try {
    const shop = req.shop;
    await shop.update(req.body);
    res.json(shop);
  } catch (err) {
    return res.status(400).json({
      error: err.message
    });
  }
};

export const remove = async (req, res) => {
  try {
    const shop = req.shop;
    await shop.destroy();
    res.json(shop);
  } catch (err) {
    return res.status(400).json({
      error: err.message
    });
  }
};
