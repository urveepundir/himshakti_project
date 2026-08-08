import { useEffect, useState } from "react";
import adminAPI from "../services/adminApi";

function Orders() {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchOrders();
  }, []);

  const fetchOrders = async () => {
    try {
      const res = await adminAPI.get("/orders");
      setOrders(res.data.orders);
    } catch (err) {
      console.log(err);
      alert("Failed to load orders");
    } finally {
      setLoading(false);
    }
  };

  const updateStatus = async (id, status) => {
    try {
      await adminAPI.put(`/orders/${id}`, {
        status,
      });

      fetchOrders();

      alert("Order Status Updated");
    } catch (err) {
      console.log(err);
      alert("Failed to update order");
    }
  };

  return (
    <div className="p-8">

      <h1 className="text-4xl font-bold text-green-800 mb-8">
        Orders Management
      </h1>

      {loading ? (
        <h2>Loading...</h2>
      ) : (
        <div className="overflow-x-auto">

          <table className="w-full bg-white rounded-xl shadow">

            <thead className="bg-green-700 text-white">

              <tr>
                <th className="p-4">Order ID</th>
                <th>Customer</th>
                <th>Total</th>
                <th>Status</th>
                <th>Date</th>
                <th>Products</th>
                <th>Action</th>
              </tr>

            </thead>

            <tbody>

              {orders.map((order) => (

                <tr
                  key={order._id}
                  className="border-b text-center"
                >

                  <td className="p-4">
                    {order._id.slice(-6)}
                  </td>

                  <td>
                    {order.customer?.name || "Unknown"}
                  </td>

                  <td>
                    ₹ {order.totalAmount}
                  </td>

                  <td>

                    <span
                      className={`px-3 py-1 rounded-full text-white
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

                  </td>

                  <td>
                    {new Date(order.createdAt).toLocaleDateString()}
                  </td>

                  <td>

                    {order.products.map((item) => (
                      <div key={item._id}>
                        {item.product?.name} × {item.quantity}
                      </div>
                    ))}

                  </td>

                  <td>

                    <select
                      value={order.status}
                      onChange={(e) =>
                        updateStatus(order._id, e.target.value)
                      }
                      className="border rounded-lg px-3 py-2"
                    >
                      <option value="Pending">Pending</option>
                      <option value="Processing">Processing</option>
                      <option value="Shipped">Shipped</option>
                      <option value="Delivered">Delivered</option>
                    </select>

                  </td>

                </tr>

              ))}

            </tbody>

          </table>

        </div>
      )}

    </div>
  );
}

export default Orders;