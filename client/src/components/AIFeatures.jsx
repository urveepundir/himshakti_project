import {
  FaRobot,
  FaBoxes,
  FaChartLine,
  FaComments,
  FaBullhorn,
  FaClock,
} from "react-icons/fa";

const aiFeatures = [
  {
    icon: <FaChartLine />,
    title: "AI Demand Forecasting",
    description:
      "Predict future product demand using historical sales and seasonal trends.",
  },
  {
    icon: <FaBoxes />,
    title: "Smart Inventory",
    description:
      "Track stock levels and receive intelligent restocking suggestions.",
  },
  {
    icon: <FaClock />,
    title: "Shelf-Life Prediction",
    description:
      "Estimate product freshness and reduce wastage with AI insights.",
  },
  {
    icon: <FaRobot />,
    title: "AI Chatbot",
    description:
      "Provide instant customer support and product recommendations.",
  },
  {
    icon: <FaBullhorn />,
    title: "AI Marketing",
    description:
      "Generate product descriptions, captions, and promotional campaigns.",
  },
  {
    icon: <FaComments />,
    title: "Customer Insights",
    description:
      "Analyze customer feedback and buying patterns to improve products.",
  },
];

function AIFeatures() {
  return (
    <section className="py-24 bg-green-50">
      <div className="max-w-7xl mx-auto px-8">

        <h2 className="text-5xl font-bold text-center text-green-800">
          AI Powered Features
        </h2>

        <p className="text-center text-gray-600 mt-4 max-w-3xl mx-auto">
          HimShakti AI uses intelligent technologies to improve production,
          inventory management, customer engagement, and sales performance.
        </p>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mt-16">

          {aiFeatures.map((feature, index) => (
            <div
              key={index}
              className="bg-white rounded-2xl shadow-lg p-8 hover:-translate-y-2 hover:shadow-2xl transition-all duration-300"
            >
              <div className="text-5xl text-green-700 mb-6">
                {feature.icon}
              </div>

              <h3 className="text-2xl font-semibold mb-4">
                {feature.title}
              </h3>

              <p className="text-gray-600 leading-7">
                {feature.description}
              </p>
            </div>
          ))}

        </div>
      </div>
    </section>
  );
}

export default AIFeatures;