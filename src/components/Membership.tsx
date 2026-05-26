/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { motion } from "motion/react";
import { Check, Flame, Trophy, Info } from "lucide-react";
import { membershipPlans } from "../data";

interface MembershipProps {
  onSelectPlan: (planName: string) => void;
}

export default function Membership({ onSelectPlan }: MembershipProps) {
  return (
    <section id="membership" className="py-24 bg-black relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Heading */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-emerald-400 text-xs font-black tracking-widest uppercase">
            Simple & Transparent Fees
          </span>
          <h2 className="font-display font-black text-3xl sm:text-4xl md:text-5xl text-white mt-1 tracking-tight">
            Select Your Membership Plan
          </h2>
          <div className="h-1.5 w-24 bg-emerald-500 mx-auto mt-4 rounded-full" />
          <p className="font-sans text-gray-400 mt-4 leading-relaxed font-light">
            No initiation fees. No hidden maintenance charges. Just pure, honest fitness value focused on your muscle growth and weight loss.
          </p>
        </div>

        {/* Pricing Layout */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-5xl mx-auto">
          {membershipPlans.map((plan, index) => {
            return (
              <motion.div
                key={plan.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.15 }}
                className={`relative rounded-3xl p-8 transition-all duration-300 md:p-10 ${
                  plan.recommended
                    ? "bg-zinc-900 border-2 border-emerald-500 shadow-[0_15px_40px_-5px_rgba(16,185,129,0.2)]"
                    : "glass-card hover:border-white/20 hover:bg-zinc-950/70"
                }`}
              >
                {/* Popular Ribbon/Badge */}
                {plan.badge && (
                  <div className="absolute top-0 right-8 transform -translate-y-1/2">
                    <span className="inline-flex items-center gap-1 bg-gradient-to-r from-emerald-400 to-teal-500 text-black text-xs font-black uppercase px-4 py-1.5 rounded-full shadow-lg">
                      {plan.id === "cardio-training" ? <Flame className="w-3.5 h-3.5 animate-pulse fill-current" /> : <Trophy className="w-3.5 h-3.5" />}
                      {plan.badge}
                    </span>
                  </div>
                )}

                {/* Plan Header */}
                <div>
                  <h3 className="font-display text-2xl font-extrabold text-white">
                    {plan.name}
                  </h3>
                  <p className="text-sm font-sans text-gray-400 mt-1">
                    {plan.id === "strength-training" ? "Complete strength progression" : "Ultimate fat-loss + strength system"}
                  </p>
                </div>

                {/* Price Display */}
                <div className="mt-6 flex items-baseline gap-1.5">
                  <span className="font-sans text-lg font-bold text-gray-400">₹</span>
                  <span className="font-display text-5xl font-black text-white tracking-tight">
                    {plan.price}
                  </span>
                  <span className="font-sans text-sm text-gray-400 font-light ml-1">
                    / {plan.period}
                  </span>
                </div>

                <div className="h-[1px] bg-white/10 my-8" />

                {/* Feature Bullet Points */}
                <ul className="space-y-4 mb-10">
                  {plan.features.map((feature, fIndex) => (
                    <li key={fIndex} className="flex items-start gap-3">
                      <div className="w-5 h-5 rounded-full bg-emerald-500/10 border border-emerald-500/20 flex items-center justify-center shrink-0 mt-0.5">
                        <Check className="w-3 h-3 text-emerald-400 stroke-[3]" />
                      </div>
                      <span className="text-sm font-sans text-gray-300 font-light leading-snug">
                        {feature}
                      </span>
                    </li>
                  ))}
                </ul>

                {/* Choose Plan Action Button */}
                <button
                  onClick={() => onSelectPlan(plan.name)}
                  className={`w-full py-4 rounded-xl font-display font-black text-center transition-all duration-300 ${
                    plan.recommended
                      ? "bg-gradient-to-r from-emerald-400 to-teal-500 text-black hover:from-emerald-500 hover:to-teal-600 shadow-[0_5px_15px_rgba(16,185,129,0.25)] hover:shadow-[0_10px_25px_rgba(16,185,129,0.4)]"
                      : "bg-white/5 text-white hover:bg-white/10 hover:border-emerald-400/30 border border-white/10"
                  }`}
                >
                  Select Plan
                </button>
              </motion.div>
            );
          })}
        </div>

        {/* Pricing Notice */}
        <div className="mt-12 flex items-center gap-2 justify-center max-w-2xl mx-auto px-4 py-3 bg-zinc-950/60 border border-white/5 rounded-xl text-center">
          <Info className="w-4.5 h-4.5 text-emerald-400 shrink-0" />
          <span className="text-xs font-sans text-gray-400">
            Membership fees are payable on a cyclical 30-day basis. We offer custom discounts for quarterly or half-yearly packages!
          </span>
        </div>

      </div>
    </section>
  );
}
