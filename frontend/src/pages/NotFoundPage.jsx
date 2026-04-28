import { Link } from "react-router-dom";

export default function NotFoundPage() {
  return (
    <div className="page-shell">
      <div className="panel rounded-[32px] p-12 text-center shadow-soft">
        <p className="text-sm font-semibold uppercase tracking-wide text-[var(--brand)]">404</p>
        <h1 className="heading-display mt-4 text-5xl font-bold">Page not found</h1>
        <p className="mx-auto mt-4 max-w-lg text-sm text-[var(--text-soft)]">
          That route does not exist in the storefront. Head back home and keep shopping.
        </p>
        <Link to="/" className="btn-primary mt-8">
          Return home
        </Link>
      </div>
    </div>
  );
}
