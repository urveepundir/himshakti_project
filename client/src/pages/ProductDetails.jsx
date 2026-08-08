import { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import API from "../services/api";
import Navbar from "../components/Navbar";
import { useCart } from "../context/CartContext";
import { useWishlist } from "../context/WishlistContext";

function ProductDetails() {
  const { id } = useParams();
  const { addToCart } = useCart();

  const [product, setProduct] = useState(null);
  const [recommendations, setRecommendations] = useState([]);
  const {
  addToWishlist,
  removeFromWishlist,
  isWishlisted,
} = useWishlist();

  useEffect(() => {
    fetchProduct();
  }, [id]);

  const fetchProduct = async () => {
    try {
      const res = await API.get(`/products/${id}`);

      setProduct(res.data.product);
      setRecommendations(res.data.recommendations);
    } catch (err) {
      console.log(err);
    }
  };

  // 🤖 AI Nutrition Analyzer
  const getNutritionAnalysis = (product) => {
    const name = product.name.toLowerCase();

    if (name.includes("millet") || name.includes("cookie")) {
      return {
        score: "9.2 / 10",
        benefits: [
          "Rich in Dietary Fiber",
          "Provides Long-lasting Energy",
          "Made with Natural Ingredients",
          "Suitable for Healthy Breakfast",
        ],
        recommended: [
          "Students",
          "Working Professionals",
          "Fitness Enthusiasts",
        ],
        suggestion:
          "A nutritious snack that pairs well with tea or milk and works well as a breakfast option.",
      };
    }

    if (name.includes("juice")) {
      return {
        score: "8.8 / 10",
        benefits: [
          "Refreshing Drink",
          "Rich in Fruit Content",
          "Helps Maintain Hydration",
          "Best for Summer",
        ],
        recommended: [
          "Children",
          "Adults",
          "Sports Enthusiasts",
        ],
        suggestion:
          "Serve chilled for the best taste and refreshment during hot weather.",
      };
    }

    if (name.includes("cake")) {
      return {
        score: "7.8 / 10",
        benefits: [
          "Quick Energy",
          "Light Snack",
          "Easy to Serve",
        ],
        recommended: [
          "Children",
          "Families",
        ],
        suggestion:
          "Best enjoyed as an occasional snack with tea or coffee.",
      };
    }

    return {
      score: "8.0 / 10",
      benefits: [
        "Natural Ingredients",
        "Quality Himalayan Product",
      ],
      recommended: [
        "Everyone",
      ],
      suggestion:
        "A healthy Himalayan product suitable for everyday consumption.",
    };
  };

  if (!product)
    return (
      <>
        <Navbar />
        <h2 className="text-center mt-40 text-2xl text-green-700">
          Loading...
        </h2>
      </>
    );

  const nutrition = getNutritionAnalysis(product);

  return (
    <>
      <Navbar />

      <div className="max-w-7xl mx-auto pt-32 px-8">

        {/* Product Section */}

        <div className="grid md:grid-cols-2 gap-12">

          <img
            src={
              product.image
                ? `http://localhost:5000/uploads/${product.image}`
                : "https://placehold.co/600x400?text=No+Product+Image"
            }
            alt={product.name}
            className="w-full h-[450px] object-cover rounded-2xl shadow-lg"
          />

          <div>

            <h1 className="text-5xl font-bold text-green-800">
              {product.name}
            </h1>

            <p className="mt-6 text-gray-600 leading-8">
              {product.description}
            </p>

            <h2 className="mt-8 text-3xl font-bold text-green-700">
              ₹ {product.price}
            </h2>

            <p className="mt-4 text-lg">
              Stock:
              <span className="font-semibold ml-2">
                {product.stock}
              </span>
            </p>

            <button
              onClick={() => {
                addToCart(product);
alert("✅ Product Added To Cart");
              }}
              className="mt-10 bg-green-700 text-white px-8 py-4 rounded-xl hover:bg-green-800 transition"
            >
              Add to Cart
            </button>
            <button
  onClick={() => {
    if (isWishlisted(product._id)) {
      removeFromWishlist(product._id);
    } else {
      addToWishlist(product);
    }
  }}
  className={`mt-4 px-8 py-4 rounded-xl w-full transition ${
    isWishlisted(product._id)
      ? "bg-red-600 text-white"
      : "bg-pink-600 text-white"
  }`}
>
  {isWishlisted(product._id)
    ? "❤️ Remove from Wishlist"
    : "🤍 Add to Wishlist"}
</button>

            {/* 🤖 AI Nutrition */}

            <div className="mt-10 bg-green-50 rounded-2xl p-6 shadow-lg">

              <h2 className="text-2xl font-bold text-green-800">
                🤖 AI Nutrition Analysis
              </h2>

              <p className="mt-4 text-xl font-bold text-green-700">
                ⭐ Health Score: {nutrition.score}
              </p>

              <h3 className="mt-6 font-bold text-lg">
                🌿 Benefits
              </h3>

              <ul className="list-disc ml-6 mt-3 space-y-2">
                {nutrition.benefits.map((item, index) => (
                  <li key={index}>{item}</li>
                ))}
              </ul>

              <h3 className="mt-6 font-bold text-lg">
                👥 Recommended For
              </h3>

              <div className="flex flex-wrap gap-3 mt-3">
                {nutrition.recommended.map((item, index) => (
                  <span
                    key={index}
                    className="bg-green-700 text-white px-4 py-2 rounded-full text-sm"
                  >
                    {item}
                  </span>
                ))}
              </div>

              <div className="bg-white rounded-xl p-5 mt-6 border">

                <h3 className="font-bold text-green-700">
                  💡 AI Suggestion
                </h3>

                <p className="mt-3 text-gray-700">
                  {nutrition.suggestion}
                </p>

              </div>

            </div>

          </div>

        </div>

        {/* AI Recommended Products */}

        <div className="mt-24">

          <h2 className="text-4xl font-bold text-green-800 mb-3">
            🤖 AI Recommended Products
          </h2>

          <p className="text-gray-600 mb-10">
            Similar products you may like.
          </p>

          {recommendations.length === 0 ? (

            <div className="bg-green-50 rounded-xl p-10 text-center">

              <h3 className="text-2xl text-gray-600">
                No Recommendations Available
              </h3>

            </div>

          ) : (

            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">

              {recommendations.map((item) => (

                <div
                  key={item._id}
                  className="bg-white rounded-2xl shadow-lg overflow-hidden hover:shadow-2xl transition"
                >

                  <img
                    src={
                      item.image
                        ? `http://localhost:5000/uploads/${item.image}`
                        : "https://placehold.co/400x300?text=No+Image"
                    }
                    alt={item.name}
                    className="w-full h-52 object-cover"
                  />

                  <div className="p-5">

                    <h3 className="text-xl font-bold">
                      {item.name}
                    </h3>

                    <p className="text-gray-600 mt-2 line-clamp-2">
                      {item.description}
                    </p>

                    <p className="text-green-700 font-bold mt-4 text-xl">
                      ₹ {item.price}
                    </p>

                    <Link to={`/products/${item._id}`}>
                      <button className="mt-5 w-full bg-green-700 text-white py-3 rounded-lg hover:bg-green-800 transition">
                        View Product
                      </button>
                    </Link>

                  </div>

                </div>

              ))}

            </div>

          )}

        </div>

      </div>
    </>
  );
}

export default ProductDetails;