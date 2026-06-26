import Navbar from "./components/Navbar";
import HeroSection from "./components/HeroSection";
import FeaturesSection from "./components/features/FeaturesSection";
import PricingSection from "./components/pricing/PricingSection";
import Footer from "./components/Footer";

/**
 * Home Page — DataForge AI Landing Page
 *
 * Semantic structure (single <h1>, proper heading hierarchy):
 *   <nav>     Navbar (fixed)
 *   <main>
 *     <header>  Hero (contains <h1>)
 *     <section> Features (contains <h2>)
 *     <section> Pricing (contains <h2>)
 *   </main>
 *   <footer>   Footer
 */
export default function Home() {
  return (
    <>
      <Navbar />
      <main id="main-content">
        <HeroSection />
        <FeaturesSection />
        <PricingSection />
      </main>
      <Footer />
    </>
  );
}
