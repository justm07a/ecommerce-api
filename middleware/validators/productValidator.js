const { body, param } = require('express-validator');
const validateResult = require('../validateResult');

const createProductValidator = [
  body('name')
    .notEmpty()
    .withMessage('Product name is required')
    .isLength({ min: 3, max: 100 })
    .withMessage('Product name must be between 3 and 100 characters'),
  body('description')
    .notEmpty()
    .withMessage('Product description is required')
    .isLength({ min: 10 })
    .withMessage('Description must be at least 10 characters'),
  body('price')
    .notEmpty()
    .withMessage('Product price is required')
    .isFloat({ min: 0 })
    .withMessage('Price must be a positive number'),
  body('stock')
    .notEmpty()
    .withMessage('Product stock is required')
    .isInt({ min: 0 })
    .withMessage('Stock must be a non-negative integer'),
  body('category').isMongoId().withMessage('Invalid category id'),
  validateResult,
];

const idValidator = [param('id').isMongoId().withMessage('Invalid product id'), validateResult];

const updateProductValidator = [
  param('id').isMongoId().withMessage('Invalid product id'),
  body('name')
    .optional()
    .isLength({ min: 3, max: 100 })
    .withMessage('Product name must be between 3 and 100 characters'),
  body('price').optional().isFloat({ min: 0 }).withMessage('Price must be a positive number'),
  body('stock').optional().isInt({ min: 0 }).withMessage('Stock must be a non-negative integer'),
  body('category').optional().isMongoId().withMessage('Invalid category id'),
  validateResult,
];

module.exports = { createProductValidator, idValidator, updateProductValidator };
