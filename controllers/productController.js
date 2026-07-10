const Product = require('../models/productModel');
const Category = require('../models/categoryModel');
const asyncHandler = require('../middleware/asyncHandler');
const { ApiError } = require('../middleware/errorMiddleware');

exports.createProduct = asyncHandler(async (req, res, next) => {
  const category = await Category.findById(req.body.category);
  if (!category) {
    return next(new ApiError('Category not found with id: ' + req.body.category, 404));
  }
  const product = await Product.create(req.body);
  res.status(201).json({ status: 'success', data: product });
});

exports.getProducts = asyncHandler(async (req, res, next) => {
  const page = parseInt(req.query.page, 10) || 1;
  const limit = parseInt(req.query.limit, 10) || 20;
  const skip = (page - 1) * limit;

  const filter = {};
  if (req.query.category) {
    filter.category = req.query.category;
  }
  if (req.query.minPrice || req.query.maxPrice) {
    filter.price = {};
    if (req.query.minPrice) filter.price.$gte = Number(req.query.minPrice);
    if (req.query.maxPrice) filter.price.$lte = Number(req.query.maxPrice);
  }
  if (req.query.keyword) {
    filter.name = { $regex: req.query.keyword, $options: 'i' };
  }

  const [products, total] = await Promise.all([
    Product.find(filter)
      .populate('category', 'name')
      .skip(skip)
      .limit(limit)
      .sort(req.query.sort || '-createdAt'),
    Product.countDocuments(filter),
  ]);

  res.status(200).json({
    status: 'success',
    results: products.length,
    total,
    page,
    data: products,
  });
});

exports.getProduct = asyncHandler(async (req, res, next) => {
  const product = await Product.findById(req.params.id).populate('category', 'name');
  if (!product) {
    return next(new ApiError('Product not found with id: ' + req.params.id, 404));
  }
  res.status(200).json({ status: 'success', data: product });
});

exports.updateProduct = asyncHandler(async (req, res, next) => {
  if (req.body.category) {
    const category = await Category.findById(req.body.category);
    if (!category) {
      return next(new ApiError('Category not found with id: ' + req.body.category, 404));
    }
  }
  const product = await Product.findByIdAndUpdate(req.params.id, req.body, {
    new: true,
    runValidators: true,
  });
  if (!product) {
    return next(new ApiError('Product not found with id: ' + req.params.id, 404));
  }
  res.status(200).json({ status: 'success', data: product });
});

exports.deleteProduct = asyncHandler(async (req, res, next) => {
  const product = await Product.findByIdAndDelete(req.params.id);
  if (!product) {
    return next(new ApiError('Product not found with id: ' + req.params.id, 404));
  }
  res.status(204).send();
});
