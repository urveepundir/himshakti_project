import { useState } from "react";
import { useNavigate } from "react-router-dom";
import Navbar from "../components/Navbar";
import { useCart } from "../context/CartContext";
import API from "../services/api";

function Checkout() {
  const navigate = useNavigate();

  const {
    cartItems,
    totalPrice,
    clearCart,
  } = useCart();

  const [form, setForm] = useState({
    name: "",
    phone: "",
    address: "",
    city: "",
    pincode: "",
  });

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });
  };

  const handleOrder = async () => {
    if (cartItems.length === 0) {
    alert("Your cart is empty.");
      return;
    }

    try {
      const token = localStorage.getItem("token");

      await API.post(
        "/orders",
        {
          products: cartItems.map((item) => ({
            product: item._id,
            quantity: item.quantity,
          })),
          totalAmount: totalPrice,
        },
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

     alert("Order Placed Successfully");

      clearCart();

      navigate("/my-orders");

    } catch (err) {
      console.log(err);

      alert("Failed to place order");
    }
  };

  return (
    <>
      <Navbar />

      <div className="max-w-5xl mx-auto pt-32 px-8 pb-20">

        <h1 className="text-5xl font-bold text-green-800 mb-10">
          Checkout
        </h1>

        <div className="grid md:grid-cols-2 gap-10">

          <div className="bg-white p-6 rounded-xl shadow">

            <h2 className="text-2xl font-bold mb-6">
              Shipping Details
            </h2>

            <input
              name="name"
              placeholder="Full Name"
              className="border p-3 rounded-lg w-full mb-4"
              onChange={handleChange}
            />

            <input
              name="phone"
              placeholder="Phone Number"
              className="border p-3 rounded-lg w-full mb-4"
              onChange={handleChange}
            />

            <textarea
              name="address"
              placeholder="Address"
              className="border p-3 rounded-lg w-full mb-4"
              onChange={handleChange}
            />

            <input
              name="city"
              placeholder="City"
              className="border p-3 rounded-lg w-full mb-4"
              onChange={handleChange}
            />

            <input
              name="pincode"
              placeholder="Pincode"
              className="border p-3 rounded-lg w-full"
              onChange={handleChange}
            />

          </div>

          <div className="bg-green-50 p-6 rounded-xl shadow">

            <h2 className="text-2xl font-bold mb-6">
              Order Summary
            </h2>

            {cartItems.map((item) => (
              <div
                key={item._id}
                className="flex justify-between mb-3"
              >
                <span>
                  {item.name} × {item.quantity}
                </span>

                <span>
                  ₹ {item.price * item.quantity}
                </span>
              </div>
            ))}

            <hr className="my-5" />

            <h2 className="text-3xl font-bold text-green-700">
              Total ₹ {totalPrice}
            </h2>

            <button
              onClick={handleOrder}
              className="mt-8 bg-green-700 text-white px-8 py-4 rounded-xl w-full hover:bg-green-800"
            >
              Place Order
            </button>

          </div>

        </div>

      </div>

    </>
  );
}

export default Checkout;