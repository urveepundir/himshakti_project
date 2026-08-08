import { useEffect, useState } from "react";
import adminAPI from "../services/adminApi";

function Inventory() {
  const [products, setProducts] = useState([]);
  const [search, setSearch] = useState("");

  useEffect(() => {
    loadInventory();
  }, []);

  const loadInventory = async () => {
    try {
      const res = await adminAPI.get("/products");
      setProducts(res.data.products);
    } catch (err) {
      console.log(err);
    }
  };

  const filteredProducts = products.filter((product) =>
    product.name.toLowerCase().includes(search.toLowerCase())
  );

  const totalStock = products.reduce(
    (sum, product) => sum + Number(product.stock),
    0
  );

  const lowStock = products.filter(
    (product) => product.stock > 0 && product.stock <= 10
  ).length;

  const outOfStock = products.filter(
    (product) => product.stock === 0
  ).length;

  return (
    <div className="p-8 bg-gray-100 min-h-screen">

      <h1 className="text-4xl font-bold text-green-800 mb-8">
        📦 Inventory Management
      </h1>

      {/* Dashboard Cards */}

      <div className="grid md:grid-cols-3 gap-6 mb-10">

        <div className="bg-white rounded-xl shadow p-6">

          <h3 className="text-gray-500 text-lg">
            Total Stock
          </h3>

          <h1 className="text-4xl font-bold text-green-700 mt-3">
            {totalStock}
          </h1>

        </div>

        <div className="bg-yellow-100 rounded-xl shadow p-6">

          <h3 className="text-lg">
            Low Stock
          </h3>

          <h1 className="text-4xl font-bold text-yellow-700 mt-3">
            {lowStock}
          </h1>

        </div>

        <div className="bg-red-100 rounded-xl shadow p-6">

          <h3 className="text-lg">
            Out Of Stock
          </h3>

          <h1 className="text-4xl font-bold text-red-700 mt-3">
            {outOfStock}
          </h1>

        </div>

      </div>

      {/* Search */}

      <div className="mb-8">

        <input
          type="text"
          placeholder="🔍 Search Product..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="border rounded-lg p-3 w-full max-w-md"
        />

      </div>

      {/* Inventory Table */}

      <div className="overflow-x-auto bg-white rounded-xl shadow">

        <table className="w-full">

          <thead className="bg-green-700 text-white">

            <tr>

              <th className="p-4">Product</th>

              <th>Category</th>

              <th>Stock</th>

              <th>Status</th>

            </tr>

          </thead>

          <tbody>

            {filteredProducts.length > 0 ? (

              filteredProducts.map((product) => (

                <tr
                  key={product._id}
                  className="border-b hover:bg-gray-50 transition"
                >

                  <td className="p-4">

                    <div className="flex items-center gap-4">

                      <img
                        src={
                          product.image
                            ? `http://localhost:5000/uploads/${product.image}`
                            : "https://placehold.co/60x60?text=No+Image"
                        }
                        alt={product.name}
                        className="w-14 h-14 rounded-lg object-cover"
                      />

                      <span className="font-medium">
                        {product.name}
                      </span>

                    </div>

                  </td>

                  <td>
                    {product.category
                      ? product.category.name
                      : "Uncategorized"}
                  </td>

                  <td>

                    <span
                      className={
                        product.stock === 0
                          ? "text-red-600 font-bold"
                          : product.stock <= 10
                          ? "text-yellow-600 font-bold"
                          : "text-green-700 font-bold"
                      }
                    >
                      {product.stock}
                    </span>

                  </td>

                  <td>

                    {product.stock === 0 ? (

                      <span className="bg-red-100 text-red-700 px-4 py-2 rounded-full text-sm font-semibold">
                        ❌ Out Of Stock
                      </span>

                    ) : product.stock <= 10 ? (

                      <span className="bg-yellow-100 text-yellow-700 px-4 py-2 rounded-full text-sm font-semibold">
                        ⚠️ Low Stock
                      </span>

                    ) : (

                      <span className="bg-green-100 text-green-700 px-4 py-2 rounded-full text-sm font-semibold">
                        ✅ In Stock
                      </span>

                    )}

                  </td>

                </tr>

              ))

            ) : (

              <tr>

                <td
                  colSpan="4"
                  className="text-center py-8 text-gray-500"
                >
                  No Products Found
                </td>

              </tr>

            )}

          </tbody>

        </table>

      </div>

    </div>
  );
}

export default Inventory;