import { Helmet } from "react-helmet-async";
import { useEffect, useState } from "react";
import toast from "react-hot-toast";
import { useNavigate } from "react-router-dom";
import Loader from "../components/common/Loader";
import { useAuth } from "../context/AuthContext";
import { useShop } from "../context/ShopContext";
import api from "../utils/api";
import { formatCurrency } from "../utils/format";

const defaultAddress = {
  fullName: "",
  phone: "",
  line1: "",
  line2: "",
  city: "",
  state: "",
  postalCode: "",
  country: "India",
};

export default function CheckoutPage() {
  const { user, updateProfile } = useAuth();
  const { cart, cartSummary, clearCart } = useShop();
  const navigate = useNavigate();
  const [address, setAddress] = useState(defaultAddress);
  const [paymentMethod, setPaymentMethod] = useState("cod");
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (user?.addresses?.[0]) setAddress(user.addresses[0]);

    const script = document.createElement("script");
    script.src = "https://checkout.razorpay.com/v1/checkout.js";
    script.async = true;
    document.body.appendChild(script);
    return () => document.body.removeChild(script);
  }, []);

  if (!cart.length) return <Loader label="Your cart is empty" />;

  const placeOrder = async (event) => {
    event.preventDefault();
    setLoading(true);

    try {
      await updateProfile({ addresses: [address] });
      const { data: order } = await api.post("/orders", {
        orderItems: cart.map((item) => ({
          product: item.product._id,
          name: item.product.name,
          image: item.product.images?.[0]?.url,
          price: item.product.discountPrice || item.product.price,
          quantity: item.quantity,
        })),
        shippingAddress: address,
        paymentMethod,
        ...cartSummary,
      });

      if (paymentMethod === "razorpay") {
        const { data: gatewayOrder } = await api.post("/payments/razorpay/order", {
          amount: cartSummary.totalPrice,
          receipt: String(order._id),
        });

        const razorpay = new window.Razorpay({
          key: import.meta.env.VITE_RAZORPAY_KEY_ID,
          amount: gatewayOrder.amount,
          currency: gatewayOrder.currency,
          name: "MERN Market",
          description: "Order payment",
          order_id: gatewayOrder.id,
          handler: async (response) => {
            await api.post("/payments/razorpay/verify", {
              ...response,
              orderId: order._id,
            });
            clearCart();
            toast.success("Payment successful");
            navigate("/orders");
          },
          prefill: {
            name: address.fullName,
            email: user.email,
            contact: address.phone,
          },
          theme: {
            color: "#f97316",
          },
        });

        razorpay.open();
      } else {
        clearCart();
        toast.success("Order placed successfully");
        navigate("/orders");
      }
    } catch (error) {
      toast.error(error.response?.data?.message || "Checkout failed");
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <Helmet>
        <title>Checkout | MERN Market</title>
      </Helmet>
      <div className="page-shell">
        <div className="mb-8">
          <h1 className="heading-display text-4xl font-bold">Checkout</h1>
          <p className="mt-3 text-sm text-[var(--text-soft)]">Finish delivery details, choose payment, and place the order.</p>
        </div>

        <form className="grid gap-8 lg:grid-cols-[1fr_360px]" onSubmit={placeOrder}>
          <div className="space-y-6">
            <section className="panel rounded-3xl p-6 shadow-soft">
              <h2 className="heading-display text-2xl font-bold">Shipping address</h2>
              <div className="mt-5 grid gap-4 md:grid-cols-2">
                {Object.entries(defaultAddress).map(([key]) => (
                  <div key={key} className={key === "line2" ? "md:col-span-2" : ""}>
                    <label className="mb-2 block text-sm font-medium">
                      {key.replace(/([A-Z])/g, " $1").replace(/^./, (char) => char.toUpperCase())}
                    </label>
                    <input
                      className="input-base"
                      value={address[key]}
                      onChange={(event) => setAddress((current) => ({ ...current, [key]: event.target.value }))}
                      required={key !== "line2"}
                    />
                  </div>
                ))}
              </div>
            </section>

            <section className="panel rounded-3xl p-6 shadow-soft">
              <h2 className="heading-display text-2xl font-bold">Payment method</h2>
              <div className="mt-5 grid gap-4 md:grid-cols-2">
                {[
                  {
                    value: "razorpay",
                    label: "Razorpay",
                    body: "UPI, cards, and net banking",
                  },
                  {
                    value: "cod",
                    label: "Cash on Delivery",
                    body: "Pay on delivery for supported areas",
                  },
                ].map((option) => (
                  <label
                    key={option.value}
                    className={`rounded-2xl border p-5 ${paymentMethod === option.value ? "border-[var(--brand)] bg-[var(--bg-muted)]" : "border-[var(--line)]"}`}
                  >
                    <input
                      type="radio"
                      name="paymentMethod"
                      className="hidden"
                      checked={paymentMethod === option.value}
                      onChange={() => setPaymentMethod(option.value)}
                    />
                    <div className="font-semibold">{option.label}</div>
                    <p className="mt-2 text-sm text-[var(--text-soft)]">{option.body}</p>
                  </label>
                ))}
              </div>
            </section>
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
                <span>{formatCurrency(cartSummary.shippingPrice)}</span>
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
            <button className="btn-primary mt-6 w-full" disabled={loading}>
              {loading ? "Processing..." : paymentMethod === "razorpay" ? "Pay now" : "Place order"}
            </button>
          </aside>
        </form>
      </div>
    </>
  );
}
