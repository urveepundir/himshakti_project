import { FaShoppingCart } from "react-icons/fa";

const products = [
  {
    name: "Buransh Juice",
    price: "₹250",
    image: "https://images.unsplash.com/photo-1547592180-85f173990554?w=500",
  },
  {
    name: "Millet Cookies",
    price: "₹180",
    image: "https://images.unsplash.com/photo-1499636136210-6f4ee915583e?w=500",
  },
  {
    name: "Amla Pickle",
    price: "₹220",
    image: "https://images.unsplash.com/photo-1504674900247-0877df9cc836?w=500",
  },
  {
    name: "Ragi Flour",
    price: "₹140",
    image: "https://images.unsplash.com/photo-1515543904379-3d757afe72e2?w=500",
  },
];

function FeaturedProducts() {
  return (
    <section className="py-24 bg-gray-100">
      <div className="max-w-7xl mx-auto px-8">

        <h2 className="text-5xl font-bold text-center text-green-800">
          Featured Products
        </h2>

        <p className="text-center text-gray-600 mt-4">
          Healthy, authentic and locally sourced Himalayan products.
        </p>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 mt-16">

          {products.map((product, index) => (

            <div
              key={index}
              className="bg-white rounded-2xl shadow-lg overflow-hidden hover:scale-105 transition duration-300"
            >

              <img
                src={product.image}
                alt={product.name}
                className="w-full h-56 object-cover"
              />

              <div className="p-6">

                <h3 className="text-2xl font-semibold">
                  {product.name}
                </h3>

                <p className="text-green-700 font-bold mt-2">
                  {product.price}
                </p>

                <button className="mt-5 w-full bg-green-700 hover:bg-green-800 text-white py-3 rounded-xl flex justify-center items-center gap-2">

                  <FaShoppingCart />

                  View Product

                </button>

              </div>

            </div>

          ))}

        </div>

      </div>
    </section>
  );
}

export default FeaturedProducts;