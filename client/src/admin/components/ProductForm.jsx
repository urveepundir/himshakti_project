import { useEffect, useState } from "react";
import adminAPI from "../services/adminApi";

function ProductForm({
  onClose,
  fetchProducts,
  product,
  isEditing,
}) {
  const [categories, setCategories] = useState([]);

  const [form, setForm] = useState({
    name: "",
    description: "",
    price: "",
    stock: "",
    category: "",
  });

  const [image, setImage] = useState(null);

  useEffect(() => {
    loadCategories();
  }, []);

  useEffect(() => {
    if (product) {
      setForm({
        name: product.name || "",
        description: product.description || "",
        price: product.price || "",
        stock: product.stock || "",
        category: product.category?._id || "",
      });
    }
  }, [product]);

  const loadCategories = async () => {
    try {
      const res = await adminAPI.get("/categories");
      setCategories(res.data.categories);
    } catch (err) {
      console.log(err);
    }
  };

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    const data = new FormData();

    data.append("name", form.name);
    data.append("description", form.description);
    data.append("price", form.price);
    data.append("stock", form.stock);
    data.append("category", form.category);

    if (image) {
      data.append("image", image);
    }

    try {
      if (isEditing) {
        await adminAPI.put(`/products/${product._id}`, data);

        alert("Product Updated Successfully");
      } else {
        await adminAPI.post("/products", data);

        alert("Product Added Successfully");
      }

      fetchProducts();
      onClose();

    } catch (err) {
      console.log(err);

      alert(
        err.response?.data?.message ||
        "Something went wrong"
      );
    }
  };

  return (
    <div className="fixed inset-0 bg-black/50 flex justify-center items-center z-50">

      <div className="bg-white rounded-2xl p-8 w-full max-w-xl">

        <h2 className="text-3xl font-bold text-green-700 mb-6">
          {isEditing ? "Edit Product" : "Add Product"}
        </h2>

        <form onSubmit={handleSubmit} className="space-y-4">

          <input
            name="name"
            placeholder="Product Name"
            className="w-full border p-3 rounded-lg"
            value={form.name}
            onChange={handleChange}
            required
          />

          <textarea
            name="description"
            placeholder="Description"
            className="w-full border p-3 rounded-lg"
            value={form.description}
            onChange={handleChange}
            required
          />

          <input
            type="number"
            name="price"
            placeholder="Price"
            className="w-full border p-3 rounded-lg"
            value={form.price}
            onChange={handleChange}
            required
          />

          <input
            type="number"
            name="stock"
            placeholder="Stock"
            className="w-full border p-3 rounded-lg"
            value={form.stock}
            onChange={handleChange}
            required
          />

          <select
            name="category"
            className="w-full border p-3 rounded-lg"
            value={form.category}
            onChange={handleChange}
            required
          >
            <option value="">Select Category</option>

            {categories.map((cat) => (
              <option key={cat._id} value={cat._id}>
                {cat.name}
              </option>
            ))}
          </select>

          <input
            type="file"
            onChange={(e) => setImage(e.target.files[0])}
          />

          {isEditing && product?.image && (
            <img
              src={`http://localhost:5000/uploads/${product.image}`}
              alt={product.name}
              className="w-28 h-28 rounded-lg object-cover"
            />
          )}

          <div className="flex justify-end gap-4 pt-4">

            <button
              type="button"
              onClick={onClose}
              className="px-6 py-3 rounded-lg bg-gray-400 text-white"
            >
              Cancel
            </button>

            <button
              type="submit"
              className="px-6 py-3 rounded-lg bg-green-700 text-white"
            >
              {isEditing ? "Update Product" : "Save Product"}
            </button>

          </div>

        </form>

      </div>

    </div>
  );
}

export default ProductForm;