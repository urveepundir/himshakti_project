import Navbar from "../components/Navbar";
import Hero from "../components/Hero";
import About from "../components/About";
import FeaturedProducts from "../components/FeaturedProducts";
import AIFeatures from "../components/AIFeatures";
import WhyChooseUs from "../components/WhyChooseUs";
import Footer from "../components/Footer";

function Home() {
  return (
    <>
      <Navbar />
      <Hero />
      <About />
      <FeaturedProducts />
      <AIFeatures />
      <WhyChooseUs />
      <Footer />
    </>
  );
}

export default Home;