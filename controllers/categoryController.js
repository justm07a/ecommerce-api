const Category = require('../models/categoryModel');
const asyncHandler = require('../middleware/asyncHandler');
const { ApiError } = require('../middleware/errorMiddleware');

exports.createCategory = asyncHandler(async (req, res, next) => {
  const category = await Category.create(req.body);
  res.status(201).json({ status: 'success', data: category });
});

exports.getCategories = asyncHandler(async (req, res, next) => {
  const page = parseInt(req.query.page, 10) || 1;
  const limit = parseInt(req.query.limit, 10) || 20;
  const skip = (page - 1) * limit;

  const [categories, total] = await Promise.all([
    Category.find().skip(skip).limit(limit).sort('-createdAt'),
    Category.countDocuments(),
  ]);

  res.status(200).json({
    status: 'success',
    results: categories.length,
    total,
    page,
    data: categories,
  });
});

exports.getCategory = asyncHandler(async (req, res, next) => {
  const category = await Category.findById(req.params.id);
  if (!category) {
    return next(new ApiError('Category not found with id: ' + req.params.id, 404));
  }
  res.status(200).json({ status: 'success', data: category });
});

exports.updateCategory = asyncHandler(async (req, res, next) => {
  const category = await Category.findByIdAndUpdate(req.params.id, req.body, {
    new: true,
    runValidators: true,
  });
  if (!category) {
    return next(new ApiError('Category not found with id: ' + req.params.id, 404));
  }
  res.status(200).json({ status: 'success', data: category });
});

exports.deleteCategory = asyncHandler(async (req, res, next) => {
  const category = await Category.findByIdAndDelete(req.params.id);
  if (!category) {
    return next(new ApiError('Category not found with id: ' + req.params.id, 404));
  }
  res.status(204).send();
});
