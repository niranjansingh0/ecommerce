const scoreProduct = (baseProduct, candidate) => {
  let score = 0;

  if (candidate.category === baseProduct.category) score += 4;
  if (candidate.brand === baseProduct.brand) score += 2;
  if (candidate.tags?.some((tag) => baseProduct.tags?.includes(tag))) score += 3;

  const basePrice = baseProduct.discountPrice || baseProduct.price;
  const candidatePrice = candidate.discountPrice || candidate.price;
  const priceGap = Math.abs(basePrice - candidatePrice);

  if (priceGap < 1000) score += 2;
  if (candidate.rating >= 4) score += 1;

  return score;
};

const recommendProducts = (product, products) =>
  products
    .filter((candidate) => candidate._id.toString() !== product._id.toString())
    .map((candidate) => ({ candidate, score: scoreProduct(product, candidate) }))
    .sort((left, right) => right.score - left.score)
    .slice(0, 6)
    .map((entry) => entry.candidate);

module.exports = { recommendProducts };
