import React from "react";
import {
  FaLeaf,
  FaMountain,
  FaUsers,
  FaSeedling,
  FaAward,
  FaRobot,
  FaArrowRight,
} from "react-icons/fa";

const features = [
  {
    icon: <FaRobot className="text-4xl text-green-600" />,
    title: "AI Crop Recommendations",
    desc: "Smart suggestions based on weather, soil health, and crop history to maximize productivity.",
  },
  {
    icon: <FaLeaf className="text-4xl text-green-600" />,
    title: "Organic Farming Support",
    desc: "Helping farmers adopt sustainable and eco-friendly farming practices.",
  },
  {
    icon: <FaMountain className="text-4xl text-green-600" />,
    title: "Himalayan Expertise",
    desc: "Specially designed for farmers living in hilly and Himalayan regions.",
  },
  {
    icon: <FaUsers className="text-4xl text-green-600" />,
    title: "Farmer Community",
    desc: "Connect, learn, and grow with thousands of progressive farmers.",
  },
  {
    icon: <FaSeedling className="text-4xl text-green-600" />,
    title: "Smart Disease Detection",
    desc: "Detect crop diseases early using AI-powered image recognition.",
  },
  {
    icon: <FaAward className="text-4xl text-green-600" />,
    title: "Trusted by Farmers",
    desc: "Reliable recommendations backed by agricultural research and data.",
  },
];

const stats = [
  { number: "10K+", label: "Farmers Connected" },
  { number: "150+", label: "Villages Covered" },
  { number: "98%", label: "Prediction Accuracy" },
  { number: "24/7", label: "AI Assistance" },
];

const farmers = [
  {
    name: "Ramesh Negi",
    place: "Uttarakhand",
    image:
      "https://images.unsplash.com/photo-1500648767791-00dcc994a43b?auto=format&fit=crop&w=600&q=80",
    quote:
      "HimShakti AI helped me identify crop diseases early and increased my harvest significantly.",
  },
  {
    name: "Sunita Devi",
    place: "Himachal Pradesh",
    image:
      "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=600&q=80",
    quote:
      "Weather predictions and AI recommendations helped me reduce farming risks.",
  },
  {
    name: "Mahesh Rawat",
    place: "Chamoli",
    image:
      "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&w=600&q=80",
    quote:
      "A wonderful platform connecting technology with traditional farming.",
  },
];

const testimonials = [
  {
    name: "Anita Sharma",
    review:
      "The AI crop advisor is incredibly accurate and easy to use. Highly recommended!",
  },
  {
    name: "Vikas Singh",
    review:
      "This platform has transformed how we plan irrigation and fertilizer usage.",
  },
  {
    name: "Deepak Bisht",
    review:
      "Simple interface, powerful technology, and great support for farmers.",
  },
];

