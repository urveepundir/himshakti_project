import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import {
  FaUser,
  FaEnvelope,
  FaPhone,
  FaLock,
  FaEye,
  FaEyeSlash,
  FaLeaf,
} from "react-icons/fa";

import API from "../services/api";
import { useAuth } from "../context/AuthContext";

const Register = () => {
  const navigate = useNavigate();
  const { login } = useAuth();

  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  const [loading, setLoading] = useState(false);

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    password: "",
    confirmPassword: "",
  });

  const [errors, setErrors] = useState({});
  const [message, setMessage] = useState({
    type: "",
    text: "",
  });

  const validate = () => {
    const err = {};

    if (!formData.name.trim()) {
      err.name = "Full Name is required";
    }

    if (!formData.email.trim()) {
      err.email = "Email is required";
    } else if (
      !/^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i.test(formData.email)
    ) {
      err.email = "Invalid email address";
    }

    if (!formData.phone.trim()) {
      err.phone = "Phone number is required";
    } else if (!/^[0-9]{10}$/.test(formData.phone)) {
      err.phone = "Phone number must be 10 digits";
    }

    if (!formData.password) {
      err.password = "Password is required";
    } else if (formData.password.length < 6) {
      err.password = "Password must be at least 6 characters";
    }

    if (!formData.confirmPassword) {
      err.confirmPassword = "Confirm Password is required";
    } else if (formData.password !== formData.confirmPassword) {
      err.confirmPassword = "Passwords do not match";
    }

    setErrors(err);

    return Object.keys(err).length === 0;
  };

  const handleChange = (e) => {
    setFormData((prev) => ({
      ...prev,
      [e.target.name]: e.target.value,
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

      const { data } = await API.post("/auth/register", {
        name: formData.name,
        email: formData.email,
        phone: formData.phone,
        password: formData.password,
      });

      setMessage({
        type: "success",
        text: data.message || "Registration successful!",
      });

      setTimeout(() => {
        navigate("/login");
      }, 1500);

    } catch (error) {
      setMessage({
        type: "error",
        text:
          error.response?.data?.message ||
          "Registration failed",
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen grid lg:grid-cols-2">

      {/* LEFT PANEL */}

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
            Join the Himalayan Revolution
          </h2>

          <p className="text-lg leading-8 text-green-100 max-w-lg">
            Create your account to shop authentic Himalayan products,
            save your cart, track orders, and receive personalized
            recommendations.
          </p>

          <div className="mt-12 space-y-4 text-lg">
            <p>🌿 Organic Products</p>
            <p>🏔️ Himalayan Farmers</p>
            <p>🤖 AI Recommendations</p>
            <p>🚚 Fast Delivery</p>
          </div>

        </div>

      </div>

      {/* RIGHT PANEL */}

      <div className="flex items-center justify-center bg-green-50 px-6 py-10">

        <div className="w-full max-w-md bg-white rounded-3xl shadow-2xl p-8">

          <div className="text-center mb-8">
            <h2 className="text-4xl font-bold text-green-700">
              Create Account
            </h2>

            <p className="text-gray-500 mt-2">
              Register to start shopping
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

          <form onSubmit={handleSubmit} className="space-y-5">

            {/* Full Name */}

            <div>
              <label className="block mb-2 font-semibold text-gray-700">
                Full Name
              </label>

              <div className="relative">
                <FaUser className="absolute left-4 top-4 text-gray-400" />

                <input
                  type="text"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  placeholder="Enter your full name"
                  className="w-full border border-gray-300 rounded-xl py-3 pl-12 pr-4 focus:outline-none focus:ring-2 focus:ring-green-500"
                />
              </div>

              {errors.name && (
                <p className="text-red-500 text-sm mt-2">
                  {errors.name}
                </p>
              )}
            </div>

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

            {/* Phone */}

            <div>
              <label className="block mb-2 font-semibold text-gray-700">
                Phone Number
              </label>

              <div className="relative">
                <FaPhone className="absolute left-4 top-4 text-gray-400" />

                <input
                  type="tel"
                  name="phone"
                  value={formData.phone}
                  onChange={handleChange}
                  placeholder="Enter your phone number"
                  className="w-full border border-gray-300 rounded-xl py-3 pl-12 pr-4 focus:outline-none focus:ring-2 focus:ring-green-500"
                />
              </div>

              {errors.phone && (
                <p className="text-red-500 text-sm mt-2">
                  {errors.phone}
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
                  placeholder="Enter password"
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

            {/* Confirm Password */}

            <div>
              <label className="block mb-2 font-semibold text-gray-700">
                Confirm Password
              </label>

              <div className="relative">
                <FaLock className="absolute left-4 top-4 text-gray-400" />

                <input
                  type={showConfirmPassword ? "text" : "password"}
                  name="confirmPassword"
                  value={formData.confirmPassword}
                  onChange={handleChange}
                  placeholder="Confirm password"
                  className="w-full border border-gray-300 rounded-xl py-3 pl-12 pr-12 focus:outline-none focus:ring-2 focus:ring-green-500"
                />

                <button
                  type="button"
                  onClick={() =>
                    setShowConfirmPassword(!showConfirmPassword)
                  }
                  className="absolute right-4 top-3.5 text-gray-500"
                >
                  {showConfirmPassword ? (
                    <FaEyeSlash />
                  ) : (
                    <FaEye />
                  )}
                </button>
              </div>

              {errors.confirmPassword && (
                <p className="text-red-500 text-sm mt-2">
                  {errors.confirmPassword}
                </p>
              )}
            </div>

            {/* Register Button */}

            <button
              type="submit"
              disabled={loading}
              className="w-full bg-green-600 hover:bg-green-700 disabled:bg-green-400 text-white py-3 rounded-xl font-semibold transition flex justify-center items-center"
            >
              {loading ? (
                <>
                  <span className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin mr-2"></span>
                  Creating Account...
                </>
              ) : (
                "Create Account"
              )}
            </button>
                        {/* Login Link */}

            <div className="text-center mt-6">
              <p className="text-gray-600">
                Already have an account?{" "}
                <Link
                  to="/login"
                  className="text-green-600 font-semibold hover:text-green-700 hover:underline"
                >
                  Login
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

export default Register;