/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from "react";
import Header from "./components/Header";
import Hero from "./components/Hero";
import WhyChoose from "./components/WhyChoose";
import Membership from "./components/Membership";
import Testimonials from "./components/Testimonials";
import GallerySection from "./components/GallerySection";
import Facilities from "./components/Facilities";
import ContactLocation from "./components/ContactLocation";
import FinalCTA from "./components/FinalCTA";
import Footer from "./components/Footer";
import MembershipModal from "./components/MembershipModal";

export default function App() {
  const [modalOpen, setModalOpen] = useState(false);
  const [selectedPlan, setSelectedPlan] = useState("Cardio Plan");

  const handleOpenJoinModal = (planName?: string) => {
    if (planName) {
      setSelectedPlan(planName);
    }
    setModalOpen(true);
  };

  return (
    <div className="relative overflow-x-hidden min-h-screen bg-black">
      {/* Dynamic Navigation Header */}
      <Header />

      {/* Primary Layout Sections */}
      <main>
        {/* 1. Hero banner */}
        <Hero onJoinClick={() => handleOpenJoinModal("Cardio Plan")} />

        {/* 2. Why Choose RKM Gym */}
        <WhyChoose />

        {/* 3. Membership / Pricing Rates */}
        <Membership onSelectPlan={(plan) => handleOpenJoinModal(plan)} />

        {/* 4. Testimonials Section (Social Reviews) */}
        <Testimonials />

        {/* 5. Gallery Section */}
        <GallerySection />

        {/* 6. Facilities Section */}
        <Facilities />

        {/* 7. Location & Contact Info */}
        <ContactLocation />

        {/* 8. Final Call-to-Action */}
        <FinalCTA onJoinClick={() => handleOpenJoinModal("Cardio Plan")} />
      </main>

      {/* 9. Footers segment */}
      <Footer />

      {/* Floating Join Indicator (Mobile Only) */}
      <div className="md:hidden fixed bottom-6 right-6 z-40">
        <button
          onClick={() => handleOpenJoinModal("Cardio Plan")}
          className="px-6 py-3 bg-amber-400 hover:bg-amber-500 text-black font-display font-black text-sm rounded-full shadow-[0_4px_20px_rgba(245,158,11,0.4)] flex items-center gap-1.5 transition-transform active:scale-95"
        >
          ⚡ Join RKM
        </button>
      </div>

      {/* Interactive Registration Flow */}
      <MembershipModal
        isOpen={modalOpen}
        onClose={() => setModalOpen(false)}
        selectedPlanName={selectedPlan}
      />
    </div>
  );
}
