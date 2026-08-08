import { NavLink } from "react-router-dom";
import {
  FaHome,
  FaBoxOpen,
  FaTags,
  FaWarehouse,
  FaClipboardList,
  FaRobot,
  FaSignOutAlt,
} from "react-icons/fa";

function Sidebar() {
  const menu = [
    { name: "Dashboard", icon: <FaHome />, path: "/admin" },
    { name: "Products", icon: <FaBoxOpen />, path: "/admin/products" },
    { name: "Categories", icon: <FaTags />, path: "/admin/categories" },
    { name: "Inventory", icon: <FaWarehouse />, path: "/admin/inventory" },
    { name: "Orders", icon: <FaClipboardList />, path: "/admin/orders" },
    { name: "AI Analytics", icon: <FaRobot />, path: "/admin/ai" },
  ];

  return (
    <aside className="w-64 bg-green-900 text-white min-h-screen p-6">

      <h1 className="text-3xl font-bold mb-10">
        🌿 HimShakti
      </h1>

      <nav className="space-y-3">

        {menu.map((item) => (
          <NavLink
            key={item.name}
            to={item.path}
            className={({ isActive }) =>
              `flex items-center gap-3 px-4 py-3 rounded-lg transition ${
                isActive
                  ? "bg-green-700"
                  : "hover:bg-green-800"
              }`
            }
          >
            {item.icon}
            {item.name}
          </NavLink>
        ))}

      </nav>

      <button className="flex items-center gap-3 mt-10 px-4 py-3 w-full bg-red-600 rounded-lg hover:bg-red-700">
        <FaSignOutAlt />
        Logout
      </button>

    </aside>
  );
}

export default Sidebar;