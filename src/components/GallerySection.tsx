/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Expand, Image as ImageIcon } from "lucide-react";
import { galleryItems } from "../data";

export default function GallerySection() {
  const [activeCategory, setActiveCategory] = useState("All");
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  // Derive unique categories automatically style
  const categories = ["All", "Cardio Zone", "Strength Training", "Interior Design"];

  const filteredItems = activeCategory === "All"
    ? galleryItems
    : galleryItems.filter(item => item.category === activeCategory || (activeCategory === "Strength Training" && item.category === "Workout Setup"));

  return (
    <section id="gallery" className="py-24 bg-black relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Heading */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-emerald-400 text-xs font-black tracking-widest uppercase">
            VISUAL TOUR
          </span>
          <h2 className="font-display font-black text-3xl sm:text-4xl md:text-5xl text-white mt-1 tracking-tight">
            Our Elite Training Ground
          </h2>
          <div className="h-1.5 w-24 bg-emerald-500 mx-auto mt-4 rounded-full" />
          <p className="font-sans text-gray-400 mt-4 leading-relaxed font-light">
            Take a virtual tour of RKM GYM Jammu. Discover our pristine equipment maintenance, spacious lifting cages, and neat amenities.
          </p>
        </div>

        {/* Category Filter Pills */}
        <div className="flex flex-wrap items-center justify-center gap-3 mb-10">
          {categories.map((category) => (
            <button
              key={category}
              onClick={() => setActiveCategory(category)}
              className={`px-5 py-2 text-xs font-bold font-display rounded-full border tracking-wide uppercase transition-all duration-300 ${
                activeCategory === category
                  ? "bg-emerald-400 border-emerald-400 text-black shadow-[0_4px_12px_rgba(16,185,129,0.25)]"
                  : "bg-white/5 border-white/10 text-gray-400 hover:text-white hover:border-white/25"
              }`}
            >
              {category}
            </button>
          ))}
        </div>

        {/* Gallery Image Grid */}
        <motion.div
          layout
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          <AnimatePresence mode="popLayout">
            {filteredItems.map((item, index) => (
              <motion.div
                key={item.id}
                layout
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.4 }}
                className="group relative h-72 rounded-2xl overflow-hidden bg-zinc-950 border border-white/5 shadow-lg cursor-pointer"
                onClick={() => setLightboxIndex(index)}
              >
                {/* Image element with required security policy */}
                <img
                  src={item.imageUrl}
                  alt={item.title}
                  className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-110 saturate-50 group-hover:saturate-100 brightness-90 group-hover:brightness-100"
                  referrerPolicy="no-referrer"
                />

                {/* Glass Gradient overlay and Action Buttons */}
                <div className="absolute inset-0 bg-gradient-to-t from-black via-black/40 to-transparent opacity-60 group-hover:opacity-85 transition-opacity duration-300" />

                <div className="absolute top-4 right-4 w-9 h-9 rounded-full bg-black/60 border border-white/10 backdrop-blur-md flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  <Expand className="w-4 h-4 text-emerald-400" />
                </div>

                <div className="absolute bottom-6 left-6 right-6">
                  <span className="text-[10px] font-bold text-emerald-400 uppercase tracking-widest bg-emerald-500/10 border border-emerald-500/20 py-0.5 px-2 rounded-full inline-block">
                    {item.category}
                  </span>
                  <h3 className="text-lg font-display font-extrabold text-white mt-2 group-hover:text-emerald-400 transition-colors">
                    {item.title}
                  </h3>
                  <p className="text-xs font-sans text-gray-300 font-light mt-1 opacity-0 group-hover:opacity-100 transition-opacity duration-400 line-clamp-2">
                    {item.caption}
                  </p>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>

        {/* Lightbox / Fullscreen Modal */}
        {lightboxIndex !== null && (
          <div className="fixed inset-0 z-50 bg-black/95 flex items-center justify-center p-4" onClick={() => setLightboxIndex(null)}>
            <div className="relative max-w-5xl w-full flex flex-col justify-center items-center" onClick={(e) => e.stopPropagation()}>
              <button
                className="absolute -top-12 right-0 text-white hover:text-emerald-400 text-sm font-sans font-black flex items-center gap-1 bg-white/5 border border-white/15 px-3 py-1 rounded-full cursor-pointer"
                onClick={() => setLightboxIndex(null)}
              >
                Close (ESC)
              </button>
              
              <img
                src={filteredItems[lightboxIndex].imageUrl}
                alt={filteredItems[lightboxIndex].title}
                className="max-h-[75vh] object-contain rounded-xl border border-white/10 shadow-2xl"
                referrerPolicy="no-referrer"
              />
              
              <div className="text-center mt-4 max-w-xl">
                <span className="text-emerald-400 text-[11px] font-bold tracking-widest uppercase bg-emerald-400/10 border border-emerald-400/20 px-2 py-0.5 rounded-full inline-block">
                  {filteredItems[lightboxIndex].category}
                </span>
                <h4 className="text-white font-display text-2xl font-extrabold mt-2">
                  {filteredItems[lightboxIndex].title}
                </h4>
                <p className="text-gray-300 font-sans text-sm mt-1 font-light">
                  {filteredItems[lightboxIndex].caption}
                </p>
              </div>

              {/* Navigation Arrows inside lightbox */}
              <div className="flex gap-4 mt-6">
                <button
                  className="px-4 py-2 bg-white/5 hover:bg-white/10 rounded-lg text-sm text-gray-300 hover:text-white border border-white/10"
                  onClick={() => setLightboxIndex((prev) => prev !== null ? (prev - 1 + filteredItems.length) % filteredItems.length : null)}
                >
                  Previous
                </button>
                <button
                  className="px-4 py-2 bg-white/5 hover:bg-white/10 rounded-lg text-sm text-gray-300 hover:text-white border border-white/10"
                  onClick={() => setLightboxIndex((prev) => prev !== null ? (prev + 1) % filteredItems.length : null)}
                >
                  Next
                </button>
              </div>
            </div>
          </div>
        )}

      </div>
    </section>
  );
}
