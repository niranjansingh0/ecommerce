import { Helmet } from "react-helmet-async";
import { useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import toast from "react-hot-toast";
import { useAuth } from "../context/AuthContext";

export default function LoginPage() {
  const { login, loading } = useAuth();
  const [form, setForm] = useState({ email: "", password: "" });
  const navigate = useNavigate();
  const location = useLocation();

  const handleSubmit = async (event) => {
    event.preventDefault();
    try {
      await login(form);
      navigate(location.state?.from || "/");
    } catch (error) {
      toast.error(error.response?.data?.message || "Unable to login");
    }
  };

  return (
    <>
      <Helmet>
        <title>Login | MERN Market</title>
      </Helmet>
      <div className="page-shell">
        <div className="mx-auto max-w-md rounded-[32px] border border-[var(--line)] bg-[var(--bg-elevated)] p-8 shadow-soft">
          <p className="text-sm font-semibold uppercase tracking-wide text-[var(--brand)]">Welcome back</p>
          <h1 className="heading-display mt-3 text-4xl font-bold">Login to your account</h1>
          <form className="mt-8 space-y-4" onSubmit={handleSubmit}>
            <input
              className="input-base"
              type="email"
              placeholder="Email address"
              value={form.email}
              onChange={(event) => setForm((current) => ({ ...current, email: event.target.value }))}
            />
            <input
              className="input-base"
              type="password"
              placeholder="Password"
              value={form.password}
              onChange={(event) => setForm((current) => ({ ...current, password: event.target.value }))}
            />
            <button className="btn-primary w-full" disabled={loading}>
              {loading ? "Signing in..." : "Login"}
            </button>
          </form>
          <p className="mt-5 text-sm text-[var(--text-soft)]">
            New here?{" "}
            <Link to="/register" className="font-semibold text-[var(--brand)]">
              Create an account
            </Link>
          </p>
        </div>
      </div>
    </>
  );
}
