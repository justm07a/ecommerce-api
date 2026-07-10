const express = require('express');
const {
  createCategory,
  getCategories,
  getCategory,
  updateCategory,
  deleteCategory,
} = require('../controllers/categoryController');
const {
  createCategoryValidator,
  idValidator,
  updateCategoryValidator,
} = require('../middleware/validators/categoryValidator');

const router = express.Router();

router.route('/').get(getCategories).post(createCategoryValidator, createCategory);

router
  .route('/:id')
  .get(idValidator, getCategory)
  .put(updateCategoryValidator, updateCategory)
  .delete(idValidator, deleteCategory);

module.exports = router;
