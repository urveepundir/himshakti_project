import { useState } from "react";

function AIAssistant({ products }) {
  const [query, setQuery] = useState("");
  const [results, setResults] = useState([]);
  const [message, setMessage] = useState("");

  const searchProducts = () => {
  const input = query.toLowerCase();

  let filtered = [];
  let message = "";

  if (
    input.includes("summer") ||
    input.includes("juice") ||
    input.includes("drink")
  ) {
    filtered = products.filter((p) =>
      p.name.toLowerCase().includes("juice")
    );

    message =
      "🍹 AI recommends refreshing juices for the summer season.";
  }

  else if (
    input.includes("healthy") ||
    input.includes("breakfast") ||
    input.includes("cookie")
  ) {
    filtered = products.filter(
      (p) =>
        p.name.toLowerCase().includes("millet") ||
        p.name.toLowerCase().includes("cookie")
    );

    message =
      "🥣 AI recommends healthy breakfast products.";
  }

  else if (
    input.includes("cake") ||
    input.includes("snack")
  ) {
    filtered = products.filter((p) =>
      p.name.toLowerCase().includes("cake")
    );

    message =
      "🍰 AI recommends light snacks.";
  }

  else if (
    input.includes("fruit") ||
    input.includes("fresh")
  ) {
    filtered = products.filter(
      (p) =>
        p.name.toLowerCase().includes("mango") ||
        p.name.toLowerCase().includes("strawberry") ||
        p.name.toLowerCase().includes("buransh")
    );

    message =
      "🍓 Fresh fruit-based product recommendations.";
  }

  else {
    filtered = products.filter(
      (p) =>
        p.name.toLowerCase().includes(input) ||
        p.description.toLowerCase().includes(input)
    );

    message = "🤖 Matching products found.";
  }

  setResults(filtered);
  setMessage(message);
};

  return (
    <div className="bg-white shadow-xl rounded-2xl p-8 mb-12">

      <h2 className="text-3xl font-bold text-green-800">
        🤖 HimShakti AI Smart Food Assistant
      </h2>

      <p className="text-gray-600 mt-2">
        Ask for products based on your needs.
      </p>

      <div className="flex gap-4 mt-6">

        <input
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Example: immunity, winter, healthy breakfast..."
          className="flex-1 border rounded-lg px-4 py-3"
        />

        <button
          onClick={searchProducts}
          className="bg-green-700 text-white px-6 rounded-lg hover:bg-green-800"
        >
          Ask AI
        </button>

      </div>

      {results.length > 0 && (

        <div className="mt-8">

          <h3 className="font-bold text-green-700">
            {message}
          </h3>

          <div className="grid md:grid-cols-3 gap-5 mt-5">

            {results.map((product) => (

              <div
                key={product._id}
                className="border rounded-xl p-4 shadow hover:shadow-lg transition"
              >

                <h4 className="font-bold text-xl">
                  {product.name}
                </h4>

                <p className="text-gray-600 mt-2">
                  ₹ {product.price}
                </p>

                <p className="text-sm mt-2">
                  {product.description}
                </p>

              </div>

            ))}

          </div>

        </div>

      )}

    </div>
  );
}

export default AIAssistant;