/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { motion } from "motion/react";
import { ArrowRight, Star, Shield, Trophy, Award, Sparkles } from "lucide-react";
import { GOOGLE_RATING, mockCounters } from "../data";

interface HeroProps {
  onJoinClick: () => void;
}

export default function Hero({ onJoinClick }: HeroProps) {
  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center justify-center pt-24 pb-16 overflow-hidden bg-black"
    >
      {/* Background Image with Dark Vignette Overlays */}
      <div className="absolute inset-0 z-0">
        <img
          src="https://images.unsplash.com/photo-1534438327276-14e5300c3a48?q=80&w=1920&auto=format&fit=crop"
          alt="Premium Gym Interior"
          className="w-full h-full object-cover object-center opacity-40 scale-105 filter brightness-90 saturate-50"
          referrerPolicy="no-referrer"
        />
        {/* Cinematic gradient overlays to make content pop */}
        <div className="absolute inset-0 bg-gradient-to-t from-black via-black/70 to-black/40" />
        <div className="absolute inset-0 bg-radial-hero" />
        <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-black to-transparent" />
      </div>

      {/* Hero Content */}
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center mt-8">
        {/* Google Status Badge */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/5 border border-white/10 backdrop-blur-md mb-8"
        >
          <div className="flex items-center text-emerald-400">
            {[...Array(5)].map((_, i) => (
              <Star key={i} className="w-4.5 h-4.5 fill-current stroke-none" />
            ))}
          </div>
          <span className="text-sm font-medium text-gray-200">
            <span className="font-bold text-emerald-400">{GOOGLE_RATING.stars}</span> Rating with {GOOGLE_RATING.reviewsCount} Reviews
          </span>
          <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse ms-2" />
        </motion.div>

        {/* Master Heading */}
        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.1 }}
          className="font-display text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-black text-white tracking-tight leading-[1.1] max-w-5xl mx-auto"
        >
          Transform Your Body at Jammu’s Most{" "}
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-emerald-400 via-teal-300 to-emerald-500 text-glow-emerald">
            Affordable
          </span>{" "}
          Premium Gym
        </motion.h1>

        {/* Subtitle */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="mt-6 text-lg sm:text-xl text-gray-300 max-w-3xl mx-auto font-sans font-light leading-relaxed"
        >
          Experience professional training, clean hygienic systems, positive vibes, and premium
          commercial equipment. Premium athletic spaces made fully accessible at Gandhi Nagar.
        </motion.p>

        {/* Call to Actions */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.3 }}
          className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-4"
        >
          <button
            onClick={onJoinClick}
            className="w-full sm:w-auto px-8 py-4 bg-gradient-to-r from-emerald-400 to-teal-500 hover:from-emerald-500 hover:to-teal-600 text-black font-display font-bold rounded-xl shadow-[0_10px_30px_-5px_rgba(16,185,129,0.35)] hover:shadow-[0_10px_35px_rgba(6,182,212,0.45)] flex items-center justify-center gap-2 transition-all duration-300 transform hover:-translate-y-0.5 pointer-events-auto"
          >
            Join Best Gym Today
            <ArrowRight className="w-5 h-5 stroke-[2.5]" />
          </button>
          
          <a
            href="#membership"
            className="w-full sm:w-auto px-8 py-4 bg-white/5 hover:bg-white/10 border border-white/10 hover:border-emerald-400/30 text-white font-display font-semibold rounded-xl text-center transition-all duration-300"
          >
            View Membership Plans
          </a>
        </motion.div>

        {/* Highlight Badges */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 0.5 }}
          className="mt-14 max-w-4xl mx-auto grid grid-cols-2 lg:grid-cols-4 gap-4 px-2 sm:px-0"
        >
          <div className="flex items-center gap-2.5 justify-center py-2 px-3 rounded-lg bg-white/[0.02] border border-white/5">
            <Shield className="w-4 h-4 text-emerald-400 shrink-0" />
            <span className="text-xs font-semibold text-gray-300 tracking-wide uppercase">Safe & Hygienic</span>
          </div>
          <div className="flex items-center gap-2.5 justify-center py-2 px-3 rounded-lg bg-white/[0.02] border border-white/5">
            <Trophy className="w-4 h-4 text-emerald-400 shrink-0" />
            <span className="text-xs font-semibold text-gray-300 tracking-wide uppercase">Modern Stacks</span>
          </div>
          <div className="flex items-center gap-2.5 justify-center py-2 px-3 rounded-lg bg-white/[0.02] border border-white/5">
            <Award className="w-4 h-4 text-emerald-400 shrink-0" />
            <span className="text-xs font-semibold text-gray-300 tracking-wide uppercase">Motivating Vibes</span>
          </div>
          <div className="flex items-center gap-2.5 justify-center py-2 px-3 rounded-lg bg-white/[0.02] border border-white/5">
            <Sparkles className="w-4 h-4 text-emerald-400 shrink-0" />
            <span className="text-xs font-semibold text-gray-300 tracking-wide uppercase">Air Conditioned</span>
          </div>
        </motion.div>

        {/* Counter Panels */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="mt-16 bg-zinc-950/80 border border-white/10 rounded-2xl p-6 md:p-8 max-w-5xl mx-auto backdrop-blur-md shadow-2xl relative"
        >
          <div className="absolute inset-0 bg-gradient-to-r from-emerald-500/10 via-transparent to-teal-500/10 rounded-2xl pointer-events-none" />
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 md:gap-4 relative z-10">
            {mockCounters.map((counter, idx) => (
              <div
                key={idx}
                className="text-center border-r last:border-0 border-white/10 last:border-none flex flex-col justify-center"
              >
                <div className="font-display font-black text-3xl sm:text-4xl text-transparent bg-clip-text bg-gradient-to-r from-emerald-400 to-teal-300 tracking-tight text-glow-emerald">
                  {counter.value}
                </div>
                <div className="font-sans font-bold text-sm text-white mt-1">
                  {counter.label}
                </div>
                <div className="font-sans text-[11px] text-gray-400 mt-0.5">
                  {counter.sub}
                </div>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
