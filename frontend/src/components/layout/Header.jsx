import { Heart, LayoutDashboard, Moon, Search, ShoppingCart, Sun, User } from "lucide-react";
import { Link, NavLink, useNavigate } from "react-router-dom";
import { useState } from "react";
import { useAuth } from "../../context/AuthContext";
import { useShop } from "../../context/ShopContext";

export default function Header() {
  const { user, logout } = useAuth();
  const { cartSummary, wishlist, theme, setTheme } = useShop();
  const [search, setSearch] = useState("");
  const navigate = useNavigate();

  const submitSearch = (event) => {
    event.preventDefault();
    navigate(`/products?search=${encodeURIComponent(search)}`);
  };

  return (
    <header className="sticky top-0 z-40 border-b border-[var(--line)] bg-[color:var(--bg-elevated)]/90 backdrop-blur">
      <div className="page-shell flex flex-col gap-4 py-4 lg:flex-row lg:items-center lg:justify-between">
        <div className="flex items-center justify-between gap-4">
          <Link to="/" className="heading-display text-2xl font-bold">
            MERN <span className="text-[var(--brand)]">Market</span>
          </Link>
          <button
            type="button"
            className="rounded-xl border border-[var(--line)] p-3 lg:hidden"
            onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
            aria-label="Toggle theme"
          >
            {theme === "dark" ? <Sun size={18} /> : <Moon size={18} />}
          </button>
        </div>

        <form onSubmit={submitSearch} className="relative w-full lg:max-w-xl">
          <Search className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
          <input
            className="input-base pl-11"
            placeholder="Search phones, fashion, furniture..."
            value={search}
            onChange={(event) => setSearch(event.target.value)}
          />
        </form>

        <nav className="flex items-center gap-2 sm:gap-3">
          <NavLink to="/products" className="btn-secondary px-4 py-2.5">
            Explore
          </NavLink>
          <Link to="/cart" className="relative rounded-xl border border-[var(--line)] p-3">
            <ShoppingCart size={18} />
            {cartSummary.count > 0 && (
              <span className="absolute -right-2 -top-2 rounded-full bg-[var(--brand)] px-2 py-0.5 text-xs font-bold text-white">
                {cartSummary.count}
              </span>
            )}
          </Link>
          <div className="relative hidden rounded-xl border border-[var(--line)] p-3 sm:block">
            <Heart size={18} />
            {wishlist.length > 0 && (
              <span className="absolute -right-2 -top-2 rounded-full bg-pine px-2 py-0.5 text-xs font-bold text-white">
                {wishlist.length}
              </span>
            )}
          </div>
          <button
            type="button"
            className="hidden rounded-xl border border-[var(--line)] p-3 lg:block"
            onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
            aria-label="Toggle theme"
          >
            {theme === "dark" ? <Sun size={18} /> : <Moon size={18} />}
          </button>
          {user?.isAdmin && (
            <Link to="/admin/dashboard" className="rounded-xl border border-[var(--line)] p-3">
              <LayoutDashboard size={18} />
            </Link>
          )}
          {user ? (
            <button type="button" className="btn-primary px-4 py-2.5" onClick={logout}>
              {user.name.split(" ")[0]}
            </button>
          ) : (
            <Link to="/login" className="btn-primary px-4 py-2.5">
              <User size={16} className="mr-2" />
              Login
            </Link>
          )}
        </nav>
      </div>
    </header>
  );
}
