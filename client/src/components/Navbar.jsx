import React, { useState } from "react";
import {
  NavLink,
  Link,
  useNavigate,
} from "react-router-dom";

import {
  FaLeaf,
  FaShoppingCart,
  FaUserCircle,
  FaBars,
  FaTimes,
} from "react-icons/fa";

import { useAuth } from "../context/AuthContext";

const Navbar = () => {
  const navigate = useNavigate();

  const { user, logout } = useAuth();

  const [menuOpen, setMenuOpen] = useState(false);

  const handleLogout = () => {
    logout();
    navigate("/login");
    setMenuOpen(false);
  };

  const navLinkStyle = ({ isActive }) =>
    isActive
      ? "text-green-300 font-semibold"
      : "text-white hover:text-green-300 transition";

  return (
    <nav className="fixed top-0 left-0 w-full z-50 backdrop-blur-lg bg-black/30 shadow-lg">

      <div className="max-w-7xl mx-auto px-6">

        <div className="flex justify-between items-center h-20">

          {/* Logo */}

          <Link
            to="/"
            className="flex items-center gap-3"
          >
            <FaLeaf className="text-4xl text-green-400" />

            <div>
              <h1 className="text-2xl font-bold text-white">
                HimShakti AI
              </h1>

              <p className="text-xs text-green-200">
                Authentic Himalayan Products
              </p>
            </div>
          </Link>

          {/* Desktop Menu */}

          <div className="hidden lg:flex items-center gap-8">

            <NavLink
              to="/"
              className={navLinkStyle}
            >
              Home
            </NavLink>

            <NavLink
              to="/products"
              className={navLinkStyle}
            >
              Products
            </NavLink>

            <NavLink
              to="/about"
              className={navLinkStyle}
            >
              About
            </NavLink>
            <Link to="/wishlist">
  ❤️ Wishlist
</Link>

            <NavLink
              to="/contact"
              className={navLinkStyle}
            >
              Contact
            </NavLink>
                        {/* Authentication Links */}

            {!user ? (
              <>
                <NavLink
                  to="/login"
                  className={navLinkStyle}
                >
                  Login
                </NavLink>

                <Link
                  to="/register"
                  className="bg-green-600 hover:bg-green-700 text-white px-5 py-2 rounded-full transition duration-300"
                >
                  Register
                </Link>
              </>
            ) : (
              <>
                {/* Admin Dashboard */}

                {user.role === "admin" && (
                  <NavLink
                    to="/admin"
                    className={navLinkStyle}
                  >
                    Admin Dashboard
                  </NavLink>
                )}

                {/* My Orders */}

                <NavLink
                  to="/orders"
                  className={navLinkStyle}
                >
                  My Orders
                </NavLink>

                {/* Profile */}

                <NavLink
                  to="/profile"
                  className="flex items-center gap-2 text-white hover:text-green-300 transition"
                >
                  <FaUserCircle className="text-xl" />
                  <span>{user.name}</span>
                </NavLink>

                {/* Cart */}

                <NavLink
                  to="/cart"
                  className="relative text-white hover:text-green-300 transition"
                >
                  <FaShoppingCart className="text-2xl" />

                  {/* Replace 0 with cart item count later */}
                  <span className="absolute -top-2 -right-2 bg-red-500 text-white text-xs rounded-full w-5 h-5 flex items-center justify-center">
                    0
                  </span>
                </NavLink>

                {/* Logout */}

                <button
                  onClick={handleLogout}
                  className="bg-red-500 hover:bg-red-600 px-5 py-2 rounded-full text-white transition"
                >
                  Logout
                </button>
              </>
            )}

          </div>

          {/* Mobile Menu Button */}

          <button
            onClick={() => setMenuOpen(!menuOpen)}
            className="lg:hidden text-white text-3xl"
          >
            {menuOpen ? <FaTimes /> : <FaBars />}
          </button>

        </div>
      </div>
            {/* ================= MOBILE MENU ================= */}

      {menuOpen && (
        <div className="lg:hidden bg-black/90 backdrop-blur-lg border-t border-white/10">

          <div className="flex flex-col px-6 py-6 space-y-5">

            <NavLink
              to="/"
              className={navLinkStyle}
              onClick={() => setMenuOpen(false)}
            >
              Home
            </NavLink>

            <NavLink
              to="/products"
              className={navLinkStyle}
              onClick={() => setMenuOpen(false)}
            >
              Products
            </NavLink>

            <NavLink
              to="/about"
              className={navLinkStyle}
              onClick={() => setMenuOpen(false)}
            >
              About
            </NavLink>

            <NavLink
              to="/contact"
              className={navLinkStyle}
              onClick={() => setMenuOpen(false)}
            >
              Contact
            </NavLink>

            {!user ? (
              <>
                <NavLink
                  to="/login"
                  className={navLinkStyle}
                  onClick={() => setMenuOpen(false)}
                >
                  Login
                </NavLink>

                <NavLink
                  to="/register"
                  className="bg-green-600 hover:bg-green-700 text-white px-5 py-3 rounded-xl text-center transition"
                  onClick={() => setMenuOpen(false)}
                >
                  Register
                </NavLink>
              </>
            ) : (
              <>
                {user.role === "admin" && (
                  <NavLink
                    to="/admin"
                    className={navLinkStyle}
                    onClick={() => setMenuOpen(false)}
                  >
                    Admin Dashboard
                  </NavLink>
                )}

                <NavLink
                  to="/orders"
                  className={navLinkStyle}
                  onClick={() => setMenuOpen(false)}
                >
                  My Orders
                </NavLink>

                <NavLink
                  to="/profile"
                  className={navLinkStyle}
                  onClick={() => setMenuOpen(false)}
                >
                  <div className="flex items-center gap-2">
                    <FaUserCircle />
                    <span>{user.name}</span>
                  </div>
                </NavLink>

                <NavLink
                  to="/cart"
                  className={navLinkStyle}
                  onClick={() => setMenuOpen(false)}
                >
                  <div className="flex items-center gap-2">
                    <FaShoppingCart />
                    <span>Cart</span>
                  </div>
                </NavLink>

                <button
                  onClick={handleLogout}
                  className="bg-red-500 hover:bg-red-600 text-white py-3 rounded-xl transition"
                >
                  Logout
                </button>
              </>
            )}

          </div>

        </div>
      )}

    </nav>
  );
};

export default Navbar;