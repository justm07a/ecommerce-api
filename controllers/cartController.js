const Cart = require('../models/cartModel');
const Product = require('../models/productModel');
const asyncHandler = require('../middleware/asyncHandler');
const { ApiError } = require('../middleware/errorMiddleware');

const calculateTotalPrice = (items) =>
  items.reduce((total, item) => total + item.price * item.quantity, 0);

exports.getCart = asyncHandler(async (req, res, next) => {
  const { userId } = req.params;
  let cart = await Cart.findOne({ user: userId }).populate(
    'items.product',
    'name price image stock'
  );
  if (!cart) {
    cart = await Cart.create({ user: userId, items: [], totalCartPrice: 0 });
  }
  res.status(200).json({ status: 'success', data: cart });
});

exports.addItemToCart = asyncHandler(async (req, res, next) => {
  const { userId, productId } = req.body;
  const quantity = Number(req.body.quantity) || 1;

  const product = await Product.findById(productId);
  if (!product) {
    return next(new ApiError('Product not found with id: ' + productId, 404));
  }

  let cart = await Cart.findOne({ user: userId });
  if (!cart) {
    cart = await Cart.create({ user: userId, items: [], totalCartPrice: 0 });
  }

  const existingItem = cart.items.find((item) => item.product.toString() === productId);

  if (existingItem) {
    const newQuantity = existingItem.quantity + quantity;
    if (product.stock < newQuantity) {
      return next(new ApiError('Insufficient stock for product: ' + product.name, 400));
    }
    existingItem.quantity = newQuantity;
    existingItem.price = product.price;
  } else {
    if (product.stock < quantity) {
      return next(new ApiError('Insufficient stock for product: ' + product.name, 400));
    }
    cart.items.push({ product: productId, quantity, price: product.price });
  }

  cart.totalCartPrice = calculateTotalPrice(cart.items);
  await cart.save();
  await cart.populate('items.product', 'name price image stock');

  res.status(200).json({ status: 'success', data: cart });
});

exports.updateItemQuantity = asyncHandler(async (req, res, next) => {
  const { userId, itemId } = req.params;
  const { quantity } = req.body;

  const cart = await Cart.findOne({ user: userId });
  if (!cart) {
    return next(new ApiError('Cart not found', 404));
  }

  const item = cart.items.id(itemId);
  if (!item) {
    return next(new ApiError('Item not found in cart', 404));
  }

  const product = await Product.findById(item.product);
  if (!product) {
    return next(new ApiError('Product no longer exists', 404));
  }
  if (product.stock < quantity) {
    return next(new ApiError('Insufficient stock for product: ' + product.name, 400));
  }

  item.quantity = quantity;
  item.price = product.price;
  cart.totalCartPrice = calculateTotalPrice(cart.items);
  await cart.save();
  await cart.populate('items.product', 'name price image stock');

  res.status(200).json({ status: 'success', data: cart });
});

exports.removeItemFromCart = asyncHandler(async (req, res, next) => {
  const { userId, itemId } = req.params;

  const cart = await Cart.findOne({ user: userId });
  if (!cart) {
    return next(new ApiError('Cart not found', 404));
  }

  const item = cart.items.id(itemId);
  if (!item) {
    return next(new ApiError('Item not found in cart', 404));
  }

  item.deleteOne();
  cart.totalCartPrice = calculateTotalPrice(cart.items);
  await cart.save();
  await cart.populate('items.product', 'name price image stock');

  res.status(200).json({ status: 'success', data: cart });
});

exports.clearCart = asyncHandler(async (req, res, next) => {
  const { userId } = req.params;
  const cart = await Cart.findOneAndUpdate(
    { user: userId },
    { items: [], totalCartPrice: 0 },
    { new: true }
  );
  if (!cart) {
    return next(new ApiError('Cart not found', 404));
  }
  res.status(200).json({ status: 'success', data: cart });
});
