const { body, param } = require('express-validator');
const validateResult = require('../validateResult');

const createCategoryValidator = [
  body('name')
    .notEmpty()
    .withMessage('Category name is required')
    .isLength({ min: 2, max: 50 })
    .withMessage('Category name must be between 2 and 50 characters'),
  body('description')
    .optional()
    .isLength({ max: 500 })
    .withMessage('Description must not exceed 500 characters'),
  validateResult,
];

const idValidator = [param('id').isMongoId().withMessage('Invalid category id'), validateResult];

const updateCategoryValidator = [
  param('id').isMongoId().withMessage('Invalid category id'),
  body('name')
    .optional()
    .isLength({ min: 2, max: 50 })
    .withMessage('Category name must be between 2 and 50 characters'),
  body('description')
    .optional()
    .isLength({ max: 500 })
    .withMessage('Description must not exceed 500 characters'),
  validateResult,
];

module.exports = { createCategoryValidator, idValidator, updateCategoryValidator };
