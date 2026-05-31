/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect } from "react";
import { AnimatePresence, motion } from "motion/react";
import Header from "./components/Header";
import Hero from "./components/Hero";
import HomeDirectory from "./components/HomeDirectory";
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

  // Hash-based custom router state
  const [currentPage, setCurrentPage] = useState(() => {
    const hash = window.location.hash.replace("#", "");
    const validPages = ["home", "why-choose", "membership", "facilities", "gallery", "location"];
    return validPages.includes(hash) ? hash : "home";
  });

  // Watch hash changes to handle browser back/forward and direct links
  useEffect(() => {
    const handleHashChange = () => {
      const hash = window.location.hash.replace("#", "");
      const validPages = ["home", "why-choose", "membership", "facilities", "gallery", "location"];
      if (validPages.includes(hash)) {
        setCurrentPage(hash);
      } else {
        setCurrentPage("home");
      }
      // Smoothly scroll window back to top on page navigation
      window.scrollTo({ top: 0, behavior: "smooth" });
    };

    window.addEventListener("hashchange", handleHashChange);
    return () => window.removeEventListener("hashchange", handleHashChange);
  }, []);

  const handleOpenJoinModal = (planName?: string) => {
    if (planName) {
      setSelectedPlan(planName);
    }
    setModalOpen(true);
  };

  const renderContent = () => {
    switch (currentPage) {
      case "why-choose":
        return (
          <motion.div
            key="why-choose"
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -15 }}
            transition={{ duration: 0.4 }}
            className="pt-24 pb-12"
          >
            <WhyChoose />
            <Testimonials />
          </motion.div>
        );
      case "membership":
        return (
          <motion.div
            key="membership"
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -15 }}
            transition={{ duration: 0.4 }}
            className="pt-24 pb-12"
          >
            <Membership onSelectPlan={(plan) => handleOpenJoinModal(plan)} />
          </motion.div>
        );
      case "facilities":
        return (
          <motion.div
            key="facilities"
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -15 }}
            transition={{ duration: 0.4 }}
            className="pt-24 pb-12"
          >
            <Facilities />
          </motion.div>
        );
      case "gallery":
        return (
          <motion.div
            key="gallery"
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -15 }}
            transition={{ duration: 0.4 }}
            className="pt-24 pb-12"
          >
            <GallerySection />
          </motion.div>
        );
      case "location":
        return (
          <motion.div
            key="location"
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -15 }}
            transition={{ duration: 0.4 }}
            className="pt-24 pb-12"
          >
            <ContactLocation />
          </motion.div>
        );
      case "home":
      default:
        return (
          <motion.div
            key="home"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.4 }}
          >
            <Hero onJoinClick={() => handleOpenJoinModal("Cardio Plan")} />
            <HomeDirectory />
            <Membership onSelectPlan={(plan) => handleOpenJoinModal(plan)} />
            <GallerySection />
            <ContactLocation />
            <FinalCTA onJoinClick={() => handleOpenJoinModal("Cardio Plan")} />
          </motion.div>
        );
    }
  };

  return (
    <div className="relative overflow-x-hidden min-h-screen bg-black">
      {/* Dynamic Navigation Header with Active Page Props */}
      <Header currentPage={currentPage} />

      {/* Switch-based Page Layout under AnimatePresence */}
      <main className="min-h-[80vh]">
        <AnimatePresence mode="wait">
          {renderContent()}
        </AnimatePresence>
      </main>

      {/* Footers Segment */}
      <Footer />

      {/* Floating Join Indicator (Mobile Only) */}
      <div className="md:hidden fixed bottom-6 right-6 z-40">
        <button
          onClick={() => handleOpenJoinModal("Cardio Plan")}
          className="px-6 py-3 bg-emerald-400 hover:bg-emerald-500 text-black font-display font-black text-sm rounded-full shadow-[0_4px_20px_rgba(16,185,129,0.4)] flex items-center gap-1.5 transition-transform active:scale-95"
        >
          ⚡ Join Now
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
