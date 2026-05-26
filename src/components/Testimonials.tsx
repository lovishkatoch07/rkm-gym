/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { motion } from "motion/react";
import { Star, MessageSquare } from "lucide-react";
import { testimonials, GOOGLE_RATING } from "../data";

export default function Testimonials() {
  return (
    <section id="testimonials" className="py-24 bg-zinc-950 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Heading & Stat Overview */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6">
          <div>
            <span className="text-emerald-400 text-xs font-black tracking-widest uppercase">
              REVIEWS & SUCCESS STORIES
            </span>
            <h2 className="font-display font-black text-3xl sm:text-4xl md:text-5xl text-white mt-1 tracking-tight">
              Loved by Jammu Gym-Goers
            </h2>
            <div className="h-1.5 w-24 bg-emerald-500 mt-4 rounded-full" />
          </div>

          {/* Social Proof Stats Pill */}
          <div className="flex items-center gap-4 bg-black/60 border border-white/10 px-5 py-4 rounded-2xl shrink-0">
            <div className="w-10 h-10 rounded-full bg-emerald-500/10 border border-emerald-500/20 flex items-center justify-center text-emerald-400">
              <Star className="w-5 h-5 fill-current" />
            </div>
            <div>
              <div className="flex items-center gap-1.5">
                <span className="font-display font-black text-xl text-white">{GOOGLE_RATING.stars}</span>
                <span className="text-sm font-sans text-gray-400">/ 5.0</span>
              </div>
              <p className="text-[11px] font-sans text-gray-400 tracking-wide font-medium">
                Based on <span className="font-bold text-white">{GOOGLE_RATING.reviewsCount}</span> Google Reviews
              </p>
            </div>
          </div>
        </div>

        {/* Testimonials Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {testimonials.map((testimonial, idx) => {
            return (
              <motion.div
                key={testimonial.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: idx * 0.1 }}
                className="glass-card p-6 sm:p-8 rounded-2xl flex flex-col justify-between"
              >
                <div>
                  {/* Rating Stars */}
                  <div className="flex items-center gap-1 text-emerald-400 mb-4">
                    {[...Array(5)].map((_, i) => (
                      <Star
                        key={i}
                        className={`w-4 h-4 ${
                          i < Math.floor(testimonial.rating)
                            ? "fill-current stroke-none"
                            : "text-zinc-600 stroke-[2]"
                        }`}
                      />
                    ))}
                  </div>

                  {/* Feedback Text */}
                  <blockquote className="font-sans text-sm font-light text-gray-300 italic leading-relaxed">
                    “{testimonial.text}”
                  </blockquote>
                </div>

                <div className="mt-6 pt-4 border-t border-white/5 flex items-center justify-between">
                  <div>
                    <cite className="not-italic font-display font-bold text-sm text-white block">
                      {testimonial.author}
                    </cite>
                    <span className="text-[10px] font-sans text-emerald-400 tracking-wide block uppercase font-semibold mt-0.5">
                      {testimonial.role}
                    </span>
                  </div>

                  {/* Google Reviews Logo Accent */}
                  <div className="flex flex-col items-end shrink-0">
                    <span className="text-[9px] font-sans text-gray-500 font-bold uppercase tracking-widest block">
                      Google Review
                    </span>
                    <span className="text-[9px] font-sans text-gray-400 block">
                      {testimonial.date}
                    </span>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* Motivating Social Quote */}
        <div className="mt-16 text-center">
          <p className="text-gray-400 font-sans text-sm font-light">
            Need to clear custom queries? Contact local lifters or give our team a quick call at{" "}
            <a href="tel:+919419194200" className="text-emerald-400 hover:underline font-bold">
              +91 9419194200
            </a>
          </p>
        </div>

      </div>
    </section>
  );
}
