import React, { useState } from "react";
import {
  FaPhoneAlt,
  FaEnvelope,
  FaMapMarkerAlt,
  FaClock,
} from "react-icons/fa";

const Contact = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    subject: "",
    message: "",
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    alert("Thank you! Your message has been sent.");

    setFormData({
      name: "",
      email: "",
      phone: "",
      subject: "",
      message: "",
    });
  };

  return (
    <div className="bg-green-50">

      {/* ================= HERO ================= */}

      <section
        className="relative h-[60vh] flex items-center justify-center bg-cover bg-center"
        style={{
          backgroundImage:
            "url('https://images.unsplash.com/photo-1464226184884-fa280b87c399?auto=format&fit=crop&w=1600&q=80')",
        }}
      >
        <div className="absolute inset-0 bg-black/60"></div>

        <div className="relative text-center text-white px-5">
          <h1 className="text-5xl md:text-6xl font-bold">
            Contact Us
          </h1>

          <p className="mt-5 text-xl max-w-2xl mx-auto">
            We'd love to hear from you. Reach out to our team for
            farming support, AI solutions, or partnership opportunities.
          </p>
        </div>
      </section>

      {/* ================= CONTACT INFO ================= */}

      <section className="py-20 px-6">

        <div className="max-w-7xl mx-auto">

          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-green-700">
              Get In Touch
            </h2>

            <p className="mt-4 text-gray-600 text-lg">
              Our team is always ready to help you.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">

            <div className="bg-white rounded-3xl shadow-lg p-8 text-center hover:-translate-y-2 hover:shadow-2xl transition">

              <FaPhoneAlt className="text-4xl text-green-600 mx-auto mb-5" />

              <h3 className="font-bold text-xl mb-2">
                Phone
              </h3>

              <p className="text-gray-600">
                +91 98765 43210
              </p>

            </div>

            <div className="bg-white rounded-3xl shadow-lg p-8 text-center hover:-translate-y-2 hover:shadow-2xl transition">

              <FaEnvelope className="text-4xl text-green-600 mx-auto mb-5" />

              <h3 className="font-bold text-xl mb-2">
                Email
              </h3>

              <p className="text-gray-600">
                support@himshaktiai.com
              </p>

            </div>

            <div className="bg-white rounded-3xl shadow-lg p-8 text-center hover:-translate-y-2 hover:shadow-2xl transition">

              <FaMapMarkerAlt className="text-4xl text-green-600 mx-auto mb-5" />

              <h3 className="font-bold text-xl mb-2">
                Office
              </h3>

              <p className="text-gray-600">
                Dehradun, Uttarakhand, India
              </p>

            </div>

            <div className="bg-white rounded-3xl shadow-lg p-8 text-center hover:-translate-y-2 hover:shadow-2xl transition">

              <FaClock className="text-4xl text-green-600 mx-auto mb-5" />

              <h3 className="font-bold text-xl mb-2">
                Working Hours
              </h3>

              <p className="text-gray-600">
                Mon - Sat
                <br />
                9:00 AM - 6:00 PM
              </p>

            </div>

          </div>

        </div>

      </section>
            {/* ================= CONTACT FORM ================= */}

      <section className="py-20 px-6 bg-white">
        <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-12 items-start">

          {/* Left Content */}

          <div>
            <h2 className="text-4xl font-bold text-green-700 mb-6">
              Send Us a Message
            </h2>

            <p className="text-gray-600 text-lg leading-8 mb-8">
              Whether you're a farmer seeking AI-powered agricultural
              guidance, a partner looking to collaborate, or simply have a
              question, we'd be happy to hear from you. Fill out the form and
              our team will get back to you as soon as possible.
            </p>

            <div className="bg-green-50 rounded-3xl p-8 shadow-lg">
              <h3 className="text-2xl font-semibold text-green-700 mb-4">
                Why Contact HimShakti AI?
              </h3>

              <ul className="space-y-4 text-gray-700">
                <li>✅ AI-based Crop Recommendations</li>
                <li>✅ Plant Disease Detection</li>
                <li>✅ Weather Forecast Assistance</li>
                <li>✅ Sustainable Farming Guidance</li>
                <li>✅ Technical & Customer Support</li>
              </ul>
            </div>
          </div>

          {/* Contact Form */}

          <div className="bg-green-50 rounded-3xl shadow-xl p-8">

            <form onSubmit={handleSubmit} className="space-y-6">

              <div>
                <label className="block font-semibold mb-2">
                  Full Name
                </label>

                <input
                  type="text"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  required
                  placeholder="Enter your full name"
                  className="w-full border border-gray-300 rounded-xl px-4 py-3 focus:ring-2 focus:ring-green-500 focus:outline-none"
                />
              </div>

              <div>
                <label className="block font-semibold mb-2">
                  Email Address
                </label>

                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  required
                  placeholder="Enter your email"
                  className="w-full border border-gray-300 rounded-xl px-4 py-3 focus:ring-2 focus:ring-green-500 focus:outline-none"
                />
              </div>

              <div>
                <label className="block font-semibold mb-2">
                  Phone Number
                </label>

                <input
                  type="tel"
                  name="phone"
                  value={formData.phone}
                  onChange={handleChange}
                  placeholder="Enter your phone number"
                  className="w-full border border-gray-300 rounded-xl px-4 py-3 focus:ring-2 focus:ring-green-500 focus:outline-none"
                />
              </div>

              <div>
                <label className="block font-semibold mb-2">
                  Subject
                </label>

                <input
                  type="text"
                  name="subject"
                  value={formData.subject}
                  onChange={handleChange}
                  required
                  placeholder="Enter subject"
                  className="w-full border border-gray-300 rounded-xl px-4 py-3 focus:ring-2 focus:ring-green-500 focus:outline-none"
                />
              </div>

              <div>
                <label className="block font-semibold mb-2">
                  Message
                </label>

                <textarea
                  rows="6"
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  required
                  placeholder="Write your message..."
                  className="w-full border border-gray-300 rounded-xl px-4 py-3 resize-none focus:ring-2 focus:ring-green-500 focus:outline-none"
                ></textarea>
              </div>

              <button
                type="submit"
                className="w-full bg-green-600 hover:bg-green-700 text-white font-semibold py-4 rounded-xl transition duration-300 shadow-lg"
              >
                Send Message
              </button>

            </form>

          </div>

        </div>
      </section>
            {/* ================= GOOGLE MAP ================= */}

      <section className="py-20 px-6 bg-green-50">
        <div className="max-w-7xl mx-auto">

          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold text-green-700">
              Visit Our Office
            </h2>

            <p className="mt-4 text-lg text-gray-600">
              We welcome farmers, partners, and organizations to connect with us.
            </p>
          </div>

          <div className="rounded-3xl overflow-hidden shadow-2xl">
            <iframe
              title="HimShakti AI Location"
              src="https://www.google.com/maps?q=Dehradun,Uttarakhand&output=embed"
              width="100%"
              height="450"
              loading="lazy"
              allowFullScreen
              className="border-0"
            ></iframe>
          </div>

        </div>
      </section>

      {/* ================= FAQ ================= */}

      <section className="py-20 px-6 bg-white">

        <div className="max-w-5xl mx-auto">

          <h2 className="text-4xl font-bold text-center text-green-700 mb-14">
            Frequently Asked Questions
          </h2>

          <div className="space-y-6">

            <div className="bg-green-50 rounded-2xl p-6 shadow">
              <h3 className="font-bold text-xl mb-3">
                What is HimShakti AI?
              </h3>

              <p className="text-gray-700 leading-7">
                HimShakti AI is an AI-powered agriculture platform that helps
                farmers with crop recommendations, disease detection, weather
                insights, and sustainable farming guidance.
              </p>
            </div>

            <div className="bg-green-50 rounded-2xl p-6 shadow">
              <h3 className="font-bold text-xl mb-3">
                Is the platform free?
              </h3>

              <p className="text-gray-700 leading-7">
                Yes. Most of our core services are available free for farmers,
                while advanced features may be introduced in the future.
              </p>
            </div>

            <div className="bg-green-50 rounded-2xl p-6 shadow">
              <h3 className="font-bold text-xl mb-3">
                How quickly will I receive a response?
              </h3>

              <p className="text-gray-700 leading-7">
                Our support team generally responds within 24 hours on working
                days.
              </p>
            </div>

          </div>

        </div>

      </section>

      {/* ================= SOCIAL SECTION ================= */}

      <section className="py-20 bg-green-700 text-white text-center px-6">

        <div className="max-w-4xl mx-auto">

          <h2 className="text-4xl font-bold mb-6">
            Stay Connected
          </h2>

          <p className="text-lg text-green-100 mb-10">
            Follow HimShakti AI for agricultural tips, AI innovations,
            weather updates, and farming success stories.
          </p>

          <div className="flex justify-center gap-6 flex-wrap">

            <a
              href="#"
              className="bg-white text-green-700 px-6 py-3 rounded-full font-semibold hover:bg-green-100 transition"
            >
              Facebook
            </a>

            <a
              href="#"
              className="bg-white text-green-700 px-6 py-3 rounded-full font-semibold hover:bg-green-100 transition"
            >
              Instagram
            </a>

            <a
              href="#"
              className="bg-white text-green-700 px-6 py-3 rounded-full font-semibold hover:bg-green-100 transition"
            >
              LinkedIn
            </a>

            <a
              href="#"
              className="bg-white text-green-700 px-6 py-3 rounded-full font-semibold hover:bg-green-100 transition"
            >
              YouTube
            </a>

          </div>

        </div>

      </section>

      {/* ================= FOOTER ================= */}

      <footer className="bg-gray-900 text-gray-300 py-14 px-6">

        <div className="max-w-7xl mx-auto grid md:grid-cols-3 gap-10">

          <div>
            <h2 className="text-3xl font-bold text-white mb-4">
              HimShakti AI
            </h2>

            <p className="leading-7">
              Empowering Himalayan farmers through Artificial Intelligence,
              smart agriculture, and sustainable farming solutions.
            </p>
          </div>

          <div>
            <h3 className="text-xl font-semibold text-white mb-4">
              Quick Links
            </h3>

            <ul className="space-y-3">
              <li>
                <a href="/" className="hover:text-green-400">
                  Home
                </a>
              </li>

              <li>
                <a href="/about" className="hover:text-green-400">
                  About
                </a>
              </li>

              <li>
                <a href="/contact" className="hover:text-green-400">
                  Contact
                </a>
              </li>

              <li>
                <a href="/services" className="hover:text-green-400">
                  Services
                </a>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="text-xl font-semibold text-white mb-4">
              Contact
            </h3>

            <p>Email: support@himshaktiai.com</p>
            <p>Phone: +91 98765 43210</p>
            <p>Dehradun, Uttarakhand, India</p>
          </div>

        </div>

        <div className="border-t border-gray-700 mt-10 pt-6 text-center text-gray-400">
          © {new Date().getFullYear()} HimShakti AI. All Rights Reserved.
        </div>

      </footer>

    </div>
  );
};

export default Contact;