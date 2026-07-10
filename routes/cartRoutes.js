const express = require('express');
const {
  getCart,
  addItemToCart,
  updateItemQuantity,
  removeItemFromCart,
  clearCart,
} = require('../controllers/cartController');
const {
  addItemValidator,
  updateItemValidator,
  paramsValidator,
  itemParamsValidator,
} = require('../middleware/validators/cartValidator');

const router = express.Router();

router.post('/', addItemValidator, addItemToCart);
router.get('/:userId', paramsValidator, getCart);
router.delete('/:userId', paramsValidator, clearCart);
router.put('/:userId/item/:itemId', updateItemValidator, updateItemQuantity);
router.delete('/:userId/item/:itemId', itemParamsValidator, removeItemFromCart);

module.exports = router;
