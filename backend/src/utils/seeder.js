require("dotenv").config();
const connectDB = require("../config/db");
const User = require("../models/User");
const Product = require("../models/Product");
const Review = require("../models/Review");
const Order = require("../models/Order");
const { users, products } = require("./sampleData");

const seed = async () => {
  await connectDB();
  await Promise.all([
    User.deleteMany(),
    Product.deleteMany(),
    Review.deleteMany(),
    Order.deleteMany(),
  ]);

  const createdUsers = await User.create(users);
  const adminUser = createdUsers[0]._id;
  const createdProducts = await Product.insertMany(products);

  await Review.create(
    createdProducts.slice(0, 3).map((product, index) => ({
      user: adminUser,
      product: product._id,
      rating: 4 + (index % 2),
      title: "Worth buying",
      comment: "Good quality, quick delivery, and matched expectations.",
      verifiedPurchase: true,
    }))
  );

  console.log("Seed data inserted");
  process.exit(0);
};

seed().catch((error) => {
  console.error(error);
  process.exit(1);
});
