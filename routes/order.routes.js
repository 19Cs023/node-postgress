import express from 'express';
import { create, listByUser, orderByID, read, listByShop, getStatusValues, update } from '../controllers/order.controller.js';
import { userByID } from '../controllers/user.controller.js';
import { shopByID } from '../controllers/shop.controller.js';

const router = express.Router();

router.route('/api/orders/user/:userId')
  .post(create)
  .get(listByUser);

router.route('/api/orders/shop/:shopId')
  .get(listByShop);

router.route('/api/orders/status_values')
  .get(getStatusValues);

router.route('/api/orders/:orderId/status')
  .put(update);

router.route('/api/orders/:orderId')
  .get(read);

router.param('userId', userByID);
router.param('shopId', shopByID);
router.param('orderId', orderByID);

export default router;
