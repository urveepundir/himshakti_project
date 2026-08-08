import { useEffect, useState } from "react";
import Navbar from "../components/Navbar";
import API from "../services/api";

function MyOrders() {
  const [orders, setOrders] = useState([]);

  useEffect(() => {
    fetchOrders();
  }, []);

  const fetchOrders = async () => {
    try {
      const token = localStorage.getItem("token");

      const res = await API.get("/orders/my-orders", {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      setOrders(res.data.orders);
    } catch (err) {
      console.log(err);
      alert("Failed to load orders");
    }
  };

  return (
    <>
      <Navbar />

      <div className="max-w-6xl mx-auto pt-32 px-8 pb-20">

        <h1 className="text-5xl font-bold text-green-800 mb-10">
          My Orders
        </h1>

        {orders.length === 0 ? (
          <h2 className="text-center text-2xl text-gray-500">
            No Orders Found
          </h2>
        ) : (
          <div className="space-y-8">

            {orders.map((order) => (

              <div
                key={order._id}
                className="bg-white rounded-xl shadow-lg p-6"
              >

                <div className="flex justify-between items-center">

                  <h2 className="text-2xl font-bold">
                    Order #{order._id.slice(-6)}
                  </h2>

                  <span
                    className={`px-4 py-2 rounded-full text-white
                    ${
                      order.status === "Pending"
                        ? "bg-yellow-500"
                        : order.status === "Processing"
                        ? "bg-blue-600"
                        : order.status === "Shipped"
                        ? "bg-purple-600"
                        : "bg-green-600"
                    }`}
                  >
                    {order.status}
                  </span>

                </div>

                <p className="mt-4 font-semibold">
                  Total: ₹ {order.totalAmount}
                </p>

                <p className="text-gray-500">
                  {new Date(order.createdAt).toLocaleString()}
                </p>

                <hr className="my-5" />

                {order.products.map((item) => (

                  <div
                    key={item._id}
                    className="flex justify-between py-2"
                  >
                    <span>
                      {item.product?.name}
                    </span>

                    <span>
                      Qty: {item.quantity}
                    </span>

                  </div>

                ))}

              </div>

            ))}

          </div>
        )}

      </div>
    </>
  );
}

export default MyOrders;