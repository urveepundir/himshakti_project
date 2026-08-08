import { FaFacebook, FaInstagram, FaLinkedin } from "react-icons/fa";

function Footer() {
  return (
    <footer className="bg-green-900 text-white py-12">

      <div className="max-w-7xl mx-auto px-8 grid md:grid-cols-3 gap-10">

        <div>
          <h2 className="text-3xl font-bold">
            🌿 HimShakti AI
          </h2>

          <p className="mt-4 text-gray-300">
            Smart Food Processing Platform powered by Artificial Intelligence.
          </p>
        </div>

        <div>

          <h3 className="text-xl font-semibold mb-4">
            Quick Links
          </h3>

          <ul className="space-y-3">
            <li>Home</li>
            <li>Products</li>
            <li>About</li>
            <li>Contact</li>
          </ul>

        </div>

        <div>

          <h3 className="text-xl font-semibold mb-4">
            Follow Us
          </h3>

          <div className="flex gap-5 text-3xl">

            <FaFacebook />

            <FaInstagram />

            <FaLinkedin />

          </div>

        </div>

      </div>

      <div className="text-center mt-10 text-gray-400">
        © 2026 HimShakti AI. All Rights Reserved.
      </div>

    </footer>
  );
}

export default Footer;