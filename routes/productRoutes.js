const express = require('express');
const {
  createProduct,
  getProducts,
  getProduct,
  updateProduct,
  deleteProduct,
} = require('../controllers/productController');
const {
  createProductValidator,
  idValidator,
  updateProductValidator,
} = require('../middleware/validators/productValidator');

const router = express.Router();

router.route('/').get(getProducts).post(createProductValidator, createProduct);

router
  .route('/:id')
  .get(idValidator, getProduct)
  .put(updateProductValidator, updateProduct)
  .delete(idValidator, deleteProduct);

module.exports = router;
