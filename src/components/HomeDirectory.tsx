import React from "react";
import { motion } from "motion/react";
import { HelpCircle, CreditCard, Flame, Image, MapPin, ArrowRight } from "lucide-react";

interface DirectoryCardProps {
  title: string;
  description: string;
  features: string[];
  icon: React.ComponentType<any>;
  badge?: string;
  onClick: () => void;
  gradient: string;
  glowClass: string;
}

const directoryItems = [
  {
    title: "Why Lovish RKM Gym?",
    description: "Discover our unique focus on elite biomechanical equipment, high hygiene loops, and dedicated trainers.",
    features: ["spotless sanitation", "no congestion", "expert support"],
    icon: HelpCircle,
    badge: "Unique Culture",
    hash: "why-choose",
    gradient: "from-emerald-400 via-teal-400 to-emerald-500",
    glowClass: "hover:shadow-[0_10px_30px_rgba(52,211,153,0.15)]",
  },
  {
    title: "Membership Plans",
    description: "Premium fitness made fully accessible to everyone starting at just ₹800/month with complete cost transparency.",
    features: ["strength training at ₹800/mo", "cardio elite at ₹1500/mo", "no maintenance fees"],
    icon: CreditCard,
    badge: "Best Rates",
    hash: "membership",
    gradient: "from-amber-400 via-yellow-400 to-amber-500",
    glowClass: "hover:shadow-[0_10px_30px_rgba(245,158,11,0.15)]",
  },
  {
    title: "Elite Facilities",
    description: "Explore our state-of-the-art commercial machines, heavy lifting section, RO hydration, and active HVAC fresh air control.",
    features: ["olympic-grade bars", "unlimited cardio zone", "central AC"],
    icon: Flame,
    badge: "Modern Stacks",
    hash: "facilities",
    gradient: "from-cyan-400 via-teal-400 to-cyan-500",
    glowClass: "hover:shadow-[0_10px_30px_rgba(34,211,238,0.15)]",
  },
  {
    title: "Virtual Tour Gallery",
    description: "Browse pristine spaces, symmetric layout flows, organized plate cages, and dynamic training floor aesthetics.",
    features: ["visual overview", "scenic green belt views", "organized equipment"],
    icon: Image,
    badge: "Interactive Show",
    hash: "gallery",
    gradient: "from-violet-400 via-purple-400 to-violet-500",
    glowClass: "hover:shadow-[0_10px_30px_rgba(167,139,250,0.15)]",
  },
  {
    title: "Location & Timings",
    description: "Find us easily on Green Belt Road, Gandhi Nagar. Check our early 5:00 AM slots and front parking logistics.",
    features: ["gandhi nagar center", "flexible schedules", "massive parking"],
    icon: MapPin,
    badge: "Visit Today",
    hash: "location",
    gradient: "from-rose-400 via-pink-400 to-rose-500",
    glowClass: "hover:shadow-[0_10px_30px_rgba(251,113,133,0.15)]",
  },
];

export default function HomeDirectory() {
  const handleNavigate = (hash: string) => {
    window.location.hash = hash;
  };

  return (
    <section className="py-24 bg-black relative overflow-hidden">
      {/* Background Gradients */}
      <div className="absolute inset-0 bg-radial-dots opacity-[0.15] pointer-events-none" />
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-[500px] h-[500px] bg-emerald-500/5 blur-[120px] rounded-full pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Directory Intro */}
        <div className="text-center max-w-3xl mx-auto mb-20">
          <motion.span
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-transparent bg-clip-text bg-gradient-to-r from-emerald-400 to-teal-300 text-xs font-black tracking-widest uppercase block"
          >
            DISCOVER PREMIUM FITNESS
          </motion.span>
          <motion.h2
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="font-display font-black text-4xl sm:text-5xl text-white mt-2 tracking-tight"
          >
            Explore Our Spaces
          </motion.h2>
          <motion.div
            initial={{ width: 0 }}
            whileInView={{ width: "96px" }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="h-1.5 bg-emerald-500 mx-auto mt-4 rounded-full"
          />
          <motion.p
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="font-sans text-gray-400 mt-6 leading-relaxed font-light text-lg"
          >
            Select any section below to open its dedicated page and view full details about our premium facilities, affordable plans, location and timing structures.
          </motion.p>
        </div>

        {/* Directory Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {directoryItems.map((item, idx) => {
            const IconComponent = item.icon;
            return (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.7, delay: idx * 0.1 }}
                whileHover={{ y: -6 }}
                className={`flex flex-col justify-between p-8 rounded-3xl bg-zinc-950/80 border border-white/10 hover:border-white/20 transition-all duration-300 backdrop-blur-md relative overflow-hidden group cursor-pointer ${item.glowClass}`}
                onClick={() => handleNavigate(item.hash)}
              >
                {/* Visual Accent */}
                <div className={`absolute top-0 right-0 w-32 h-32 bg-gradient-to-br ${item.gradient} opacity-0 group-hover:opacity-[0.03] blur-2xl transition-opacity duration-500 rounded-full`} />

                <div>
                  {/* Badge & Icon Row */}
                  <div className="flex justify-between items-center mb-6">
                    <span className={`text-[10px] font-black uppercase tracking-wider px-3 py-1 rounded-full bg-white/5 border border-white/10 text-gray-400 group-hover:text-white transition-colors duration-300`}>
                      {item.badge}
                    </span>
                    <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${item.gradient} flex items-center justify-center text-black shadow-md group-hover:scale-110 transition-transform duration-300`}>
                      <IconComponent className="w-6 h-6 stroke-[2]" />
                    </div>
                  </div>

                  {/* Title & Sub */}
                  <h3 className="font-display font-black text-2xl text-white group-hover:text-emerald-400 transition-colors duration-300 mb-3">
                    {item.title}
                  </h3>
                  <p className="font-sans text-sm text-gray-400 group-hover:text-gray-300 transition-colors duration-300 leading-relaxed font-light mb-6">
                    {item.description}
                  </p>

                  {/* Key Highlights bullet list */}
                  <ul className="space-y-2 mb-8">
                    {item.features.map((feat) => (
                      <li key={feat} className="flex items-center gap-2 text-xs text-gray-500 group-hover:text-gray-400 transition-colors duration-300">
                        <span className={`w-1.5 h-1.5 rounded-full bg-gradient-to-r ${item.gradient}`} />
                        <span className="font-medium tracking-wide uppercase">{feat}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Direct Action Link */}
                <div className="pt-4 border-t border-white/5 flex items-center justify-between text-sm font-bold text-white group-hover:text-emerald-400 transition-colors duration-300">
                  <span>Open Page Details</span>
                  <div className={`w-8 h-8 rounded-full bg-white/5 border border-white/10 group-hover:bg-gradient-to-br group-hover:${item.gradient} group-hover:border-transparent flex items-center justify-center transition-all duration-300`}>
                    <ArrowRight className="w-4 h-4 text-white group-hover:text-black transition-colors duration-300" />
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>

      </div>
    </section>
  );
}
