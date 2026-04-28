const crypto = require("crypto");
const asyncHandler = require("express-async-handler");
const Razorpay = require("razorpay");
const Order = require("../models/Order");
const User = require("../models/User");
const { sendOrderConfirmation } = require("../utils/mailer");

const getRazorpayClient = () => {
  if (!process.env.RAZORPAY_KEY_ID || !process.env.RAZORPAY_KEY_SECRET) {
    return null;
  }

  return new Razorpay({
    key_id: process.env.RAZORPAY_KEY_ID,
    key_secret: process.env.RAZORPAY_KEY_SECRET,
  });
};

const createRazorpayOrder = asyncHandler(async (req, res) => {
  const { amount, currency = "INR", receipt } = req.body;
  const client = getRazorpayClient();

  if (!client) {
    res.status(400);
    throw new Error("Razorpay keys are not configured");
  }

  const order = await client.orders.create({
    amount: Math.round(Number(amount) * 100),
    currency,
    receipt,
  });

  res.json(order);
});

const verifyRazorpayPayment = asyncHandler(async (req, res) => {
  const {
    razorpay_order_id: razorpayOrderId,
    razorpay_payment_id: razorpayPaymentId,
    razorpay_signature: razorpaySignature,
    orderId,
  } = req.body;

  const digest = crypto
    .createHmac("sha256", process.env.RAZORPAY_KEY_SECRET)
    .update(`${razorpayOrderId}|${razorpayPaymentId}`)
    .digest("hex");

  if (digest !== razorpaySignature) {
    res.status(400);
    throw new Error("Payment verification failed");
  }

  const order = await Order.findById(orderId);
  if (!order) {
    res.status(404);
    throw new Error("Order not found");
  }

  order.isPaid = true;
  order.paidAt = new Date();
  order.status = "paid";
  order.paymentResult = {
    id: razorpayPaymentId,
    status: "paid",
    updateTime: new Date().toISOString(),
    signature: razorpaySignature,
    provider: "razorpay",
  };

  await order.save();
  const user = await User.findById(order.user);
  await sendOrderConfirmation({ to: user.email, order });
  res.json(order);
});

module.exports = {
  createRazorpayOrder,
  verifyRazorpayPayment,
};
