import Navbar from "../components/Navbar";
import { useWishlist } from "../context/WishlistContext";
import { Link } from "react-router-dom";

function Wishlist() {
  const { wishlistItems, removeFromWishlist } = useWishlist();

  return (
    <>
      <Navbar />

      <div className="max-w-6xl mx-auto pt-32 px-8 pb-20">

        <h1 className="text-5xl font-bold text-green-800 mb-10">
          ❤️ My Wishlist
        </h1>

        {wishlistItems.length === 0 ? (

          <h2 className="text-center text-2xl">
            Your Wishlist is Empty
          </h2>

        ) : (

          <div className="grid md:grid-cols-3 gap-8">

            {wishlistItems.map((item) => (

              <div
                key={item._id}
                className="bg-white rounded-xl shadow-lg overflow-hidden"
              >

                <img
                  src={
                    item.image
                      ? `http://localhost:5000/uploads/${item.image}`
                      : "https://placehold.co/400x300"
                  }
                  alt={item.name}
                  className="w-full h-52 object-cover"
                />

                <div className="p-5">

                  <h2 className="text-xl font-bold">
                    {item.name}
                  </h2>

                  <p className="mt-2 text-green-700 font-bold">
                    ₹ {item.price}
                  </p>

                  <Link to={`/products/${item._id}`}>
                    <button className="mt-5 w-full bg-green-700 text-white py-2 rounded-lg">
                      View Product
                    </button>
                  </Link>

                  <button
                    onClick={() => removeFromWishlist(item._id)}
                    className="mt-3 w-full bg-red-600 text-white py-2 rounded-lg"
                  >
                    Remove
                  </button>

                </div>

              </div>

            ))}

          </div>

        )}

      </div>
    </>
  );
}

export default Wishlist;