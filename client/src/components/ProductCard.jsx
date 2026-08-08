import { Link } from "react-router-dom";

function ProductCard({ product }) {
  return (
    <div className="bg-white rounded-xl shadow-lg overflow-hidden hover:shadow-2xl transition">

      <img
        src={
          product.image
            ? `http://localhost:5000/uploads/${product.image}`
            : "https://placehold.co/400x300?text=No+Image"
        }
        alt={product.name}
        className="w-full h-56 object-cover"
      />

      <div className="p-5">

        <h2 className="text-2xl font-bold">
          {product.name}
        </h2>

        <p className="text-gray-600 mt-3">
          {product.description}
        </p>

        <p className="text-green-700 font-bold mt-5 text-xl">
          ₹ {product.price}
        </p>

        <Link to={`/products/${product._id}`}>
          <button className="mt-5 bg-green-700 text-white px-5 py-3 rounded-lg w-full hover:bg-green-800">
            View Product
          </button>
        </Link>

      </div>

    </div>
  );
}

export default ProductCard;