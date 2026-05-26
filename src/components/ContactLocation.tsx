/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect } from "react";
import { motion } from "motion/react";
import { MapPin, Phone, Clock, MessageSquare, ExternalLink, Calendar } from "lucide-react";
import { GYM_LOCATION, gymPhoneNumber } from "../data";

export default function ContactLocation() {
  const [isOpenNow, setIsOpenNow] = useState(false);
  const [currentTimeStr, setCurrentTimeStr] = useState("");

  useEffect(() => {
    const checkGymOpen = () => {
      // Current hours in Jammu (GMT+5.30). Let's calculate the current hour in local IST or general local time context.
      const now = new Date();
      
      // Since container time might be UTC, let's derive standard local hour or utilize simple client clock.
      const hour = now.getHours();
      const minutes = now.getMinutes();
      const day = now.getDay(); // 0 is Sunday, 1 is Monday...

      let open = false;
      if (day === 0) {
        // Sunday: 06:00 AM - 11:00 AM
        if (hour >= 6 && hour < 11) {
          open = true;
        }
      } else {
        // Monday-Saturday: 05:00 AM - 10:00 PM (22:00)
        if (hour >= 5 && hour < 22) {
          open = true;
        }
      }
      setIsOpenNow(open);

      // Simple time representation
      const displayHours = hour % 12 || 12;
      const ampm = hour >= 12 ? "PM" : "AM";
      const paddingMin = minutes < 10 ? `0${minutes}` : minutes;
      setCurrentTimeStr(`${displayHours}:${paddingMin} ${ampm}`);
    };

    checkGymOpen();
    const interval = setInterval(checkGymOpen, 60000);
    return () => clearInterval(interval);
  }, []);

  return (
    <section id="location" className="py-24 bg-black relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Heading */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-emerald-400 text-xs font-black tracking-widest uppercase">
            FIND OUR LOCATION
          </span>
          <h2 className="font-display font-black text-3xl sm:text-4xl md:text-5xl text-white mt-1 tracking-tight">
            Visit RKM Gym Jammu
          </h2>
          <div className="h-1.5 w-24 bg-emerald-500 mx-auto mt-4 rounded-full" />
          <p className="font-sans text-gray-400 mt-4 leading-relaxed font-light">
            Conveniently situated in Gandhi Nagar with massive front parking, easy pedestrian access, and clean neighborhood atmosphere.
          </p>
        </div>

        {/* Contact Info & Map Row */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          
          {/* Informational Column (5 cols) */}
          <div className="lg:col-span-5 flex flex-col justify-between gap-8 h-full">
            
            <div className="space-y-6">
              {/* Active Status Display Badge */}
              <div className="p-4 rounded-2xl bg-zinc-900 border border-white/5 flex items-center justify-between">
                <div>
                  <span className="text-xs font-sans text-gray-400 block">Current Status</span>
                  <div className="flex items-center gap-2 mt-0.5">
                    <span className={`w-2 h-2 rounded-full ${isOpenNow ? "bg-emerald-500 animate-pulse" : "bg-rose-500"}`} />
                    <span className="text-sm font-semibold text-white uppercase tracking-wide">
                      {isOpenNow ? "Open Right Now" : "Closed for the day"}
                    </span>
                  </div>
                </div>
                <div className="text-right">
                  <span className="text-[10px] font-sans text-gray-400 block uppercase font-bold tracking-wider">Your Device Time</span>
                  <span className="text-sm font-bold text-emerald-400 font-mono mt-0.5 block">{currentTimeStr}</span>
                </div>
              </div>

              {/* Real Gym Details Card */}
              <div className="p-6 sm:p-8 rounded-3xl bg-zinc-900 border border-white/5 space-y-6">
                
                {/* 1. Address */}
                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 rounded-xl bg-emerald-500/10 border border-emerald-500/20 flex items-center justify-center text-emerald-400 shrink-0">
                    <MapPin className="w-5 h-5" />
                  </div>
                  <div>
                    <h4 className="font-display font-bold text-base text-white">Full Address</h4>
                    <p className="font-sans text-sm text-gray-400 mt-1 leading-relaxed font-light">
                      {GYM_LOCATION.address}
                    </p>
                  </div>
                </div>

                {/* 2. Phone Call */}
                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 rounded-xl bg-emerald-500/10 border border-emerald-500/20 flex items-center justify-center text-emerald-400 shrink-0">
                    <Phone className="w-5 h-5" />
                  </div>
                  <div>
                    <h4 className="font-display font-bold text-base text-white">Contact Helplines</h4>
                    <p className="font-sans text-sm text-gray-400 mt-0.5 font-light">
                      Call us: <a href={`tel:${gymPhoneNumber}`} className="text-emerald-400 hover:underline font-bold">{gymPhoneNumber}</a>
                    </p>
                  </div>
                </div>

                {/* 3. Opening Hours */}
                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 rounded-xl bg-emerald-500/10 border border-emerald-500/20 flex items-center justify-center text-emerald-400 shrink-0">
                    <Calendar className="w-5 h-5" />
                  </div>
                  <div className="w-full">
                    <h4 className="font-display font-bold text-base text-white mb-2">Opening Hours</h4>
                    <div className="space-y-1.5 w-full">
                      {GYM_LOCATION.openingHours.map((sched, index) => (
                        <div key={index} className="flex justify-between items-center text-xs font-sans border-b border-white/5 pb-1 last:border-0 last:pb-0">
                          <span className="text-gray-400">{sched.day}</span>
                          <span className="font-semibold text-white font-mono">{sched.hours}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>

              </div>
            </div>

            {/* CTAs */}
            <div className="flex flex-col sm:flex-row gap-4 mt-auto">
              <a
                href={`tel:${gymPhoneNumber}`}
                className="w-full px-5 py-4 bg-gradient-to-r from-emerald-400 to-teal-500 hover:from-emerald-400 hover:to-teal-600 text-black font-display font-bold rounded-xl flex items-center justify-center gap-2 shadow-[0_5px_15px_rgba(16,185,129,0.2)]"
              >
                <Phone className="w-4 h-4 stroke-[2.5]" />
                Call Direct Now
              </a>
              <a
                href={`https://wa.me/919419194200?text=Hi RKM Gym Jammu! I am interested in joining. Please guide.`}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full px-5 py-4 bg-white/5 hover:bg-white/10 border border-white/10 text-white font-display font-bold rounded-xl flex items-center justify-center gap-2 transition-colors"
              >
                <MessageSquare className="w-4 h-4 text-emerald-400" />
                WhatsApp Message
              </a>
            </div>

          </div>

          {/* Map Column (7 cols) */}
          <div className="lg:col-span-7 rounded-3xl overflow-hidden border border-white/10 bg-zinc-900 min-h-[350px] shadow-2xl relative flex flex-col justify-between">
            <iframe
              title="RKM Gym Location Map"
              src={GYM_LOCATION.mapEmbedUrl}
              className="w-full h-full min-h-[320px] grayscale brightness-75 contrast-120 border-0"
              allowFullScreen={true}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
            {/* Overlay link button to redirect on map app */}
            <div className="absolute bottom-4 left-4 right-4">
              <a
                href={GYM_LOCATION.gmapsLink}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 bg-black/85 backdrop-blur-md border border-white/15 hover:border-emerald-400/40 px-4 py-2.5 rounded-xl text-xs font-semibold text-white shadow-lg tracking-wide hover:text-emerald-400 transition-all duration-300"
              >
                Open in Google Maps
                <ExternalLink className="w-3.5 h-3.5" />
              </a>
            </div>
          </div>

        </div>

      </div>
    </section>
  );
}
