import { Heart, ShoppingCart } from "lucide-react";
import { Link } from "react-router-dom";
import { useShop } from "../../context/ShopContext";
import { calculateDiscountPercent, formatCurrency } from "../../utils/format";
import RatingStars from "./RatingStars";

export default function ProductCard({ product }) {
  const { addToCart, toggleWishlist, wishlist } = useShop();
  const discount = calculateDiscountPercent(product.price, product.discountPrice);
  const isWishlisted = wishlist.some((item) => (item._id || item) === product._id);

  return (
    <article className="animate-rise overflow-hidden rounded-3xl border border-[var(--line)] bg-[var(--bg-elevated)] shadow-soft">
      <Link to={`/products/${product.slug}`} className="block aspect-[4/3] overflow-hidden bg-[var(--bg-muted)]">
        <img
          src={product.images?.[0]?.url}
          alt={product.images?.[0]?.alt || product.name}
          className="h-full w-full object-cover transition duration-500 hover:scale-105"
        />
      </Link>
      <div className="space-y-4 p-5">
        <div className="flex items-start justify-between gap-3">
          <div>
            <p className="text-xs font-semibold uppercase tracking-wide text-[var(--accent)]">{product.category}</p>
            <Link to={`/products/${product.slug}`} className="mt-1 block text-lg font-bold">
              {product.name}
            </Link>
          </div>
          <button
            type="button"
            className={`rounded-xl border p-2 ${isWishlisted ? "border-pine bg-pine/10 text-pine" : "border-[var(--line)]"}`}
            onClick={() => toggleWishlist(product._id)}
          >
            <Heart size={16} className={isWishlisted ? "fill-current" : ""} />
          </button>
        </div>

        <div className="flex items-center gap-2">
          <RatingStars rating={product.rating} />
          <span className="text-sm text-[var(--text-soft)]">({product.numReviews})</span>
        </div>

        <div className="flex items-end gap-2">
          <span className="text-xl font-extrabold">{formatCurrency(product.discountPrice || product.price)}</span>
          {product.discountPrice && (
            <>
              <span className="text-sm text-slate-400 line-through">{formatCurrency(product.price)}</span>
              <span className="rounded-full bg-emerald-500/10 px-2 py-1 text-xs font-bold text-emerald-600">
                {discount}% off
              </span>
            </>
          )}
        </div>

        <button type="button" className="btn-primary w-full" onClick={() => addToCart(product)}>
          <ShoppingCart size={16} className="mr-2" />
          Add to Cart
        </button>
      </div>
    </article>
  );
}
