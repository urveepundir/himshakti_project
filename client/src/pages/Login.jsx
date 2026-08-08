import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import {
  FaEnvelope,
  FaLock,
  FaEye,
  FaEyeSlash,
  FaLeaf,
} from "react-icons/fa";

import API from "../services/api"; // Change path if your API file is elsewhere
import { useAuth } from "../context/AuthContext"; // Change path if needed

const Login = () => {
  const navigate = useNavigate();
  const { login } = useAuth();

  const [showPassword, setShowPassword] = useState(false);

  const [loading, setLoading] = useState(false);

  const [formData, setFormData] = useState({
    email: "",
    password: "",
    remember: false,
  });

  const [errors, setErrors] = useState({});
  const [message, setMessage] = useState({
    type: "",
    text: "",
  });

  const validate = () => {
    const newErrors = {};

    if (!formData.email.trim()) {
      newErrors.email = "Email is required";
    } else if (
      !/^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i.test(formData.email)
    ) {
      newErrors.email = "Enter a valid email address";
    }

    if (!formData.password.trim()) {
      newErrors.password = "Password is required";
    }

    setErrors(newErrors);

    return Object.keys(newErrors).length === 0;
  };

  const handleChange = (e) => {
    const { name, value, checked, type } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: type === "checkbox" ? checked : value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    setMessage({
      type: "",
      text: "",
    });

    if (!validate()) return;

    try {
      setLoading(true);

      const { data } = await API.post("/auth/login", {
        email: formData.email,
        password: formData.password,
      });

      localStorage.setItem("token", data.token);
      localStorage.setItem("user", JSON.stringify(data.user));

      login(data.user, data.token);

      setMessage({
        type: "success",
        text: "Login successful!",
      });

      setTimeout(() => {
        if (data.user.role === "admin") {
          navigate("/admin");
        } else {
          navigate("/");
        }
      }, 1000);
    } catch (error) {
      setMessage({
        type: "error",
        text:
          error.response?.data?.message ||
          "Invalid email or password.",
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen grid lg:grid-cols-2">

      {/* ================= LEFT PANEL ================= */}

      <div className="hidden lg:flex relative bg-gradient-to-br from-green-700 via-green-600 to-emerald-800 text-white p-12 overflow-hidden">

        <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1464226184884-fa280b87c399?auto=format&fit=crop&w=1600&q=80')] bg-cover bg-center opacity-20"></div>

        <div className="relative z-10 flex flex-col justify-center">

          <div className="flex items-center gap-3 mb-6">
            <FaLeaf className="text-5xl" />

            <h1 className="text-5xl font-bold">
              HimShakti AI
            </h1>
          </div>

          <h2 className="text-3xl font-semibold mb-6">
            Authentic Himalayan Products
          </h2>

          <p className="text-lg leading-8 text-green-100 max-w-lg">
            Welcome back! Login to explore premium Himalayan products,
            manage your personalized cart, track your orders, and enjoy a
            smarter shopping experience powered by HimShakti AI.
          </p>

          <div className="mt-12 space-y-4 text-lg">
            <p>🌿 100% Natural Products</p>
            <p>🏔️ Directly from Himalayan Farmers</p>
            <p>🤖 AI Powered Recommendations</p>
            <p>🚚 Fast & Secure Delivery</p>
          </div>

        </div>

      </div>

      {/* ================= RIGHT PANEL ================= */}

      <div className="flex items-center justify-center bg-green-50 px-6 py-10">
        <div className="w-full max-w-md bg-white rounded-3xl shadow-2xl p-8">
          <div className="text-center mb-8">
            <h2 className="text-4xl font-bold text-green-700">
              Welcome Back
            </h2>

            <p className="text-gray-500 mt-2">
              Sign in to continue to your account
            </p>
          </div>
                    {message.text && (
            <div
              className={`mb-6 rounded-xl p-4 text-sm font-medium ${
                message.type === "success"
                  ? "bg-green-100 text-green-700 border border-green-300"
                  : "bg-red-100 text-red-700 border border-red-300"
              }`}
            >
              {message.text}
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-6">

            {/* Email */}

            <div>
              <label className="block mb-2 font-semibold text-gray-700">
                Email Address
              </label>

              <div className="relative">
                <FaEnvelope className="absolute left-4 top-4 text-gray-400" />

                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  placeholder="Enter your email"
                  className="w-full border border-gray-300 rounded-xl py-3 pl-12 pr-4 focus:outline-none focus:ring-2 focus:ring-green-500"
                />
              </div>

              {errors.email && (
                <p className="text-red-500 text-sm mt-2">
                  {errors.email}
                </p>
              )}
            </div>

            {/* Password */}

            <div>
              <label className="block mb-2 font-semibold text-gray-700">
                Password
              </label>

              <div className="relative">
                <FaLock className="absolute left-4 top-4 text-gray-400" />

                <input
                  type={showPassword ? "text" : "password"}
                  name="password"
                  value={formData.password}
                  onChange={handleChange}
                  placeholder="Enter your password"
                  className="w-full border border-gray-300 rounded-xl py-3 pl-12 pr-12 focus:outline-none focus:ring-2 focus:ring-green-500"
                />

                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-4 top-3.5 text-gray-500"
                >
                  {showPassword ? <FaEyeSlash /> : <FaEye />}
                </button>
              </div>

              {errors.password && (
                <p className="text-red-500 text-sm mt-2">
                  {errors.password}
                </p>
              )}
            </div>

            {/* Remember + Forgot */}

            <div className="flex justify-between items-center">

              <label className="flex items-center gap-2 text-sm text-gray-600">
                <input
                  type="checkbox"
                  name="remember"
                  checked={formData.remember}
                  onChange={handleChange}
                  className="accent-green-600"
                />
                Remember Me
              </label>

              <Link
                to="/forgot-password"
                className="text-green-600 hover:underline text-sm"
              >
                Forgot Password?
              </Link>

            </div>

            {/* Login Button */}

            <button
              type="submit"
              disabled={loading}
              className="w-full bg-green-600 hover:bg-green-700 disabled:bg-green-400 text-white font-semibold py-3 rounded-xl transition duration-300 flex justify-center items-center"
            >
              {loading ? (
                <>
                  <span className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin mr-2"></span>
                  Logging In...
                </>
              ) : (
                "Login"
              )}
            </button>
                        {/* Register Link */}

            <div className="text-center mt-6">
              <p className="text-gray-600">
                Don't have an account?{" "}
                <Link
                  to="/register"
                  className="text-green-600 font-semibold hover:text-green-700 hover:underline"
                >
                  Register
                </Link>
              </p>
            </div>

          </form>

          {/* Mobile Branding */}

          <div className="lg:hidden mt-10 border-t pt-6 text-center">
            <div className="flex justify-center items-center gap-2 mb-3">
              <FaLeaf className="text-3xl text-green-600" />
              <h2 className="text-2xl font-bold text-green-700">
                HimShakti AI
              </h2>
            </div>

            <p className="text-gray-500">
              Authentic Himalayan Products
            </p>
          </div>

        </div>
      </div>

    </div>
  );
};

export default Login;