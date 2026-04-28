import { ArrowRight, Trash2 } from "lucide-react";
import { Helmet } from "react-helmet-async";
import { Link, useNavigate } from "react-router-dom";
import EmptyState from "../components/common/EmptyState";
import { useShop } from "../context/ShopContext";
import { formatCurrency } from "../utils/format";

export default function CartPage() {
  const { cart, updateCartQuantity, removeFromCart, cartSummary } = useShop();
  const navigate = useNavigate();

  return (
    <>
      <Helmet>
        <title>Your Cart | MERN Market</title>
      </Helmet>
      <div className="page-shell">
        <div className="mb-8">
          <h1 className="heading-display text-4xl font-bold">Shopping cart</h1>
          <p className="mt-3 text-sm text-[var(--text-soft)]">Review quantities, trim extras, and move to checkout when ready.</p>
        </div>

        {cart.length === 0 ? (
          <EmptyState
            title="Your cart is empty"
            body="Add a few products to unlock checkout and order tracking."
            action={
              <Link to="/products" className="btn-primary">
                Start shopping
              </Link>
            }
          />
        ) : (
          <div className="grid gap-8 lg:grid-cols-[1fr_360px]">
            <div className="space-y-4">
              {cart.map((item) => (
                <div
                  key={item.product._id || item.product}
                  className="panel grid gap-4 rounded-3xl p-5 shadow-soft sm:grid-cols-[120px_1fr_auto]"
                >
                  <img
                    src={item.product.images?.[0]?.url}
                    alt={item.product.name}
                    className="aspect-square h-28 w-28 rounded-2xl object-cover"
                  />
                  <div>
                    <Link to={`/products/${item.product.slug}`} className="text-lg font-bold">
                      {item.product.name}
                    </Link>
                    <p className="mt-2 text-sm text-[var(--text-soft)]">
                      {formatCurrency(item.product.discountPrice || item.product.price)}
                    </p>
                    <div className="mt-4 flex items-center gap-3">
                      <select
                        className="input-base max-w-24"
                        value={item.quantity}
                        onChange={(event) => updateCartQuantity(item.product._id, Number(event.target.value))}
                      >
                        {Array.from({ length: item.product.countInStock || 10 }, (_, index) => index + 1).map((qty) => (
                          <option key={qty} value={qty}>
                            {qty}
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>
                  <button
                    type="button"
                    className="self-start rounded-xl border border-[var(--line)] p-3 text-rose-500"
                    onClick={() => removeFromCart(item.product._id)}
                  >
                    <Trash2 size={18} />
                  </button>
                </div>
              ))}
            </div>

            <aside className="panel rounded-3xl p-6 shadow-soft">
              <h2 className="heading-display text-2xl font-bold">Order summary</h2>
              <div className="mt-6 space-y-4 text-sm">
                <div className="flex items-center justify-between">
                  <span>Items</span>
                  <span>{formatCurrency(cartSummary.itemsPrice)}</span>
                </div>
                <div className="flex items-center justify-between">
                  <span>Shipping</span>
                  <span>{cartSummary.shippingPrice === 0 ? "Free" : formatCurrency(cartSummary.shippingPrice)}</span>
                </div>
                <div className="flex items-center justify-between">
                  <span>Tax</span>
                  <span>{formatCurrency(cartSummary.taxPrice)}</span>
                </div>
                <div className="flex items-center justify-between border-t border-[var(--line)] pt-4 text-lg font-bold">
                  <span>Total</span>
                  <span>{formatCurrency(cartSummary.totalPrice)}</span>
                </div>
              </div>
              <button className="btn-primary mt-6 w-full" onClick={() => navigate("/checkout")}>
                Continue to checkout
                <ArrowRight size={16} className="ml-2" />
              </button>
            </aside>
          </div>
        )}
      </div>
    </>
  );
}
