import Navbar from "./components/landing/Navbar";
import HeroSection from "./components/HeroSection";
import FeaturesSection from "./components/landing/FeaturesSection";
import TransactionShowcase from "./components/landing/TransactionShowcase";
import BenefitsSection from "./components/landing/BenefitsSection";
import LandingFooter from "./components/landing/LandingFooter";

const LandingPage = () => {
  return (
    <div id="beranda" className="min-h-screen overflow-hidden bg-white text-slate-900">
      <Navbar />
      <main>
        <HeroSection />
        <FeaturesSection />
        <TransactionShowcase />
        <BenefitsSection />
      </main>
      <LandingFooter />
    </div>
  );
};

export default LandingPage;
