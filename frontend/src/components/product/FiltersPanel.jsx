export default function FiltersPanel({ filters, selected, onChange, onClear }) {
  return (
    <aside className="panel rounded-3xl p-5 shadow-soft">
      <div className="flex items-center justify-between">
        <h3 className="font-bold">Filters</h3>
        <button type="button" className="text-sm text-[var(--brand)]" onClick={onClear}>
          Reset
        </button>
      </div>

      <div className="mt-6 space-y-6">
        <div>
          <label className="mb-2 block text-sm font-medium">Category</label>
          <select
            className="input-base"
            value={selected.category}
            onChange={(event) => onChange("category", event.target.value)}
          >
            <option value="">All categories</option>
            {filters.categories?.map((category) => (
              <option key={category} value={category}>
                {category}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label className="mb-2 block text-sm font-medium">Brand</label>
          <select
            className="input-base"
            value={selected.brand}
            onChange={(event) => onChange("brand", event.target.value)}
          >
            <option value="">All brands</option>
            {filters.brands?.map((brand) => (
              <option key={brand} value={brand}>
                {brand}
              </option>
            ))}
          </select>
        </div>

        <div className="grid grid-cols-2 gap-3">
          <div>
            <label className="mb-2 block text-sm font-medium">Min Price</label>
            <input
              className="input-base"
              type="number"
              min="0"
              value={selected.minPrice}
              onChange={(event) => onChange("minPrice", event.target.value)}
            />
          </div>
          <div>
            <label className="mb-2 block text-sm font-medium">Max Price</label>
            <input
              className="input-base"
              type="number"
              min="0"
              value={selected.maxPrice}
              onChange={(event) => onChange("maxPrice", event.target.value)}
            />
          </div>
        </div>

        <div>
          <label className="mb-2 block text-sm font-medium">Sort By</label>
          <select
            className="input-base"
            value={selected.sort}
            onChange={(event) => onChange("sort", event.target.value)}
          >
            <option value="newest">Newest</option>
            <option value="price_asc">Price: Low to High</option>
            <option value="price_desc">Price: High to Low</option>
            <option value="rating">Best Rated</option>
            <option value="name">Alphabetical</option>
          </select>
        </div>
      </div>
    </aside>
  );
}
