export default function Footer() {
  return (
    <footer className="border-t border-[var(--line)] py-10">
      <div className="page-shell grid gap-8 md:grid-cols-3">
        <div>
          <h3 className="heading-display text-lg font-bold">MERN Market</h3>
          <p className="mt-3 text-sm text-[var(--text-soft)]">
            Fast storefront, secure checkout, admin workflows, AI-style recommendations, and a clean MERN backbone.
          </p>
        </div>
        <div>
          <h4 className="font-semibold">Highlights</h4>
          <ul className="mt-3 space-y-2 text-sm text-[var(--text-soft)]">
            <li>JWT auth and role-based admin</li>
            <li>Razorpay and cash on delivery</li>
            <li>PWA-ready responsive interface</li>
          </ul>
        </div>
        <div>
          <h4 className="font-semibold">Built For</h4>
          <p className="mt-3 text-sm text-[var(--text-soft)]">
            Product catalogs, order management, repeat purchasing, and modern operations dashboards.
          </p>
        </div>
      </div>
    </footer>
  );
}
