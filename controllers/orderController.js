const Cart = require('../models/cartModel');
const Product = require('../models/productModel');
const Order = require('../models/orderModel');
const asyncHandler = require('../middleware/asyncHandler');
const { ApiError } = require('../middleware/errorMiddleware');

exports.createOrder = asyncHandler(async (req, res, next) => {
  const { userId } = req.body;

  const cart = await Cart.findOne({ user: userId });
  if (!cart || cart.items.length === 0) {
    return next(new ApiError('Cart is empty', 400));
  }

  const orderItems = [];
  let totalOrderPrice = 0;

  for (const item of cart.items) {
    const product = await Product.findById(item.product);
    if (!product) {
      return next(new ApiError('Product not found with id: ' + item.product, 404));
    }
    if (product.stock < item.quantity) {
      return next(new ApiError('Insufficient stock for product: ' + product.name, 400));
    }
    orderItems.push({
      product: product._id,
      quantity: item.quantity,
      price: product.price,
    });
    totalOrderPrice += product.price * item.quantity;
  }

  for (const item of orderItems) {
    await Product.findByIdAndUpdate(item.product, { $inc: { stock: -item.quantity } });
  }

  const order = await Order.create({
    user: userId,
    orderItems,
    totalOrderPrice,
  });

  cart.items = [];
  cart.totalCartPrice = 0;
  await cart.save();

  res.status(201).json({ status: 'success', data: order });
});

exports.getUserOrders = asyncHandler(async (req, res, next) => {
  const { userId } = req.params;
  const orders = await Order.find({ user: userId })
    .populate('orderItems.product', 'name image')
    .sort('-createdAt');
  res.status(200).json({ status: 'success', results: orders.length, data: orders });
});

exports.getOrder = asyncHandler(async (req, res, next) => {
  const order = await Order.findById(req.params.id).populate('orderItems.product', 'name image');
  if (!order) {
    return next(new ApiError('Order not found with id: ' + req.params.id, 404));
  }
  res.status(200).json({ status: 'success', data: order });
});

exports.updateOrderStatus = asyncHandler(async (req, res, next) => {
  const { status } = req.body;
  const update = { status };
  if (status === 'delivered') {
    update.isPaid = true;
    update.paidAt = Date.now();
  }
  const order = await Order.findByIdAndUpdate(req.params.id, update, {
    new: true,
    runValidators: true,
  });
  if (!order) {
    return next(new ApiError('Order not found with id: ' + req.params.id, 404));
  }
  res.status(200).json({ status: 'success', data: order });
});
