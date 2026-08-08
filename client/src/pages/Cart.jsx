import { Link } from "react-router-dom";
import Navbar from "../components/Navbar";
import { useCart } from "../context/CartContext";

function Cart() {
  const {
    cartItems,
    increaseQty,
    decreaseQty,
    removeItem,
    totalPrice,
  } = useCart();

  return (
    <>
      <Navbar />

      <div className="max-w-6xl mx-auto pt-32 px-8 pb-20">

        <h1 className="text-5xl font-bold text-green-800 mb-10">
          🛒 Shopping Cart
        </h1>

        {cartItems.length === 0 ? (
          <h2 className="text-2xl text-center text-gray-500 mt-20">
            Your Cart is Empty
          </h2>
        ) : (
          <>
            <div className="space-y-6">

              {cartItems.map((item) => (

                <div
                  key={item._id}
                  className="bg-white shadow rounded-xl p-5 flex flex-col md:flex-row items-center justify-between gap-5"
                >

                  {/* Product */}

                  <div className="flex items-center gap-5">

                    <img
                      src={
                        item.image
                          ? `http://localhost:5000/uploads/${item.image}`
                          : "https://placehold.co/100x100?text=No+Image"
                      }
                      alt={item.name}
                      className="w-24 h-24 object-cover rounded-lg"
                    />

                    <div>

                      <h2 className="text-2xl font-bold">
                        {item.name}
                      </h2>

                      <p className="text-gray-600">
                        ₹ {item.price}
                      </p>

                    </div>

                  </div>

                  {/* Quantity */}

                  <div className="flex items-center gap-3">

                    <button
                      onClick={() => decreaseQty(item._id)}
                      className="bg-red-500 text-white px-4 py-2 rounded-lg"
                    >
                      -
                    </button>

                    <span className="text-xl font-bold">
                      {item.quantity}
                    </span>

                    <button
                      onClick={() => increaseQty(item._id)}
                      className="bg-green-700 text-white px-4 py-2 rounded-lg"
                    >
                      +
                    </button>

                  </div>

                  {/* Total */}

                  <div>

                    <h2 className="text-xl font-bold text-green-700">
                      ₹ {item.price * item.quantity}
                    </h2>

                  </div>

                  {/* Remove */}

                  <button
                    onClick={() => removeItem(item._id)}
                    className="bg-red-600 text-white px-5 py-2 rounded-lg hover:bg-red-700"
                  >
                    Remove
                  </button>

                </div>

              ))}

            </div>

            {/* Grand Total */}

            <div className="mt-12 bg-green-50 rounded-xl p-8 shadow">

              <h2 className="text-3xl font-bold text-green-700">
                Grand Total : ₹ {totalPrice}
              </h2>

              <Link to="/checkout">

                <button className="mt-6 bg-green-700 text-white px-8 py-4 rounded-xl hover:bg-green-800">
                  Proceed To Checkout
                </button>

              </Link>

            </div>

          </>
        )}

      </div>

    </>
  );
}

export default Cart;