import { Order, CartItem } from '../models/index.js';

export const create = async (req, res) => {
  try {
    const orderData = req.body.order;
    const order = await Order.create({
      customer_name: orderData.customer_name,
      customer_email: orderData.customer_email,
      delivery_address: orderData.delivery_address,
      payment_id: orderData.payment_id,
      userId: req.profile.id
    });
    
    // Add cart items to order
    if (orderData.products && orderData.products.length > 0) {
      for (const item of orderData.products) {
        await CartItem.create({
          quantity: item.quantity,
          status: 'Not processed',
          orderId: order.id,
          productId: item.product.id,
          shopId: item.shop.id
        });
      }
    }
    res.status(200).json(order);
  } catch (err) {
    return res.status(400).json({
      error: err.message
    });
  }
};

export const listByUser = async (req, res) => {
  try {
    const orders = await Order.findAll({
      where: { userId: req.profile.id },
      include: [CartItem],
      order: [['createdAt', 'DESC']]
    });
    res.json(orders);
  } catch (err) {
    return res.status(400).json({
      error: err.message
    });
  }
};

export const orderByID = async (req, res, next, id) => {
  try {
    const order = await Order.findByPk(id, {
      include: [CartItem]
    });
    if (!order) {
      return res.status(400).json({
        error: 'Order not found'
      });
    }
    req.order = order;
    next();
  } catch (err) {
    return res.status(400).json({
      error: 'Could not retrieve order'
    });
  }
};

export const read = (req, res) => {
  return res.json(req.order);
};

export const listByShop = async (req, res) => {
  try {
    const cartItems = await CartItem.findAll({
      where: { shopId: req.shop.id },
      include: [{ model: Order }],
      order: [['createdAt', 'DESC']]
    });
    res.json(cartItems);
  } catch (err) {
    return res.status(400).json({
      error: err.message
    });
  }
};

export const getStatusValues = (req, res) => {
  res.json(['Not processed', 'Processing', 'Shipped', 'Delivered', 'Cancelled']);
};

export const update = async (req, res) => {
  try {
    const cartItem = await CartItem.findByPk(req.body.cartItemId);
    await cartItem.update({ status: req.body.status });
    res.json(cartItem);
  } catch (err) {
    return res.status(400).json({
      error: err.message
    });
  }
};
