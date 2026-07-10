const { body, param } = require('express-validator');
const validateResult = require('../validateResult');

const createOrderValidator = [body('userId').isMongoId().withMessage('Invalid user id'), validateResult];

const idValidator = [param('id').isMongoId().withMessage('Invalid order id'), validateResult];

const userIdValidator = [param('userId').isMongoId().withMessage('Invalid user id'), validateResult];

const updateStatusValidator = [
  param('id').isMongoId().withMessage('Invalid order id'),
  body('status')
    .isIn(['pending', 'processing', 'shipped', 'delivered', 'cancelled'])
    .withMessage('Invalid order status'),
  validateResult,
];

module.exports = { createOrderValidator, idValidator, userIdValidator, updateStatusValidator };
