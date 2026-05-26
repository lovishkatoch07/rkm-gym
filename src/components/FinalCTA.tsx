/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { motion } from "motion/react";
import { ArrowRight, Flame, Sparkles } from "lucide-react";

interface FinalCTAProps {
  onJoinClick: () => void;
}

export default function FinalCTA({ onJoinClick }: FinalCTAProps) {
  return (
    <section className="relative py-28 bg-black overflow-hidden flex items-center justify-center">
      {/* Background Image Overlay */}
      <div className="absolute inset-0 z-0">
        <img
          src="https://images.unsplash.com/photo-1540497077202-7c8a3999166f?q=80&w=1920&auto=format&fit=crop"
          alt="Motivational Gym Scene"
          className="w-full h-full object-cover object-center opacity-25 filter grayscale scale-105"
          referrerPolicy="no-referrer"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black via-black/80 to-black/60" />
        <div className="absolute inset-0 bg-radial-gradient pointer-events-none" />
      </div>

      <div className="relative z-10 max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        
        {/* Glow Element */}
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="w-16 h-16 rounded-full bg-emerald-500/10 border border-emerald-500/20 flex items-center justify-center text-emerald-400 mx-auto mb-8 animate-pulse shadow-[0_0_20px_rgba(16,185,129,0.2)]"
        >
          <Flame className="w-8 h-8 stroke-[2]" />
        </motion.div>

        {/* Motivating Slogan */}
        <span className="text-emerald-400 text-xs font-black tracking-widest uppercase block mb-3">
          Get Started Today
        </span>
        
        <h2 className="font-display font-black text-4xl sm:text-5xl md:text-6xl text-white tracking-tight leading-none">
          Stop Postponing.<br className="sm:hidden" /> Start Your{" "}
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-emerald-400 to-teal-400 text-glow-emerald">
            Fitness Journey
          </span>{" "}
          Today.
        </h2>

        <p className="font-sans text-gray-300 font-light text-base sm:text-lg max-w-2xl mx-auto mt-6 leading-relaxed">
          Unlock your dream physique, boost daily energy levels, and experience life with extreme strength. Join Jammu’s premier budget fitness family.
        </p>

        {/* Interactive CTA button */}
        <div className="mt-10">
          <button
            onClick={onJoinClick}
            className="px-10 py-5 bg-gradient-to-r from-emerald-400 via-emerald-300 to-teal-500 hover:from-emerald-500 hover:to-teal-600 text-black font-display font-black text-base rounded-2xl shadow-[0_15px_35px_-5px_rgba(16,185,129,0.35)] hover:shadow-[0_15px_45px_rgba(6,182,212,0.45)] inline-flex items-center gap-3 transition-all duration-300 transform hover:-translate-y-1 cursor-pointer"
          >
            Claim Your Membership Slot
            <ArrowRight className="w-5 h-5 stroke-[2.5]" />
          </button>
        </div>

        {/* Extra social/reassurance labels */}
        <div className="mt-8 flex flex-wrap items-center justify-center gap-6 text-xs text-gray-400 font-medium font-sans">
          <span className="flex items-center gap-1.5">
            <Sparkles className="w-3.5 h-3.5 text-emerald-400" />
            No Long-Term Contract Obligation
          </span>
          <span className="w-1 h-1 rounded-full bg-zinc-700 hidden sm:inline" />
          <span>Starting at just ₹800/Month</span>
          <span className="w-1 h-1 rounded-full bg-zinc-700 hidden sm:inline" />
          <span>Complete hygiene guarantee</span>
        </div>

      </div>
    </section>
  );
}
