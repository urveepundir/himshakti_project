import { useEffect, useState } from "react";
import DashboardCard from "../components/DashboardCard";
import adminAPI from "../services/adminApi";

function Dashboard() {
  const [stats, setStats] = useState({
    products: 0,
    categories: 0,
    orders: 0,
    revenue: 0,
    users: 0,
  });

  const [recentOrders, setRecentOrders] = useState([]);
  const [lowStock, setLowStock] = useState([]);

  useEffect(() => {
    loadDashboard();
  }, []);

  const loadDashboard = async () => {
    try {
      const [
        productsRes,
        categoriesRes,
        ordersRes,
        usersRes,
      ] = await Promise.all([
        adminAPI.get("/products"),
        adminAPI.get("/categories"),
        adminAPI.get("/orders"),
        adminAPI.get("/users"),
      ]);

      const revenue = ordersRes.data.orders.reduce(
        (sum, order) => sum + order.totalAmount,
        0
      );

      setStats({
        products: productsRes.data.products.length,
        categories: categoriesRes.data.categories.length,
        orders: ordersRes.data.orders.length,
        revenue,
        users: usersRes.data.users.length,
      });

      setRecentOrders(
        ordersRes.data.orders.slice(0, 5)
      );

      setLowStock(
        productsRes.data.products.filter(
          (item) => item.stock <= 5
        )
      );

    } catch (err) {
      console.log(err);
    }
  };

  return (
    <div className="p-8">

      <h1 className="text-4xl font-bold text-green-800 mb-8">
        Dashboard
      </h1>

      {/* Cards */}

      <div className="grid md:grid-cols-2 lg:grid-cols-5 gap-6 mb-10">

        <DashboardCard
          title="Products"
          value={stats.products}
        />

        <DashboardCard
          title="Categories"
          value={stats.categories}
        />

        <DashboardCard
          title="Orders"
          value={stats.orders}
        />

        <DashboardCard
          title="Revenue"
          value={`₹${stats.revenue}`}
        />

        <DashboardCard
          title="Users"
          value={stats.users}
        />

      </div>

      {/* Widgets */}

      <div className="grid lg:grid-cols-2 gap-8">

        {/* Recent Orders */}

        <div className="bg-white rounded-xl shadow p-6">

          <h2 className="text-2xl font-bold text-green-700 mb-5">
            📦 Recent Orders
          </h2>

          {recentOrders.length === 0 ? (
            <p>No Orders Yet</p>
          ) : (
            recentOrders.map((order) => (
              <div
                key={order._id}
                className="flex justify-between border-b py-3"
              >

                <div>
                  <p className="font-semibold">
                    #{order._id.slice(-6)}
                  </p>

                  <p className="text-sm text-gray-500">
                    {order.customer?.name}
                  </p>
                </div>

                <div>

                  <p>₹ {order.totalAmount}</p>

                  <p className="text-sm text-green-700">
                    {order.status}
                  </p>

                </div>

              </div>
            ))
          )}

        </div>

        {/* Low Stock */}

        <div className="bg-white rounded-xl shadow p-6">

          <h2 className="text-2xl font-bold text-red-600 mb-5">
            ⚠️ Low Stock Products
          </h2>

          {lowStock.length === 0 ? (
            <p>All Products Have Good Stock 🎉</p>
          ) : (
            lowStock.map((item) => (
              <div
                key={item._id}
                className="flex justify-between border-b py-3"
              >

                <p>{item.name}</p>

                <span className="font-bold text-red-600">
                  {item.stock}
                </span>

              </div>
            ))
          )}

        </div>

      </div>

    </div>
  );
}

export default Dashboard;