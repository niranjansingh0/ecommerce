import { Heart, ShieldCheck, ShoppingCart, Truck } from "lucide-react";
import { Helmet } from "react-helmet-async";
import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import toast from "react-hot-toast";
import Loader from "../components/common/Loader";
import ProductCard from "../components/product/ProductCard";
import RatingStars from "../components/product/RatingStars";
import { useAuth } from "../context/AuthContext";
import { useShop } from "../context/ShopContext";
import api from "../utils/api";
import { calculateDiscountPercent, formatCurrency, formatDate } from "../utils/format";

export default function ProductDetailsPage() {
  const { slug } = useParams();
  const { user } = useAuth();
  const { addToCart, toggleWishlist, wishlist } = useShop();
  const [data, setData] = useState(null);
  const [selectedImage, setSelectedImage] = useState("");
  const [quantity, setQuantity] = useState(1);
  const [reviewForm, setReviewForm] = useState({ rating: 5, title: "", comment: "" });
  const [submittingReview, setSubmittingReview] = useState(false);

  useEffect(() => {
    api.get(`/products/${slug}`).then(({ data: response }) => {
      setData(response);
      setSelectedImage(response.product.images?.[0]?.url);
    });
  }, [slug]);

  if (!data) return <Loader label="Loading product..." />;

  const { product, reviews, recommendations } = data;
  const discount = calculateDiscountPercent(product.price, product.discountPrice);
  const isWishlisted = wishlist.some((item) => (item._id || item) === product._id);

  const submitReview = async (event) => {
    event.preventDefault();
    if (!user) {
      toast.error("Please login to review");
      return;
    }

    setSubmittingReview(true);
    try {
      await api.post(`/products/${product._id}/reviews`, reviewForm);
      toast.success("Review posted");
      const { data: refreshed } = await api.get(`/products/${slug}`);
      setData(refreshed);
      setReviewForm({ rating: 5, title: "", comment: "" });
    } catch (error) {
      toast.error(error.response?.data?.message || "Unable to post review");
    } finally {
      setSubmittingReview(false);
    }
  };

  return (
    <>
      <Helmet>
        <title>{product.name} | MERN Market</title>
      </Helmet>
      <div className="page-shell">
        <div className="grid gap-10 lg:grid-cols-[1.1fr_0.9fr]">
          <div className="space-y-5">
            <div className="overflow-hidden rounded-[32px] border border-[var(--line)] bg-[var(--bg-elevated)] shadow-soft">
              <img src={selectedImage} alt={product.name} className="aspect-square w-full object-cover" />
            </div>
            <div className="grid grid-cols-4 gap-3">
              {product.images?.map((image) => (
                <button
                  key={image.url}
                  type="button"
                  onClick={() => setSelectedImage(image.url)}
                  className={`overflow-hidden rounded-2xl border ${selectedImage === image.url ? "border-[var(--brand)]" : "border-[var(--line)]"}`}
                >
                  <img src={image.url} alt={image.alt} className="aspect-square w-full object-cover" />
                </button>
              ))}
            </div>
          </div>

          <div className="space-y-6">
            <div>
              <p className="text-sm font-semibold uppercase tracking-wide text-[var(--accent)]">
                {product.brand} / {product.category}
              </p>
              <h1 className="heading-display mt-3 text-4xl font-bold">{product.name}</h1>
            </div>

            <div className="flex items-center gap-3">
              <RatingStars rating={product.rating} />
              <span className="text-sm text-[var(--text-soft)]">
                {product.rating.toFixed(1)} rating · {product.numReviews} reviews
              </span>
            </div>

            <div className="rounded-3xl bg-[var(--bg-muted)] p-5">
              <div className="flex flex-wrap items-end gap-3">
                <span className="text-4xl font-extrabold">{formatCurrency(product.discountPrice || product.price)}</span>
                {product.discountPrice && (
                  <>
                    <span className="text-lg text-slate-400 line-through">{formatCurrency(product.price)}</span>
                    <span className="rounded-full bg-emerald-500/10 px-3 py-1 text-sm font-bold text-emerald-600">
                      Save {discount}%
                    </span>
                  </>
                )}
              </div>
              <p className="mt-3 text-sm text-[var(--text-soft)]">{product.description}</p>
            </div>

            <div className="grid gap-3 rounded-3xl border border-[var(--line)] p-5">
              <div className="flex items-center gap-3 text-sm text-[var(--text-soft)]">
                <Truck size={16} className="text-[var(--brand)]" />
                Free shipping on orders above INR 2,500
              </div>
              <div className="flex items-center gap-3 text-sm text-[var(--text-soft)]">
                <ShieldCheck size={16} className="text-[var(--accent)]" />
                Secure checkout with Razorpay and COD
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-4">
              <div className="flex items-center rounded-2xl border border-[var(--line)]">
                <button type="button" className="px-4 py-3" onClick={() => setQuantity((value) => Math.max(1, value - 1))}>
                  -
                </button>
                <span className="min-w-12 text-center">{quantity}</span>
                <button
                  type="button"
                  className="px-4 py-3"
                  onClick={() => setQuantity((value) => Math.min(product.countInStock, value + 1))}
                >
                  +
                </button>
              </div>
              <button type="button" className="btn-primary" onClick={() => addToCart(product, quantity)}>
                <ShoppingCart size={16} className="mr-2" />
                Add to cart
              </button>
              <button type="button" className="btn-secondary" onClick={() => toggleWishlist(product._id)}>
                <Heart size={16} className={`mr-2 ${isWishlisted ? "fill-current" : ""}`} />
                Wishlist
              </button>
            </div>

            <div className="grid gap-3 rounded-3xl border border-[var(--line)] p-5">
              <h3 className="font-bold">Highlights</h3>
              {product.features?.map((feature) => (
                <div key={feature} className="text-sm text-[var(--text-soft)]">
                  {feature}
                </div>
              ))}
            </div>
          </div>
        </div>

        <section className="mt-16 grid gap-10 lg:grid-cols-[0.8fr_1.2fr]">
          <div className="panel rounded-3xl p-6 shadow-soft">
            <h2 className="heading-display text-2xl font-bold">Specifications</h2>
            <div className="mt-5 space-y-4">
              {Object.entries(product.specifications || {}).map(([key, value]) => (
                <div key={key} className="flex items-center justify-between gap-4 border-b border-[var(--line)] pb-3 text-sm">
                  <span className="font-medium">{key}</span>
                  <span className="text-[var(--text-soft)]">{value}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="space-y-6">
            <div className="panel rounded-3xl p-6 shadow-soft">
              <div className="flex items-center justify-between">
                <h2 className="heading-display text-2xl font-bold">Ratings & reviews</h2>
                <span className="rounded-full bg-[var(--bg-muted)] px-3 py-1 text-sm font-semibold">
                  {reviews.length} reviews
                </span>
              </div>
              <div className="mt-6 space-y-5">
                {reviews.map((review) => (
                  <div key={review._id} className="rounded-2xl border border-[var(--line)] p-4">
                    <div className="flex items-center justify-between gap-3">
                      <div>
                        <p className="font-semibold">{review.user?.name}</p>
                        <p className="text-xs text-[var(--text-soft)]">{formatDate(review.createdAt)}</p>
                      </div>
                      <RatingStars rating={review.rating} />
                    </div>
                    <p className="mt-3 font-semibold">{review.title}</p>
                    <p className="mt-2 text-sm text-[var(--text-soft)]">{review.comment}</p>
                  </div>
                ))}
              </div>
            </div>

            <form className="panel rounded-3xl p-6 shadow-soft" onSubmit={submitReview}>
              <h3 className="font-bold">Write a review</h3>
              <div className="mt-4 grid gap-4 md:grid-cols-2">
                <div>
                  <label className="mb-2 block text-sm font-medium">Rating</label>
                  <select
                    className="input-base"
                    value={reviewForm.rating}
                    onChange={(event) => setReviewForm((current) => ({ ...current, rating: Number(event.target.value) }))}
                  >
                    {[5, 4, 3, 2, 1].map((value) => (
                      <option key={value} value={value}>
                        {value}
                      </option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="mb-2 block text-sm font-medium">Title</label>
                  <input
                    className="input-base"
                    value={reviewForm.title}
                    onChange={(event) => setReviewForm((current) => ({ ...current, title: event.target.value }))}
                  />
                </div>
                <div className="md:col-span-2">
                  <label className="mb-2 block text-sm font-medium">Comment</label>
                  <textarea
                    className="input-base min-h-[120px]"
                    value={reviewForm.comment}
                    onChange={(event) => setReviewForm((current) => ({ ...current, comment: event.target.value }))}
                    required
                  />
                </div>
                <div className="md:col-span-2">
                  <button className="btn-primary" disabled={submittingReview}>
                    {submittingReview ? "Posting..." : "Submit review"}
                  </button>
                </div>
              </div>
            </form>
          </div>
        </section>

        <section className="mt-16">
          <div className="mb-8 flex items-center justify-between">
            <div>
              <p className="text-sm font-semibold uppercase tracking-wide text-[var(--brand)]">AI Picks</p>
              <h2 className="heading-display mt-2 text-3xl font-bold">Products you are likely to explore next</h2>
            </div>
          </div>
          <div className="grid gap-6 sm:grid-cols-2 xl:grid-cols-3">
            {recommendations.map((item) => (
              <ProductCard key={item._id} product={item} />
            ))}
          </div>
        </section>
      </div>
    </>
  );
}
