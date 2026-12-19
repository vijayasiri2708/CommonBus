import Navbar from "../../components/layout/Navbar";
import HeroSection from "./HeroSection";
import SearchSection from "./SearchSection";
import Footer from "../../components/layout/Footer";

function Home() {
  return (
    <>
      <Navbar />
      <HeroSection />
      <SearchSection />
      <Footer />
    </>
  );
}

export default Home;