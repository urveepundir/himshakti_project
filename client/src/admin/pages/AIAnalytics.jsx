import { useEffect, useState } from "react";
import adminAPI from "../services/adminApi";

function AIAnalytics() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [season, setSeason] = useState("Winter");

  useEffect(() => {
    loadProducts();
  }, []);

  const loadProducts = async () => {
    try {
      const res = await adminAPI.get("/products");
      setProducts(res.data.products);
    } catch (err) {
      console.log(err);
    } finally {
      setLoading(false);
    }
  };

  // Inventory Analysis
  const getInventoryAI = (stock) => {
    if (stock === 0) {
      return {
        color: "bg-red-100 border-red-500",
        icon: "❌",
        title: "Out of Stock",
        message: "Start production immediately.",
      };
    }

    if (stock <= 5) {
      return {
        color: "bg-yellow-100 border-yellow-500",
        icon: "⚠️",
        title: "Low Stock",
        message: "Reorder within the next few days.",
      };
    }

    return {
      color: "bg-green-100 border-green-500",
      icon: "✅",
      title: "Healthy Stock",
      message: "Inventory level is healthy.",
    };
  };

  // Business Insights
  const getBusinessInsight = (product) => {
    if (product.stock === 0)
      return "🚨 Restock immediately to avoid losing sales.";

    if (product.stock <= 5)
      return "📈 Demand is expected to increase. Increase production.";

    if (product.stock > 50)
      return "📦 High inventory. Consider promotional offers.";

    return "💚 Product inventory is balanced.";
  };
  const getSeasonPrediction = () => {
  switch (season) {
    case "Summer":
      return {
        products: [
          "🥤 Buransh Juice (+40%)",
          "🥒 Pickles (+20%)",
          "🍹 Fruit Squash (+30%)",
        ],
        revenue: "₹85,000",
        advice:
          "Increase Buransh Juice production and ensure sufficient stock for summer demand.",
      };

    case "Monsoon":
      return {
        products: [
          "🍵 Herbal Tea (+30%)",
          "🍯 Honey (+15%)",
          "🥣 Mandua Flour (+20%)",
        ],
        revenue: "₹72,000",
        advice:
          "Maintain healthy inventory and promote immunity-boosting products.",
      };

    case "Spring":
      return {
        products: [
          "🌸 Herbal Products (+20%)",
          "🍯 Honey (+15%)",
          "🥤 Fruit Juice (+15%)",
        ],
        revenue: "₹68,000",
        advice:
          "Launch spring offers and maintain balanced stock across product categories.",
      };

    default:
      return {
        products: [
          "🍯 Organic Honey (+35%)",
          "🌿 Herbal Tea (+30%)",
          "🥣 Mandua Flour (+25%)",
        ],
        revenue: "₹95,000",
        advice:
          "Increase Honey and Millet production before winter demand peaks.",
      };
  }
};

  // Revenue Estimate
  const totalRevenue = products.reduce(
    (sum, p) => sum + p.price * p.stock,
    0
  );

  // Highest Price Product
  const premiumProduct =
    products.length > 0
      ? [...products].sort((a, b) => b.price - a.price)[0]
      : null;

  // Lowest Stock Product
  const criticalProduct =
    products.length > 0
      ? [...products].sort((a, b) => a.stock - b.stock)[0]
      : null;

  return (
    <div className="p-8">

      <h1 className="text-4xl font-bold text-green-800">
        🤖 AI Business Intelligence
      </h1>

      <p className="text-gray-600 mt-2 mb-8">
        AI-powered insights for inventory, demand and business growth.
      </p>

      {loading ? (
        <h2>Loading...</h2>
      ) : (
        <>
          {/* AI Summary Cards */}

          <div className="grid md:grid-cols-3 gap-6 mb-10">

            <div className="bg-green-100 rounded-xl p-6 shadow">

              <h2 className="text-xl font-bold text-green-700">
                💰 Revenue Potential
              </h2>

              <p className="text-3xl font-bold mt-4">
                ₹ {totalRevenue}
              </p>

            </div>

            <div className="bg-blue-100 rounded-xl p-6 shadow">

              <h2 className="text-xl font-bold text-blue-700">
                🏆 Premium Product
              </h2>

              <p className="text-2xl mt-4">
                {premiumProduct?.name}
              </p>

            </div>

            <div className="bg-red-100 rounded-xl p-6 shadow">

              <h2 className="text-xl font-bold text-red-700">
                ⚠️ Critical Stock
              </h2>

              <p className="text-2xl mt-4">
                {criticalProduct?.name}
              </p>

            </div>

          </div>
          {/* AI Seasonal Demand Predictor */}

<div className="bg-white rounded-2xl shadow-lg p-8 mb-10">

  <h2 className="text-3xl font-bold text-green-800 mb-6">
    🌦️ AI Seasonal Demand Predictor
  </h2>

  <div className="flex items-center gap-5 mb-8">

    <label className="font-semibold">
      Select Season
    </label>

    <select
      value={season}
      onChange={(e) => setSeason(e.target.value)}
      className="border rounded-lg px-4 py-2"
    >
      <option>Winter</option>
      <option>Summer</option>
      <option>Monsoon</option>
      <option>Spring</option>
    </select>

  </div>

  <div className="grid md:grid-cols-2 gap-10">

    <div>

      <h3 className="text-2xl font-bold text-green-700 mb-4">
        📈 Predicted High Demand
      </h3>

      {getSeasonPrediction().products.map((item, index) => (
        <div
          key={index}
          className="bg-green-50 rounded-lg p-3 mb-3"
        >
          {item}
        </div>
      ))}

    </div>

    <div>

      <div className="bg-blue-50 rounded-xl p-5 mb-5">

        <h3 className="text-xl font-bold text-blue-700">
          💰 Forecast Revenue
        </h3>

        <p className="text-4xl font-bold mt-4">
          {getSeasonPrediction().revenue}
        </p>

      </div>

      <div className="bg-green-50 rounded-xl p-5">

        <h3 className="text-xl font-bold text-green-700">
          🤖 AI Recommendation
        </h3>

        <p className="mt-4">
          {getSeasonPrediction().advice}
        </p>

      </div>

    </div>

  </div>

</div>

          {/* Product Insights */}

          <div className="grid md:grid-cols-2 gap-6">

            {products.map((product) => {
              const ai = getInventoryAI(product.stock);

              return (
                <div
                  key={product._id}
                  className={`border-l-8 ${ai.color} rounded-xl shadow p-6`}
                >

                  <div className="flex justify-between">

                    <h2 className="text-2xl font-bold">
                      {product.name}
                    </h2>

                    <span className="text-3xl">
                      {ai.icon}
                    </span>

                  </div>

                  <p className="mt-3">
                    <strong>Price:</strong> ₹ {product.price}
                  </p>

                  <p>
                    <strong>Stock:</strong> {product.stock}
                  </p>

                  <p className="mt-3 font-semibold">
                    {ai.title}
                  </p>

                  <p className="text-gray-700 mt-2">
                    {ai.message}
                  </p>

                  <div className="mt-5 bg-white rounded-lg p-4 border">

                    <h3 className="font-bold text-green-700">
                      🤖 AI Suggestion
                    </h3>

                    <p className="mt-2 text-gray-700">
                      {getBusinessInsight(product)}
                    </p>

                  </div>

                </div>
              );
            })}

          </div>
        </>
      )}

    </div>
  );
}

export default AIAnalytics;