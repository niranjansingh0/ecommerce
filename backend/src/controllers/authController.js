const asyncHandler = require("express-async-handler");
const User = require("../models/User");
const Product = require("../models/Product");
const generateToken = require("../utils/generateToken");

const buildAuthPayload = (user) => ({
  _id: user._id,
  name: user.name,
  email: user.email,
  avatar: user.avatar,
  isAdmin: user.isAdmin,
  wishlist: user.wishlist,
  cart: user.cart,
  addresses: user.addresses,
  token: generateToken(user._id),
});

const registerUser = asyncHandler(async (req, res) => {
  const { name, email, password } = req.body;

  if (!name || !email || !password) {
    res.status(400);
    throw new Error("Name, email, and password are required");
  }

  const exists = await User.findOne({ email });
  if (exists) {
    res.status(409);
    throw new Error("Email already in use");
  }

  const user = await User.create({ name, email, password });
  res.status(201).json(buildAuthPayload(user));
});

const loginUser = asyncHandler(async (req, res) => {
  const { email, password } = req.body;
  const user = await User.findOne({ email }).select("+password");

  if (!user || !(await user.matchPassword(password))) {
    res.status(401);
    throw new Error("Invalid email or password");
  }

  res.json(buildAuthPayload(user));
});

const getProfile = asyncHandler(async (req, res) => {
  const user = await User.findById(req.user._id)
    .populate("wishlist", "name slug price discountPrice images rating")
    .populate("cart.product", "name slug price discountPrice images countInStock");

  res.json(user);
});

const updateProfile = asyncHandler(async (req, res) => {
  const user = await User.findById(req.user._id);
  const { name, avatar, addresses } = req.body;

  if (name) user.name = name;
  if (avatar) user.avatar = avatar;
  if (Array.isArray(addresses)) user.addresses = addresses;
  if (req.body.password) user.password = req.body.password;

  const updated = await user.save();
  res.json(buildAuthPayload(updated));
});

const toggleWishlist = asyncHandler(async (req, res) => {
  const { productId } = req.body;
  const user = await User.findById(req.user._id);

  if (!productId) {
    res.status(400);
    throw new Error("Product is required");
  }

  const exists = user.wishlist.some((id) => id.toString() === productId);
  user.wishlist = exists
    ? user.wishlist.filter((id) => id.toString() !== productId)
    : [...user.wishlist, productId];

  await user.save();
  const wishlist = await Product.find({ _id: { $in: user.wishlist } }).select(
    "name slug price discountPrice images rating"
  );
  res.json(wishlist);
});

const syncCart = asyncHandler(async (req, res) => {
  const { cart } = req.body;
  const user = await User.findById(req.user._id);

  user.cart = Array.isArray(cart) ? cart : [];
  await user.save();

  const populated = await User.findById(req.user._id).populate(
    "cart.product",
    "name slug price discountPrice images countInStock"
  );

  res.json(populated.cart);
});

module.exports = {
  registerUser,
  loginUser,
  getProfile,
  updateProfile,
  toggleWishlist,
  syncCart,
};
