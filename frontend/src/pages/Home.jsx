import React, { Suspense } from "react";
import Header from "../components/Header";
import HeroSection from "../components/HeroSection";
import FeaturesSection from "../components/FeaturesSection";
import StatsSection from "../components/StatsSection";
import TestimonialsSection from "../components/TestimonialsSection";
import Footer from "../components/Footer";

const Home = () => {
  return (
    <div className="min-h-screen w-full bg-white font-roboto overflow-x-hidden">
      <Header activePage="/" />
      <main className="w-full">
        <div className="pt-24 md:pt-28">
          <HeroSection />
        </div>
        <div id="features">
          <FeaturesSection />
        </div>
        <div id="stats">
          <StatsSection />
        </div>
        <div id="testimonials">
          <Suspense
            fallback={
              <div className="w-full py-24 flex items-center justify-center">
                <div className="w-10 h-10 rounded-full border-4 border-[#0B6E3F] border-t-transparent animate-spin" />
              </div>
            }
          >
            <TestimonialsSection />
          </Suspense>
        </div>
      </main>
      <Footer />
    </div>
  );
};

export default Home;
