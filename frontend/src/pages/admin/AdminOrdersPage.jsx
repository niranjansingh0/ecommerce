import { Helmet } from "react-helmet-async";
import { useEffect, useState } from "react";
import toast from "react-hot-toast";
import Loader from "../../components/common/Loader";
import api from "../../utils/api";
import { formatCurrency, formatDate } from "../../utils/format";

export default function AdminOrdersPage() {
  const [orders, setOrders] = useState(null);

  const loadOrders = () => api.get("/admin/orders").then(({ data }) => setOrders(data));

  useEffect(() => {
    loadOrders();
  }, []);

  const updateStatus = async (orderId, status) => {
    try {
      await api.put(`/orders/${orderId}/status`, { status });
      toast.success("Order updated");
      loadOrders();
    } catch (error) {
      toast.error(error.response?.data?.message || "Unable to update order");
    }
  };

  if (!orders) return <Loader label="Loading orders..." />;

  return (
    <>
      <Helmet>
        <title>Admin Orders | MERN Market</title>
      </Helmet>
      <div className="page-shell">
        <div className="mb-8">
          <h1 className="heading-display text-4xl font-bold">Order management</h1>
          <p className="mt-3 text-sm text-[var(--text-soft)]">Monitor payment outcomes, fulfillment steps, and delivery progress.</p>
        </div>
        <div className="space-y-5">
          {orders.map((order) => (
            <div key={order._id} className="panel rounded-3xl p-6 shadow-soft">
              <div className="grid gap-4 lg:grid-cols-[1fr_auto]">
                <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
                  <div>
                    <p className="text-xs uppercase tracking-wide text-[var(--text-soft)]">Customer</p>
                    <p className="mt-2 font-semibold">{order.user?.name}</p>
                  </div>
                  <div>
                    <p className="text-xs uppercase tracking-wide text-[var(--text-soft)]">Date</p>
                    <p className="mt-2 font-semibold">{formatDate(order.createdAt)}</p>
                  </div>
                  <div>
                    <p className="text-xs uppercase tracking-wide text-[var(--text-soft)]">Total</p>
                    <p className="mt-2 font-semibold">{formatCurrency(order.totalPrice)}</p>
                  </div>
                  <div>
                    <p className="text-xs uppercase tracking-wide text-[var(--text-soft)]">Payment</p>
                    <p className="mt-2 font-semibold capitalize">{order.paymentMethod}</p>
                  </div>
                </div>
                <div className="flex flex-wrap gap-2">
                  {["processing", "shipped", "delivered", "cancelled"].map((status) => (
                    <button
                      key={status}
                      type="button"
                      className={`rounded-xl px-4 py-2 text-sm font-semibold ${
                        order.status === status ? "bg-[var(--brand)] text-white" : "border border-[var(--line)]"
                      }`}
                      onClick={() => updateStatus(order._id, status)}
                    >
                      {status}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </>
  );
}
