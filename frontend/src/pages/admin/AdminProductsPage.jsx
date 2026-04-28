import { Helmet } from "react-helmet-async";
import { Pencil, Plus, Trash2 } from "lucide-react";
import { useEffect, useState } from "react";
import toast from "react-hot-toast";
import Loader from "../../components/common/Loader";
import ProductFormModal from "../../components/admin/ProductFormModal";
import api from "../../utils/api";
import { formatCurrency } from "../../utils/format";

export default function AdminProductsPage() {
  const [products, setProducts] = useState(null);
  const [modalOpen, setModalOpen] = useState(false);
  const [editing, setEditing] = useState(null);
  const [submitting, setSubmitting] = useState(false);

  const loadProducts = () => api.get("/products", { params: { limit: 50 } }).then(({ data }) => setProducts(data.products));

  useEffect(() => {
    loadProducts();
  }, []);

  const handleSubmit = async (payload) => {
    setSubmitting(true);
    try {
      if (editing) {
        await api.put(`/products/${editing._id}`, payload);
        toast.success("Product updated");
      } else {
        await api.post("/products", payload);
        toast.success("Product created");
      }
      setModalOpen(false);
      setEditing(null);
      await loadProducts();
    } catch (error) {
      toast.error(error.response?.data?.message || "Unable to save product");
    } finally {
      setSubmitting(false);
    }
  };

  const uploadImage = async (file) => {
    const formData = new FormData();
    formData.append("image", file);
    const { data } = await api.post("/uploads", formData, {
      headers: {
        "Content-Type": "multipart/form-data",
      },
    });
    toast.success("Image uploaded");
    return data.url;
  };

  const deleteProduct = async (productId) => {
    await api.delete(`/products/${productId}`);
    toast.success("Product deleted");
    loadProducts();
  };

  if (!products) return <Loader label="Loading products..." />;

  return (
    <>
      <Helmet>
        <title>Admin Products | MERN Market</title>
      </Helmet>
      <div className="page-shell">
        <div className="mb-8 flex items-end justify-between gap-4">
          <div>
            <h1 className="heading-display text-4xl font-bold">Product management</h1>
            <p className="mt-3 text-sm text-[var(--text-soft)]">Create, update, feature, and maintain inventory from one place.</p>
          </div>
          <button
            type="button"
            className="btn-primary"
            onClick={() => {
              setEditing(null);
              setModalOpen(true);
            }}
          >
            <Plus size={16} className="mr-2" />
            Add product
          </button>
        </div>

        <div className="panel overflow-hidden rounded-3xl shadow-soft">
          <div className="overflow-x-auto">
            <table className="min-w-full text-left text-sm">
              <thead className="bg-[var(--bg-muted)] text-[var(--text-soft)]">
                <tr>
                  <th className="px-5 py-4">Product</th>
                  <th className="px-5 py-4">Category</th>
                  <th className="px-5 py-4">Price</th>
                  <th className="px-5 py-4">Stock</th>
                  <th className="px-5 py-4">Actions</th>
                </tr>
              </thead>
              <tbody>
                {products.map((product) => (
                  <tr key={product._id} className="border-t border-[var(--line)]">
                    <td className="px-5 py-4 font-semibold">{product.name}</td>
                    <td className="px-5 py-4">{product.category}</td>
                    <td className="px-5 py-4">{formatCurrency(product.discountPrice || product.price)}</td>
                    <td className="px-5 py-4">{product.countInStock}</td>
                    <td className="px-5 py-4">
                      <div className="flex gap-2">
                        <button
                          type="button"
                          className="rounded-xl border border-[var(--line)] p-2"
                          onClick={() => {
                            setEditing(product);
                            setModalOpen(true);
                          }}
                        >
                          <Pencil size={16} />
                        </button>
                        <button
                          type="button"
                          className="rounded-xl border border-[var(--line)] p-2 text-rose-500"
                          onClick={() => deleteProduct(product._id)}
                        >
                          <Trash2 size={16} />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>

      <ProductFormModal
        open={modalOpen}
        onClose={() => setModalOpen(false)}
        onSubmit={handleSubmit}
        onUpload={uploadImage}
        initialValue={editing}
        submitting={submitting}
      />
    </>
  );
}
