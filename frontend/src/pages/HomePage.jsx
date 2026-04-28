import { ArrowRight } from "lucide-react";
import { Helmet } from "react-helmet-async";
import { Link } from "react-router-dom";
import { useEffect, useState } from "react";
import api from "../utils/api";
import Loader from "../components/common/Loader";
import SectionHeading from "../components/common/SectionHeading";
import ProductCard from "../components/product/ProductCard";

export default function HomePage() {
  const [homeData, setHomeData] = useState(null);

  useEffect(() => {
    api.get("/products/home").then(({ data }) => setHomeData(data));
  }, []);

  if (!homeData) return <Loader label="Preparing storefront..." />;

  return (
    <>
      <Helmet>
        <title>MERN Market | Shop smarter every day</title>
      </Helmet>

      <section className="page-shell">
        <div className="grid gap-6 lg:grid-cols-[1.3fr_0.7fr]">
          <div className="relative overflow-hidden rounded-[28px] bg-ink px-8 py-14 text-white shadow-soft">
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(249,115,22,0.35),transparent_28%),radial-gradient(circle_at_left,rgba(45,212,191,0.22),transparent_26%)]" />
            <div className="relative max-w-2xl">
              <p className="text-sm font-semibold uppercase tracking-wide text-orange-300">Future-ready commerce</p>
              <h1 className="heading-display mt-4 text-4xl font-bold sm:text-5xl">
                Electronics, fashion, home, and beauty in one polished marketplace.
              </h1>
              <p className="mt-5 max-w-xl text-sm leading-7 text-slate-200">
                Browse trending collections, fast delivery favorites, and AI-ranked suggestions tuned to how people actually shop.
              </p>
              <div className="mt-8 flex flex-wrap gap-3">
                <Link to="/products" className="btn-primary">
                  Shop now
                  <ArrowRight size={16} className="ml-2" />
                </Link>
                <Link to="/orders" className="btn-secondary border-white/20 text-white hover:bg-white/10">
                  Track orders
                </Link>
              </div>
            </div>
          </div>

          <div className="grid gap-6">
            {homeData.categories.slice(0, 2).map((category) => (
              <Link
                key={category.name}
                to={`/products?category=${encodeURIComponent(category.name)}`}
                className="panel overflow-hidden rounded-[28px] shadow-soft"
              >
                <div className="grid h-full grid-cols-[1fr_120px] items-center gap-4 p-6">
                  <div>
                    <p className="text-sm font-semibold text-[var(--accent)]">{category.count} items</p>
                    <h3 className="heading-display mt-2 text-2xl font-bold">{category.name}</h3>
                  </div>
                  <img src={category.image} alt={category.name} className="h-24 w-full rounded-2xl object-cover" />
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="page-shell mt-16">
        <SectionHeading
          eyebrow="Featured"
          title="Bestsellers with strong repeat-buy energy"
          body="Built for quick scanning, confident comparison, and fast add-to-cart decisions."
        />
        <div className="grid gap-6 sm:grid-cols-2 xl:grid-cols-3">
          {homeData.featuredProducts.map((product) => (
            <ProductCard key={product._id} product={product} />
          ))}
        </div>
      </section>

      <section className="page-shell mt-16">
        <SectionHeading eyebrow="Fresh In" title="New arrivals across the catalog" />
        <div className="grid gap-6 sm:grid-cols-2 xl:grid-cols-4">
          {homeData.newestProducts.map((product) => (
            <ProductCard key={product._id} product={product} />
          ))}
        </div>
      </section>
    </>
  );
}
