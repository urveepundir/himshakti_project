import {
  FaLeaf,
  FaMountain,
  FaBrain,
  FaShippingFast,
  FaRecycle,
  FaAward,
} from "react-icons/fa";

const features = [
  {
    icon: <FaLeaf />,
    title: "100% Natural",
    description: "Fresh and healthy products made without harmful preservatives.",
  },
  {
    icon: <FaMountain />,
    title: "Himalayan Ingredients",
    description: "Locally sourced millets, fruits and herbs from Uttarakhand.",
  },
  {
    icon: <FaBrain />,
    title: "AI Powered",
    description: "Smart demand forecasting and inventory optimization.",
  },
  {
    icon: <FaShippingFast />,
    title: "Fast Delivery",
    description: "Direct-to-customer delivery across India.",
  },
  {
    icon: <FaRecycle />,
    title: "Eco Friendly",
    description: "Sustainable packaging and environmentally responsible practices.",
  },
  {
    icon: <FaAward />,
    title: "Premium Quality",
    description: "High-quality food products with strict quality control.",
  },
];

function WhyChooseUs() {
  return (
    <section className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-8">

        <h2 className="text-5xl font-bold text-center text-green-800">
          Why Choose HimShakti?
        </h2>

        <p className="text-center text-gray-600 mt-4">
          Combining traditional Himalayan food with modern AI technology.
        </p>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mt-16">

          {features.map((item, index) => (
            <div
              key={index}
              className="border rounded-2xl p-8 text-center hover:bg-green-700 hover:text-white transition-all duration-300 shadow-lg"
            >
              <div className="text-5xl mb-5 text-green-700 group-hover:text-white">
                {item.icon}
              </div>

              <h3 className="text-2xl font-semibold mb-4">
                {item.title}
              </h3>

              <p>{item.description}</p>
            </div>
          ))}

        </div>

      </div>
    </section>
  );
}

export default WhyChooseUs;