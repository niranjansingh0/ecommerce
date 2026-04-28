import { Helmet } from "react-helmet-async";
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import Loader from "../../components/common/Loader";
import api from "../../utils/api";
import { formatCurrency, formatDate } from "../../utils/format";

export default function AdminDashboardPage() {
  const [data, setData] = useState(null);

  useEffect(() => {
    api.get("/admin/stats").then(({ data: response }) => setData(response));
  }, []);

  if (!data) return <Loader label="Loading dashboard..." />;

  const tiles = [
    ["Revenue", formatCurrency(data.metrics.revenue)],
    ["Orders", data.metrics.orders],
    ["Products", data.metrics.products],
    ["Users", data.metrics.users],
  ];

  return (
    <>
      <Helmet>
        <title>Admin Dashboard | MERN Market</title>
      </Helmet>
      <div className="page-shell">
        <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="text-sm font-semibold uppercase tracking-wide text-[var(--brand)]">Admin</p>
            <h1 className="heading-display mt-3 text-4xl font-bold">Store control center</h1>
          </div>
          <div className="flex gap-3">
            <Link to="/admin/products" className="btn-secondary">
              Manage products
            </Link>
            <Link to="/admin/orders" className="btn-primary">
              Review orders
            </Link>
          </div>
        </div>

        <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-4">
          {tiles.map(([label, value]) => (
            <div key={label} className="panel rounded-3xl p-6 shadow-soft">
              <p className="text-sm text-[var(--text-soft)]">{label}</p>
              <p className="heading-display mt-4 text-3xl font-bold">{value}</p>
            </div>
          ))}
        </div>

        <section className="panel mt-8 rounded-3xl p-6 shadow-soft">
          <h2 className="heading-display text-2xl font-bold">Recent orders</h2>
          <div className="mt-5 overflow-x-auto">
            <table className="min-w-full text-left text-sm">
              <thead className="text-[var(--text-soft)]">
                <tr>
                  <th className="pb-3">Customer</th>
                  <th className="pb-3">Date</th>
                  <th className="pb-3">Total</th>
                  <th className="pb-3">Status</th>
                </tr>
              </thead>
              <tbody>
                {data.recentOrders.map((order) => (
                  <tr key={order._id} className="border-t border-[var(--line)]">
                    <td className="py-4">{order.user?.name}</td>
                    <td className="py-4">{formatDate(order.createdAt)}</td>
                    <td className="py-4">{formatCurrency(order.totalPrice)}</td>
                    <td className="py-4 capitalize">{order.status}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>
      </div>
    </>
  );
}
