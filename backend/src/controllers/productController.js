const asyncHandler = require("express-async-handler");
const Product = require("../models/Product");
const Review = require("../models/Review");
const { recommendProducts } = require("../utils/recommendations");

const buildProductQuery = (query) => {
  const filters = {};

  if (query.search) {
    filters.$or = [
      { name: { $regex: query.search, $options: "i" } },
      { brand: { $regex: query.search, $options: "i" } },
      { category: { $regex: query.search, $options: "i" } },
    ];
  }
  if (query.category) filters.category = query.category;
  if (query.brand) filters.brand = query.brand;
  if (query.minPrice || query.maxPrice) {
    filters.price = {};
    if (query.minPrice) filters.price.$gte = Number(query.minPrice);
    if (query.maxPrice) filters.price.$lte = Number(query.maxPrice);
  }

  return filters;
};

const buildSort = (sortKey) => {
  const sorts = {
    newest: { createdAt: -1 },
    price_asc: { discountPrice: 1, price: 1 },
    price_desc: { discountPrice: -1, price: -1 },
    rating: { rating: -1 },
    name: { name: 1 },
  };

  return sorts[sortKey] || sorts.newest;
};

const getProducts = asyncHandler(async (req, res) => {
  const page = Number(req.query.page || 1);
  const limit = Number(req.query.limit || 8);
  const filters = buildProductQuery(req.query);

  if (req.query.featured === "true") {
    filters.isFeatured = true;
  }

  const [products, total, categories, brands] = await Promise.all([
    Product.find(filters)
      .sort(buildSort(req.query.sort))
      .skip((page - 1) * limit)
      .limit(limit),
    Product.countDocuments(filters),
    Product.distinct("category"),
    Product.distinct("brand"),
  ]);

  res.json({
    products,
    page,
    pages: Math.ceil(total / limit),
    total,
    filters: { categories, brands },
  });
});

const getHomeData = asyncHandler(async (_req, res) => {
  const [featuredProducts, newestProducts, categories] = await Promise.all([
    Product.find({ isFeatured: true }).limit(6),
    Product.find().sort({ createdAt: -1 }).limit(8),
    Product.aggregate([
      {
        $group: {
          _id: "$category",
          count: { $sum: 1 },
          image: { $first: { $arrayElemAt: ["$images.url", 0] } },
        },
      },
      { $project: { _id: 0, name: "$_id", count: 1, image: 1 } },
    ]),
  ]);

  res.json({ featuredProducts, newestProducts, categories });
});

const getProductBySlug = asyncHandler(async (req, res) => {
  const product = await Product.findOne({ slug: req.params.slug });

  if (!product) {
    res.status(404);
    throw new Error("Product not found");
  }

  const [reviews, allProducts] = await Promise.all([
    Review.find({ product: product._id }).populate("user", "name avatar").sort({ createdAt: -1 }),
    Product.find({}),
  ]);

  res.json({
    product,
    reviews,
    recommendations: recommendProducts(product, allProducts),
  });
});

const createProduct = asyncHandler(async (req, res) => {
  const created = await Product.create(req.body);
  res.status(201).json(created);
});

const updateProduct = asyncHandler(async (req, res) => {
  const product = await Product.findById(req.params.id);

  if (!product) {
    res.status(404);
    throw new Error("Product not found");
  }

  Object.assign(product, req.body);
  const updated = await product.save();
  res.json(updated);
});

const deleteProduct = asyncHandler(async (req, res) => {
  const product = await Product.findById(req.params.id);

  if (!product) {
    res.status(404);
    throw new Error("Product not found");
  }

  await product.deleteOne();
  res.json({ message: "Product removed" });
});

const createReview = asyncHandler(async (req, res) => {
  const product = await Product.findById(req.params.id);

  if (!product) {
    res.status(404);
    throw new Error("Product not found");
  }

  const existing = await Review.findOne({
    user: req.user._id,
    product: product._id,
  });

  if (existing) {
    res.status(400);
    throw new Error("You already reviewed this product");
  }

  const review = await Review.create({
    user: req.user._id,
    product: product._id,
    rating: Number(req.body.rating),
    title: req.body.title,
    comment: req.body.comment,
    verifiedPurchase: true,
  });

  const reviews = await Review.find({ product: product._id });
  product.numReviews = reviews.length;
  product.rating =
    reviews.reduce((sum, item) => sum + item.rating, 0) / Math.max(reviews.length, 1);
  await product.save();

  res.status(201).json(review);
});

module.exports = {
  getProducts,
  getHomeData,
  getProductBySlug,
  createProduct,
  updateProduct,
  deleteProduct,
  createReview,
};
