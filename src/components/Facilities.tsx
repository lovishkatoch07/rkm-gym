/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { motion } from "motion/react";
import { Dumbbell, Flame, Wind, Droplet, Sparkles, ShieldCheck } from "lucide-react";
import { facilities } from "../data";

const iconMap: Record<string, any> = {
  Flame: Flame,
  Dumbbell: Dumbbell,
  Wind: Wind,
  Droplet: Droplet,
  Sparkles: Sparkles,
  ShieldCheck: ShieldCheck
};

export default function Facilities() {
  return (
    <section id="facilities" className="py-24 bg-zinc-950 relative">
      <div className="absolute inset-0 bg-radial-gradient pointer-events-none" />
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-emerald-400 text-xs font-black tracking-widest uppercase">
            OUR AMENITIES
          </span>
          <h2 className="font-display font-black text-3xl sm:text-4xl md:text-5xl text-white mt-1 tracking-tight">
            World-class Commercial Facilities
          </h2>
          <div className="h-1.5 w-24 bg-emerald-500 mx-auto mt-4 rounded-full" />
          <p className="font-sans text-gray-400 mt-4 leading-relaxed font-light">
            We supply high-caliber gym facilities in Jammu that rival expensive club memberships, ensuring you train comfortably and hygienically.
          </p>
        </div>

        {/* Grid Facility Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {facilities.map((fac, index) => {
            const IconComponent = iconMap[fac.iconName] || Dumbbell;
            return (
              <motion.div
                key={fac.id}
                initial={{ opacity: 0, scale: 0.96 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.08 }}
                className="p-8 rounded-2xl bg-zinc-900/60 border border-white/5 hover:border-emerald-500/25 transition-all duration-300 flex items-start gap-5 group"
              >
                {/* Icon Circle */}
                <div className="w-12 h-12 rounded-2xl bg-emerald-500/5 border border-emerald-500/10 flex items-center justify-center text-emerald-400 shrink-0 group-hover:bg-emerald-400 group-hover:text-black transition-all duration-500 shadow-[0_0_15px_rgba(16,185,129,0.05)]">
                  <IconComponent className="w-6 h-6 stroke-[1.8]" />
                </div>

                {/* Text Context */}
                <div>
                  <h3 className="font-display font-bold text-lg text-white group-hover:text-emerald-400 transition-colors">
                    {fac.title}
                  </h3>
                  <p className="font-sans text-sm font-light text-gray-400 mt-2 leading-relaxed">
                    {fac.description}
                  </p>
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* Highlight Banner */}
        <div className="mt-16 bg-gradient-to-r from-emerald-500/10 to-transparent border border-emerald-500/20 rounded-3xl p-8 max-w-5xl mx-auto flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="flex items-center gap-4">
            <span className="text-3xl">🧊</span>
            <div>
              <h4 className="font-display font-bold text-lg text-white">Need an ice-cold recovery session?</h4>
              <p className="font-sans text-xs text-gray-400 font-light mt-0.5">Feel free to access our clean, modern showers and changing rooms anytime during your workout hours.</p>
            </div>
          </div>
          <a
            href="#location"
            className="px-6 py-3 rounded-xl bg-emerald-400 hover:bg-emerald-500 text-black font-display font-bold text-xs shrink-0 tracking-wide uppercase transition-colors"
          >
            Visit Gym Now
          </a>
        </div>

      </div>
    </section>
  );
}