const About = () => {
  return (
    <div className="bg-green-50 text-gray-800">

      {/* ================= HERO SECTION ================= */}

      <section
        className="relative h-screen bg-cover bg-center flex items-center justify-center"
        style={{
          backgroundImage:
            "url('https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=1600&q=80')",
        }}
      >
        <div className="absolute inset-0 bg-black/55"></div>

        <div className="relative z-10 text-center px-6 max-w-5xl">
          <h1 className="text-5xl md:text-7xl font-extrabold text-white leading-tight">
            Empowering Himalayan Farmers
          </h1>

          <p className="mt-6 text-lg md:text-2xl text-gray-200">
            HimShakti AI combines Artificial Intelligence with sustainable
            farming practices to improve crop productivity, detect diseases,
            predict weather, and build a smarter future for agriculture.
          </p>

          <button className="mt-10 px-8 py-4 bg-green-600 hover:bg-green-700 transition duration-300 rounded-full text-white font-semibold shadow-xl flex items-center gap-3 mx-auto">
            Explore More
            <FaArrowRight />
          </button>
        </div>
      </section>

      {/* ================= OUR STORY ================= */}

      <section className="py-24 px-6">
        <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-14 items-center">

          <div>
            <img
              src="https://images.unsplash.com/photo-1464226184884-fa280b87c399?auto=format&fit=crop&w=900&q=80"
              alt="Farmer"
              className="rounded-3xl shadow-2xl hover:scale-105 transition duration-500"
            />
          </div>

          <div>
            <h2 className="text-4xl font-bold text-green-700 mb-6">
              Our Story
            </h2>

            <p className="text-lg leading-8 text-gray-700 mb-6">
              HimShakti AI was born from a vision to bridge the gap between
              traditional Himalayan farming and modern Artificial Intelligence.
              Farmers in mountainous regions often face unpredictable weather,
              difficult terrain, crop diseases, and limited access to timely
              agricultural guidance.
            </p>

            <p className="text-lg leading-8 text-gray-700 mb-6">
              Our platform leverages machine learning, weather intelligence,
              disease detection, and smart crop recommendations to help farmers
              make informed decisions. We believe technology should be simple,
              accessible, and impactful for every farmer.
            </p>

            <p className="text-lg leading-8 text-gray-700">
              Together, we aim to create a sustainable ecosystem where every
              farmer can improve productivity, reduce losses, and embrace
              digital agriculture with confidence.
            </p>
          </div>

        </div>
      </section>
            {/* ================= MISSION & VISION ================= */}

      <section className="py-24 bg-white px-6">
        <div className="max-w-7xl mx-auto">

          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-green-700">
              Mission & Vision
            </h2>

            <p className="mt-4 text-gray-600 text-lg">
              Building a smarter, sustainable, and technology-driven future
              for agriculture.
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-10">

            <div className="bg-green-50 rounded-3xl shadow-lg p-10 hover:-translate-y-2 hover:shadow-2xl transition duration-300">
              <div className="text-5xl mb-5">
                🌱
              </div>

              <h3 className="text-2xl font-bold text-green-700 mb-4">
                Our Mission
              </h3>

              <p className="text-gray-700 leading-8">
                To empower every farmer with AI-powered agricultural
                intelligence that improves productivity, minimizes crop loss,
                promotes sustainable farming practices, and enhances rural
                livelihoods through accessible digital technology.
              </p>
            </div>

            <div className="bg-green-50 rounded-3xl shadow-lg p-10 hover:-translate-y-2 hover:shadow-2xl transition duration-300">
              <div className="text-5xl mb-5">
                🏔️
              </div>

              <h3 className="text-2xl font-bold text-green-700 mb-4">
                Our Vision
              </h3>

              <p className="text-gray-700 leading-8">
                To become India's leading AI-powered agriculture platform that
                transforms Himalayan farming into a sustainable, profitable,
                and globally recognized model for smart agriculture.
              </p>
            </div>

          </div>
        </div>
      </section>

      {/* ================= WHY CHOOSE US ================= */}

      <section className="py-24 px-6 bg-green-50">
        <div className="max-w-7xl mx-auto">

          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-green-700">
              Why Choose HimShakti AI?
            </h2>

            <p className="mt-4 text-gray-600 text-lg">
              We combine Artificial Intelligence, agricultural expertise,
              and sustainable practices to help every farmer succeed.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">

            {features.map((feature, index) => (

              <div
                key={index}
                className="bg-white rounded-3xl p-8 shadow-lg hover:shadow-2xl hover:-translate-y-3 transition-all duration-300"
              >

                <div className="mb-5">
                  {feature.icon}
                </div>

                <h3 className="text-2xl font-semibold mb-3">
                  {feature.title}
                </h3>

                <p className="text-gray-600 leading-7">
                  {feature.desc}
                </p>

              </div>

            ))}

          </div>

        </div>
      </section>

      {/* ================= STATISTICS ================= */}

      <section className="py-24 bg-green-700 text-white">

        <div className="max-w-6xl mx-auto px-6">

          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold">
              Our Impact
            </h2>

            <p className="mt-4 text-green-100 text-lg">
              Together we are transforming agriculture through innovation.
            </p>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">

            {stats.map((item, index) => (

              <div
                key={index}
                className="text-center bg-white/10 rounded-2xl p-8 backdrop-blur-sm hover:bg-white/20 transition duration-300"
              >

                <h2 className="text-5xl font-extrabold mb-3">
                  {item.number}
                </h2>

                <p className="text-lg">
                  {item.label}
                </p>

              </div>

            ))}

          </div>

        </div>

      </section>
            {/* ================= MEET OUR FARMERS ================= */}

      <section className="py-24 px-6 bg-white">
        <div className="max-w-7xl mx-auto">

          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-green-700">
              Meet Our Farmers
            </h2>

            <p className="mt-4 text-gray-600 text-lg">
              Real stories from farmers empowered through HimShakti AI.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-10">

            {farmers.map((farmer, index) => (
              <div
                key={index}
                className="bg-green-50 rounded-3xl overflow-hidden shadow-lg hover:shadow-2xl hover:-translate-y-3 transition-all duration-300"
              >
                <img
                  src={farmer.image}
                  alt={farmer.name}
                  className="w-full h-72 object-cover"
                />

                <div className="p-8">
                  <h3 className="text-2xl font-bold text-green-700">
                    {farmer.name}
                  </h3>

                  <p className="text-sm text-gray-500 mb-4">
                    {farmer.place}
                  </p>

                  <p className="text-gray-700 leading-7 italic">
                    "{farmer.quote}"
                  </p>
                </div>
              </div>
            ))}

          </div>

        </div>
      </section>

      {/* ================= TESTIMONIALS ================= */}

      <section className="py-24 px-6 bg-green-100">
        <div className="max-w-7xl mx-auto">

          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-green-700">
              Customer Testimonials
            </h2>

            <p className="mt-4 text-lg text-gray-600">
              Trusted by farmers across the Himalayan region.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">

            {testimonials.map((testimonial, index) => (
              <div
                key={index}
                className="bg-white rounded-3xl shadow-lg p-8 hover:shadow-2xl hover:-translate-y-2 transition-all duration-300"
              >
                <div className="text-yellow-400 text-2xl mb-4">
                  ⭐⭐⭐⭐⭐
                </div>

                <p className="text-gray-700 leading-7 italic mb-6">
                  "{testimonial.review}"
                </p>

                <h4 className="font-bold text-green-700">
                  {testimonial.name}
                </h4>
              </div>
            ))}

          </div>

        </div>
      </section>

      {/* ================= CALL TO ACTION ================= */}

      <section className="py-24 bg-green-700 text-white text-center px-6">

        <div className="max-w-4xl mx-auto">

          <h2 className="text-5xl font-bold mb-6">
            Join the Future of Smart Farming
          </h2>

          <p className="text-xl text-green-100 leading-8 mb-10">
            Become a part of HimShakti AI and experience how Artificial
            Intelligence can improve productivity, reduce crop losses,
            and support sustainable agriculture.
          </p>

          <button className="bg-white text-green-700 px-10 py-4 rounded-full font-bold text-lg hover:bg-green-100 transition duration-300 shadow-xl">
            Get Started Today
          </button>

        </div>

      </section>

      {/* ================= FOOTER ================= */}

      <footer className="bg-gray-900 text-gray-300 py-16 px-6">

        <div className="max-w-7xl mx-auto grid md:grid-cols-3 gap-10">

          <div>
            <h2 className="text-3xl font-bold text-white mb-4">
              HimShakti AI
            </h2>

            <p className="leading-8">
              Empowering Himalayan farmers with Artificial Intelligence,
              sustainable agriculture, and innovative technology for a
              better tomorrow.
            </p>
          </div>

          <div>
            <h3 className="text-xl font-semibold text-white mb-4">
              Quick Links
            </h3>

            <ul className="space-y-3">
              <li>
                <a href="/" className="hover:text-green-400 transition">
                  Home
                </a>
              </li>

              <li>
                <a href="/about" className="hover:text-green-400 transition">
                  About
                </a>
              </li>

              <li>
                <a href="/services" className="hover:text-green-400 transition">
                  Services
                </a>
              </li>

              <li>
                <a href="/contact" className="hover:text-green-400 transition">
                  Contact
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
            <p>India</p>
          </div>

        </div>

        <div className="border-t border-gray-700 mt-12 pt-8 text-center text-gray-400">
          © {new Date().getFullYear()} HimShakti AI. All Rights Reserved.
        </div>

      </footer>

    </div>
  );
};

export default About;