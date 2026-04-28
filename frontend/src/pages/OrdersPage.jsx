import { Helmet } from "react-helmet-async";
import { useEffect, useState } from "react";
import EmptyState from "../components/common/EmptyState";
import Loader from "../components/common/Loader";
import api from "../utils/api";
import { formatCurrency, formatDate } from "../utils/format";

export default function OrdersPage() {
  const [orders, setOrders] = useState(null);

  useEffect(() => {
    api.get("/orders/mine").then(({ data }) => setOrders(data));
  }, []);

  if (!orders) return <Loader label="Loading orders..." />;

  return (
    <>
      <Helmet>
        <title>Order History | MERN Market</title>
      </Helmet>
      <div className="page-shell">
        <div className="mb-8">
          <h1 className="heading-display text-4xl font-bold">Order history</h1>
          <p className="mt-3 text-sm text-[var(--text-soft)]">Every placed order, payment state, and delivery milestone in one view.</p>
        </div>

        {orders.length === 0 ? (
          <EmptyState title="No orders yet" body="Your placed orders will show up here once checkout is complete." />
        ) : (
          <div className="space-y-5">
            {orders.map((order) => (
              <div key={order._id} className="panel rounded-3xl p-6 shadow-soft">
                <div className="grid gap-4 md:grid-cols-4">
                  <div>
                    <p className="text-xs uppercase tracking-wide text-[var(--text-soft)]">Order ID</p>
                    <p className="mt-2 text-sm font-semibold">{order._id.slice(-8).toUpperCase()}</p>
                  </div>
                  <div>
                    <p className="text-xs uppercase tracking-wide text-[var(--text-soft)]">Placed on</p>
                    <p className="mt-2 text-sm font-semibold">{formatDate(order.createdAt)}</p>
                  </div>
                  <div>
                    <p className="text-xs uppercase tracking-wide text-[var(--text-soft)]">Total</p>
                    <p className="mt-2 text-sm font-semibold">{formatCurrency(order.totalPrice)}</p>
                  </div>
                  <div>
                    <p className="text-xs uppercase tracking-wide text-[var(--text-soft)]">Status</p>
                    <span className="mt-2 inline-flex rounded-full bg-[var(--bg-muted)] px-3 py-1 text-sm font-semibold capitalize">
                      {order.status}
                    </span>
                  </div>
                </div>

                <div className="mt-5 space-y-2 border-t border-[var(--line)] pt-5 text-sm text-[var(--text-soft)]">
                  {order.orderItems.map((item) => (
                    <div key={item.product} className="flex items-center justify-between gap-3">
                      <span>
                        {item.name} x {item.quantity}
                      </span>
                      <span>{formatCurrency(item.price * item.quantity)}</span>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </>
  );
}
