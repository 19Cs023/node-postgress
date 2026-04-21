import express from 'express';
import { create, listByOwner, list, shopByID, read, update, remove } from '../controllers/shop.controller.js';
import { userByID } from '../controllers/user.controller.js';

const router = express.Router();

router.route('/api/shops')
  .get(list);

router.route('/api/shops/by/:userId')
  .post(create)
  .get(listByOwner);

router.route('/api/shops/:shopId')
  .get(read)
  .put(update)
  .delete(remove);

router.param('shopId', shopByID);
router.param('userId', userByID);

export default router;
