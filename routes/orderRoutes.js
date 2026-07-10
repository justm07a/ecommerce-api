const express = require('express');
const {
  createOrder,
  getUserOrders,
  getOrder,
  updateOrderStatus,
} = require('../controllers/orderController');
const {
  createOrderValidator,
  idValidator,
  userIdValidator,
  updateStatusValidator,
} = require('../middleware/validators/orderValidator');

const router = express.Router();

router.post('/', createOrderValidator, createOrder);
router.get('/user/:userId', userIdValidator, getUserOrders);
router.get('/:id', idValidator, getOrder);
router.put('/:id/status', updateStatusValidator, updateOrderStatus);

module.exports = router;
