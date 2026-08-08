import { useEffect, useState } from "react";
import API from "../services/api";
import ProductCard from "../components/ProductCard";
import Navbar from "../components/Navbar";
import AIAssistant from "../components/AIAssistant";
import VoiceSearch from "../components/VoiceSearch";

function Products() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);

  const [search, setSearch] = useState("");
  const handleVoiceSearch = (text) => {
  setSearch(text);
};
  const [category, setCategory] = useState("All");
  const [sort, setSort] = useState("");

  useEffect(() => {
    fetchProducts();
  }, []);

  const fetchProducts = async () => {
    try {
      const res = await API.get("/products");
      setProducts(res.data.products);
    } catch (err) {
      console.log(err);
    } finally {
      setLoading(false);
    }
  };

  // Categories
  const categories = [
    "All",
    ...new Set(
      products.map((product) =>
        product.category
          ? product.category.name
          : "Uncategorized"
      )
    ),
  ];

  // Search + Filter + Sort
  const filteredProducts = products
    .filter((product) =>
      product.name.toLowerCase().includes(search.toLowerCase())
    )
    .filter((product) =>
      category === "All"
        ? true
        : (
            product.category
              ? product.category.name
              : "Uncategorized"
          ) === category
    )
    .sort((a, b) => {
      if (sort === "low") return a.price - b.price;
      if (sort === "high") return b.price - a.price;
      return 0;
    });

  return (
    <>
      <Navbar />

      <div className="max-w-7xl mx-auto px-8 pt-32 pb-20">

        <h1 className="text-5xl font-bold text-center text-green-800">
          Our Products
        </h1>
        <AIAssistant products={products} />

        <p className="text-center text-gray-600 mt-4">
          Discover authentic Himalayan food products made with natural ingredients.
        </p>
        <VoiceSearch onSearch={handleVoiceSearch} />
        {/* Search */}
        <div className="mt-10 flex justify-center">
          <input
            type="text"
            placeholder="🔍 Search products..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full max-w-xl border border-gray-300 rounded-xl px-5 py-3 focus:outline-none focus:ring-2 focus:ring-green-600"
          />
        </div>

        {/* Filter & Sort */}
        <div className="flex flex-col md:flex-row justify-between items-center gap-4 mt-8">

          <select
            value={category}
            onChange={(e) => setCategory(e.target.value)}
            className="border border-gray-300 rounded-lg px-4 py-3"
          >
            {categories.map((cat, index) => (
              <option key={index} value={cat}>
                {cat}
              </option>
            ))}
          </select>

          <select
            value={sort}
            onChange={(e) => setSort(e.target.value)}
            className="border border-gray-300 rounded-lg px-4 py-3"
          >
            <option value="">Sort By</option>
            <option value="low">Price: Low → High</option>
            <option value="high">Price: High → Low</option>
          </select>

        </div>

        {/* Product Count */}
        {!loading && (
          <p className="text-center text-gray-600 mt-6">
            {filteredProducts.length} Product(s) Found
          </p>
        )}

        {/* Loading */}
        {loading ? (
          <div className="text-center mt-20">
            <h2 className="text-2xl text-green-700">
              Loading Products...
            </h2>
          </div>
        ) : filteredProducts.length > 0 ? (

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-10 mt-12">

            {filteredProducts.map((product) => (
              <ProductCard
                key={product._id}
                product={product}
              />
            ))}

          </div>

        ) : (

          <div className="text-center mt-20">

            <h2 className="text-3xl font-bold text-gray-700">
              No Products Found
            </h2>

            <p className="text-gray-500 mt-3">
              Try another search or category.
            </p>

          </div>

        )}

      </div>
    </>
  );
}

export default Products;