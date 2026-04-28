import { Helmet } from "react-helmet-async";
import { useEffect, useState } from "react";
import Loader from "../../components/common/Loader";
import api from "../../utils/api";

export default function AdminUsersPage() {
  const [users, setUsers] = useState(null);

  useEffect(() => {
    api.get("/admin/users").then(({ data }) => setUsers(data));
  }, []);

  if (!users) return <Loader label="Loading users..." />;

  return (
    <>
      <Helmet>
        <title>Admin Users | MERN Market</title>
      </Helmet>
      <div className="page-shell">
        <div className="mb-8">
          <h1 className="heading-display text-4xl font-bold">Users</h1>
          <p className="mt-3 text-sm text-[var(--text-soft)]">Track customer growth and identify admin accounts quickly.</p>
        </div>
        <div className="panel overflow-hidden rounded-3xl shadow-soft">
          <div className="overflow-x-auto">
            <table className="min-w-full text-left text-sm">
              <thead className="bg-[var(--bg-muted)] text-[var(--text-soft)]">
                <tr>
                  <th className="px-5 py-4">Name</th>
                  <th className="px-5 py-4">Email</th>
                  <th className="px-5 py-4">Role</th>
                  <th className="px-5 py-4">Saved Products</th>
                </tr>
              </thead>
              <tbody>
                {users.map((user) => (
                  <tr key={user._id} className="border-t border-[var(--line)]">
                    <td className="px-5 py-4 font-semibold">{user.name}</td>
                    <td className="px-5 py-4">{user.email}</td>
                    <td className="px-5 py-4">{user.isAdmin ? "Admin" : "User"}</td>
                    <td className="px-5 py-4">{user.wishlist?.length || 0}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </>
  );
}
