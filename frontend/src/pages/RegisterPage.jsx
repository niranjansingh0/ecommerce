import { Helmet } from "react-helmet-async";
import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import toast from "react-hot-toast";
import { useAuth } from "../context/AuthContext";

export default function RegisterPage() {
  const { register, loading } = useAuth();
  const [form, setForm] = useState({ name: "", email: "", password: "", confirmPassword: "" });
  const navigate = useNavigate();

  const handleSubmit = async (event) => {
    event.preventDefault();
    if (form.password !== form.confirmPassword) {
      toast.error("Passwords do not match");
      return;
    }

    try {
      await register({ name: form.name, email: form.email, password: form.password });
      navigate("/");
    } catch (error) {
      toast.error(error.response?.data?.message || "Unable to register");
    }
  };

  return (
    <>
      <Helmet>
        <title>Register | MERN Market</title>
      </Helmet>
      <div className="page-shell">
        <div className="mx-auto max-w-md rounded-[32px] border border-[var(--line)] bg-[var(--bg-elevated)] p-8 shadow-soft">
          <p className="text-sm font-semibold uppercase tracking-wide text-[var(--accent)]">Start shopping</p>
          <h1 className="heading-display mt-3 text-4xl font-bold">Create your account</h1>
          <form className="mt-8 space-y-4" onSubmit={handleSubmit}>
            <input
              className="input-base"
              placeholder="Full name"
              value={form.name}
              onChange={(event) => setForm((current) => ({ ...current, name: event.target.value }))}
            />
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
            <input
              className="input-base"
              type="password"
              placeholder="Confirm password"
              value={form.confirmPassword}
              onChange={(event) => setForm((current) => ({ ...current, confirmPassword: event.target.value }))}
            />
            <button className="btn-primary w-full" disabled={loading}>
              {loading ? "Creating..." : "Create account"}
            </button>
          </form>
          <p className="mt-5 text-sm text-[var(--text-soft)]">
            Already have an account?{" "}
            <Link to="/login" className="font-semibold text-[var(--brand)]">
              Login
            </Link>
          </p>
        </div>
      </div>
    </>
  );
}
