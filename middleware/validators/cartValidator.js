const { body, param } = require('express-validator');
const validateResult = require('../validateResult');

const addItemValidator = [
  body('userId').isMongoId().withMessage('Invalid user id'),
  body('productId').isMongoId().withMessage('Invalid product id'),
  body('quantity').optional().isInt({ min: 1 }).withMessage('Quantity must be at least 1'),
  validateResult,
];

const updateItemValidator = [
  param('userId').isMongoId().withMessage('Invalid user id'),
  param('itemId').isMongoId().withMessage('Invalid item id'),
  body('quantity').isInt({ min: 1 }).withMessage('Quantity must be at least 1'),
  validateResult,
];

const paramsValidator = [param('userId').isMongoId().withMessage('Invalid user id'), validateResult];

const itemParamsValidator = [
  param('userId').isMongoId().withMessage('Invalid user id'),
  param('itemId').isMongoId().withMessage('Invalid item id'),
  validateResult,
];

module.exports = {
  addItemValidator,
  updateItemValidator,
  paramsValidator,
  itemParamsValidator,
};
