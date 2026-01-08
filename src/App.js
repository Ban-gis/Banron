import Navbar from "./components/Navbar";
import HeroSection from "./components/HeroSection";
import HotNow from "./components/HotNow";
import Countdown from "./components/Countdown";
import NewIn from "./components/NewIn";
import ShopByProduct from "./components/ShopByProduct";
import BestSellers from "./components/BestSellers";
import Guarantee from "./components/Guarantee";
import Waitlist from "./components/Waitlist";
import Footer from "./components/Footer";

export default function App() {
  return (
    <div className="bg-white text-black">
      {/* Navbar */}
      <Navbar />

      {/* Hero Section */}
      <HeroSection />

      {/* Hot Now Section */}
      <HotNow />

      {/* Countdown Section */}
      <Countdown />

      {/* New In Section */}
      <NewIn />

      {/* Shop By Product Section */}
      <ShopByProduct />

      {/* Best Sellers Section */}
      <BestSellers />

      {/* Guarantee Section */}
      <Guarantee />

      {/* Waitlist Section */}
      <Waitlist />

      {/* Footer */}
      <Footer />
    </div>
  );
}
