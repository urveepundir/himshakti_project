import { FaLeaf, FaMountain, FaSeedling } from "react-icons/fa";

function About() {
  return (
    <section className="py-24 bg-white">

      <div className="max-w-7xl mx-auto px-8">

        <h2 className="text-5xl font-bold text-center text-green-800">
          About HimShakti
        </h2>

        <p className="text-center text-gray-600 mt-6 max-w-4xl mx-auto text-lg leading-8">

          HimShakti Food Processing Unit is dedicated to transforming
          Himalayan millets, fruits, and traditional ingredients into
          healthy value-added products while empowering local farmers,
          preserving traditional recipes, and using Artificial Intelligence
          to optimize production, inventory, and customer experience.

        </p>

        <div className="grid md:grid-cols-3 gap-10 mt-16">

          <div className="shadow-xl rounded-2xl p-8 text-center hover:scale-105 duration-300">

            <FaMountain className="text-5xl text-green-700 mx-auto"/>

            <h3 className="text-2xl font-semibold mt-5">
              Himalayan Quality
            </h3>

            <p className="mt-4 text-gray-600">
              Products made from locally sourced Himalayan ingredients.
            </p>

          </div>

          <div className="shadow-xl rounded-2xl p-8 text-center hover:scale-105 duration-300">

            <FaSeedling className="text-5xl text-green-700 mx-auto"/>

            <h3 className="text-2xl font-semibold mt-5">
              Sustainable Farming
            </h3>

            <p className="mt-4 text-gray-600">
              Supporting farmers through eco-friendly production.
            </p>

          </div>

          <div className="shadow-xl rounded-2xl p-8 text-center hover:scale-105 duration-300">

            <FaLeaf className="text-5xl text-green-700 mx-auto"/>

            <h3 className="text-2xl font-semibold mt-5">
              AI Powered
            </h3>

            <p className="mt-4 text-gray-600">
              Smart inventory, demand forecasting and analytics.
            </p>

          </div>

        </div>

      </div>

    </section>
  );
}

export default About;