import { useEffect, useState } from "react";

const emptyProduct = {
  name: "",
  slug: "",
  brand: "",
  category: "",
  subcategory: "",
  description: "",
  price: "",
  discountPrice: "",
  countInStock: "",
  imageUrl: "",
  features: "",
  tags: "",
  isFeatured: false,
};

export default function ProductFormModal({
  open,
  onClose,
  onSubmit,
  onUpload,
  initialValue,
  submitting,
}) {
  const [form, setForm] = useState(emptyProduct);
  const [uploading, setUploading] = useState(false);

  useEffect(() => {
    if (initialValue) {
      setForm({
        ...emptyProduct,
        ...initialValue,
        imageUrl: initialValue.images?.[0]?.url || "",
        features: initialValue.features?.join(", ") || "",
        tags: initialValue.tags?.join(", ") || "",
      });
    } else {
      setForm(emptyProduct);
    }
  }, [initialValue, open]);

  if (!open) return null;

  const handleSubmit = (event) => {
    event.preventDefault();
    onSubmit({
      ...form,
      price: Number(form.price),
      discountPrice: Number(form.discountPrice),
      countInStock: Number(form.countInStock),
      features: form.features.split(",").map((item) => item.trim()).filter(Boolean),
      tags: form.tags.split(",").map((item) => item.trim()).filter(Boolean),
      images: form.imageUrl ? [{ url: form.imageUrl, alt: form.name }] : [],
    });
  };

  const handleUpload = async (event) => {
    const file = event.target.files?.[0];
    if (!file || !onUpload) return;
    setUploading(true);
    try {
      const imageUrl = await onUpload(file);
      setForm((current) => ({ ...current, imageUrl }));
    } finally {
      setUploading(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/60 px-4">
      <div className="max-h-[90vh] w-full max-w-3xl overflow-y-auto rounded-3xl bg-[var(--bg)] p-6 shadow-soft">
        <div className="mb-5 flex items-center justify-between">
          <h3 className="heading-display text-2xl font-bold">
            {initialValue ? "Edit Product" : "Add Product"}
          </h3>
          <button type="button" className="btn-secondary px-4 py-2" onClick={onClose}>
            Close
          </button>
        </div>

        <form className="grid gap-4 md:grid-cols-2" onSubmit={handleSubmit}>
          {[
            ["name", "Name"],
            ["slug", "Slug"],
            ["brand", "Brand"],
            ["category", "Category"],
            ["subcategory", "Subcategory"],
            ["imageUrl", "Image URL"],
            ["price", "Price"],
            ["discountPrice", "Discount Price"],
            ["countInStock", "Inventory"],
          ].map(([key, label]) => (
            <div key={key}>
              <label className="mb-2 block text-sm font-medium">{label}</label>
              <input
                className="input-base"
                value={form[key]}
                onChange={(event) => setForm((current) => ({ ...current, [key]: event.target.value }))}
                required={["name", "slug", "brand", "category", "price", "countInStock"].includes(key)}
              />
            </div>
          ))}

          <div className="md:col-span-2">
            <label className="mb-2 block text-sm font-medium">Description</label>
            <textarea
              className="input-base min-h-[120px]"
              value={form.description}
              onChange={(event) => setForm((current) => ({ ...current, description: event.target.value }))}
              required
            />
          </div>
          <div>
            <label className="mb-2 block text-sm font-medium">Features</label>
            <input
              className="input-base"
              value={form.features}
              onChange={(event) => setForm((current) => ({ ...current, features: event.target.value }))}
              placeholder="Fast charging, AMOLED, 5G"
            />
          </div>
          <div>
            <label className="mb-2 block text-sm font-medium">Tags</label>
            <input
              className="input-base"
              value={form.tags}
              onChange={(event) => setForm((current) => ({ ...current, tags: event.target.value }))}
              placeholder="smartphone, premium, camera"
            />
          </div>
          <div className="md:col-span-2">
            <label className="mb-2 block text-sm font-medium">Upload Image</label>
            <input className="input-base" type="file" accept="image/*" onChange={handleUpload} />
            {uploading && <p className="mt-2 text-sm text-[var(--text-soft)]">Uploading image...</p>}
          </div>
          <label className="flex items-center gap-3 text-sm font-medium md:col-span-2">
            <input
              type="checkbox"
              checked={form.isFeatured}
              onChange={(event) => setForm((current) => ({ ...current, isFeatured: event.target.checked }))}
            />
            Feature on homepage
          </label>

          <div className="md:col-span-2">
            <button className="btn-primary" disabled={submitting || uploading}>
              {submitting || uploading ? "Saving..." : "Save Product"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
