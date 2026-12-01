import { useState } from "react";
import Navbar from "./components/Navbar";
import HeroSection from "./components/HeroSection";
import FeaturesSection from "./components/FeaturesSection";
import PricingSection from "./components/PricingSection";
import Footer from "./components/Footer";

function App() {
  const [selectedPlan, setSelectedPlan] = useState("Growth");

  return (
    <div className="min-h-screen bg-[#f4f7f4] text-[#2b1a12]">
      <Navbar />
      <main>
        <HeroSection />
        <FeaturesSection />
        <PricingSection
          selectedPlan={selectedPlan}
          onSelectPlan={setSelectedPlan}
        />
      </main>
      <Footer />
    </div>
  );
}

export default App;