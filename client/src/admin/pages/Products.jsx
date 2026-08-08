import { useEffect, useState } from "react";
import adminAPI from "../services/adminApi";
import ProductForm from "../components/ProductForm";

function Products() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");

  const [showModal, setShowModal] = useState(false);
  const [selectedProduct, setSelectedProduct] = useState(null);
  const [isEditing, setIsEditing] = useState(false);

  useEffect(() => {
    fetchProducts();
  }, []);

  const fetchProducts = async () => {
    try {
      const res = await adminAPI.get("/products");
      setProducts(res.data.products);
    } catch (err) {
      console.log(err);
    } finally {
      setLoading(false);
    }
  };

  const handleEdit = (product) => {
    setSelectedProduct(product);
    setIsEditing(true);
    setShowModal(true);
  };
  const handleDelete = async (id) => {

  const confirmDelete = window.confirm(
    "Are you sure you want to delete this product?"
  );

  if (!confirmDelete) return;

  try {

    await adminAPI.delete(`/products/${id}`);

    alert("Product Deleted Successfully");

    fetchProducts();

  } catch (err) {

    console.log(err);

    alert(
      err.response?.data?.message ||
      "Failed to delete product"
    );

  }

};

  const filteredProducts = products.filter((product) =>
    product.name.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="p-8">

      {/* Header */}
      <div className="flex justify-between items-center mb-8">

        <h1 className="text-4xl font-bold text-green-800">
          Product Management
        </h1>

        <button
          onClick={() => {
            setSelectedProduct(null);
            setIsEditing(false);
            setShowModal(true);
          }}
          className="bg-green-700 text-white px-5 py-3 rounded-lg hover:bg-green-800"
        >
          + Add Product
        </button>

      </div>

      {/* Search */}
      <input
        type="text"
        placeholder="Search Products..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        className="border rounded-lg px-4 py-3 w-full max-w-md mb-8"
      />

      {/* Loading */}
      {loading ? (

        <h2 className="text-center text-xl">Loading...</h2>

      ) : (

        <div className="overflow-x-auto">

          <table className="w-full bg-white rounded-xl shadow">

            <thead className="bg-green-700 text-white">

              <tr>

                <th className="p-4">Image</th>

                <th>Name</th>

                <th>Price</th>

                <th>Stock</th>

                <th>Category</th>

                <th>Actions</th>

              </tr>

            </thead>

            <tbody>

              {filteredProducts.length > 0 ? (

                filteredProducts.map((product) => (

                  <tr
                    key={product._id}
                    className="border-b text-center hover:bg-gray-50"
                  >

                    <td className="p-4">

                      <img
                        src={
                          product.image
                            ? `http://localhost:5000/uploads/${product.image}`
                            : "https://placehold.co/80x80?text=No+Image"
                        }
                        alt={product.name}
                        className="w-16 h-16 object-cover rounded mx-auto"
                      />

                    </td>

                    <td>{product.name}</td>

                    <td>₹{product.price}</td>

                    <td>{product.stock}</td>

                    <td>
                      {product.category
                        ? product.category.name
                        : "Uncategorized"}
                    </td>

                    <td>

                      <button
                        onClick={() => handleEdit(product)}
                        className="bg-blue-600 text-white px-3 py-2 rounded mr-2 hover:bg-blue-700"
                      >
                        Edit
                      </button>

                     <button
  onClick={() => handleDelete(product._id)}
  className="bg-red-600 text-white px-3 py-2 rounded hover:bg-red-700"
>
  Delete
</button>

                    </td>

                  </tr>

                ))

              ) : (

                <tr>

                  <td
                    colSpan="6"
                    className="text-center py-8 text-gray-500"
                  >
                    No Products Found
                  </td>

                </tr>

              )}

            </tbody>

          </table>

        </div>

      )}

      {/* Add / Edit Product Modal */}

      {showModal && (
        <ProductForm
          onClose={() => {
            setShowModal(false);
            setSelectedProduct(null);
            setIsEditing(false);
          }}
          fetchProducts={fetchProducts}
          product={selectedProduct}
          isEditing={isEditing}
        />
      )}

    </div>
  );
}

export default Products;