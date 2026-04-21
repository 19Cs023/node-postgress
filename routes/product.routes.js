import express from 'express';
import { create, listByShop, list, productByID, read, update, remove } from '../controllers/product.controller.js';
import { shopByID } from '../controllers/shop.controller.js';

const router = express.Router();

router.route('/api/products')
  .get(list);

router.route('/api/products/by/:shopId')
  .post(create)
  .get(listByShop);

router.route('/api/products/:productId')
  .get(read)
  .put(update)
  .delete(remove);

router.param('productId', productByID);
router.param('shopId', shopByID);

export default router;
