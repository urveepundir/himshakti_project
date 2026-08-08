import heroImage from "../assets/images/hero.jpg";

function Hero() {
  return (
    <section
      className="relative h-screen bg-cover bg-center"
      style={{ backgroundImage: `url(${heroImage})` }}
    >
      {/* Dark Overlay */}
      <div className="absolute inset-0 bg-black/55"></div>

      {/* Content */}
      <div className="relative z-10 flex h-full items-center">
        <div className="max-w-7xl mx-auto px-8 text-white">
          <h1 className="text-5xl md:text-7xl font-bold leading-tight">
            Empowering Himalayan <br />
            Food Processing <br />
            with AI
          </h1>

          <p className="mt-6 text-xl md:text-2xl max-w-2xl text-gray-200">
            Smart Inventory • AI Forecasting • Sustainable Farming • Direct-to-Customer Marketplace
          </p>

          <div className="mt-8 flex gap-5">
            <button className="bg-green-600 hover:bg-green-700 px-8 py-4 rounded-xl font-semibold">
              Shop Now
            </button>

            <button className="border-2 border-white px-8 py-4 rounded-xl hover:bg-white hover:text-black transition">
              Learn More
            </button>
            <div className="grid grid-cols-3 gap-8 mt-16 max-w-3xl">
  <div className="bg-white/10 backdrop-blur-md rounded-xl p-5 text-center">
    <h2 className="text-3xl font-bold">100+</h2>
    <p>Local Farmers</p>
  </div>

  <div className="bg-white/10 backdrop-blur-md rounded-xl p-5 text-center">
    <h2 className="text-3xl font-bold">50+</h2>
    <p>Products</p>
  </div>

  <div className="bg-white/10 backdrop-blur-md rounded-xl p-5 text-center">
    <h2 className="text-3xl font-bold">AI</h2>
    <p>Powered Platform</p>
  </div>
</div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Hero;