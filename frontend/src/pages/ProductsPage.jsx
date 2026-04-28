import { Helmet } from "react-helmet-async";
import { useEffect, useState } from "react";
import { useSearchParams } from "react-router-dom";
import EmptyState from "../components/common/EmptyState";
import Loader from "../components/common/Loader";
import Pagination from "../components/common/Pagination";
import SectionHeading from "../components/common/SectionHeading";
import FiltersPanel from "../components/product/FiltersPanel";
import ProductCard from "../components/product/ProductCard";
import api from "../utils/api";

export default function ProductsPage() {
  const [searchParams, setSearchParams] = useSearchParams();
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);

  const query = {
    search: searchParams.get("search") || "",
    category: searchParams.get("category") || "",
    brand: searchParams.get("brand") || "",
    sort: searchParams.get("sort") || "newest",
    minPrice: searchParams.get("minPrice") || "",
    maxPrice: searchParams.get("maxPrice") || "",
    page: Number(searchParams.get("page") || 1),
  };

  useEffect(() => {
    setLoading(true);
    api
      .get("/products", { params: query })
      .then(({ data: response }) => setData(response))
      .finally(() => setLoading(false));
  }, [searchParams.toString()]);

  const setFilter = (key, value) => {
    const next = new URLSearchParams(searchParams);
    if (value) next.set(key, value);
    else next.delete(key);
    if (key !== "page") next.set("page", 1);
    setSearchParams(next);
  };

  const clearFilters = () => setSearchParams({});

  return (
    <>
      <Helmet>
        <title>Browse Products | MERN Market</title>
      </Helmet>
      <div className="page-shell">
        <SectionHeading
          eyebrow="Catalog"
          title="Shop by intent, not by endless scrolling"
          body="Filter by category, price, and brand, then sort by what matters most."
        />

        <div className="grid gap-8 lg:grid-cols-[280px_1fr]">
          <FiltersPanel
            filters={data?.filters || {}}
            selected={query}
            onChange={setFilter}
            onClear={clearFilters}
          />

          <div>
            {loading && <Loader label="Fetching products..." />}
            {!loading && data?.products?.length > 0 && (
              <>
                <div className="grid gap-6 sm:grid-cols-2 xl:grid-cols-3">
                  {data.products.map((product) => (
                    <ProductCard key={product._id} product={product} />
                  ))}
                </div>
                <Pagination page={data.page} pages={data.pages} onChange={(page) => setFilter("page", page)} />
              </>
            )}
            {!loading && !data?.products?.length && (
              <EmptyState
                title="No products match those filters"
                body="Try widening the price range or switching to another category."
              />
            )}
          </div>
        </div>
      </div>
    </>
  );
}
