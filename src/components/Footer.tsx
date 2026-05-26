/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { Dumbbell, Instagram, Facebook, Mail, Phone, MapPin, Star } from "lucide-react";
import { GYM_LOCATION, INSTAGRAM_HANDLE, FACEBOOK_HANDLE, GOOGLE_RATING, gymPhoneNumber } from "../data";

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-zinc-950 border-t border-white/10 text-gray-400 font-sans text-xs">
      {/* Top Footer Segment */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10">
          
          {/* Logo & Description */}
          <div className="md:col-span-5 space-y-5">
            <a href="#home" className="flex items-center gap-2 group">
              <div className="w-9 h-9 rounded-lg bg-gradient-to-br from-emerald-400 to-teal-500 flex items-center justify-center">
                <Dumbbell className="w-4.5 h-4.5 text-black stroke-[2.5]" />
              </div>
              <div>
                <span className="font-display font-black text-lg tracking-tight text-white group-hover:text-emerald-400 transition-colors block">
                  RKM GYM
                </span>
                <span className="text-[9px] text-gray-500 tracking-widest uppercase block -mt-1 font-semibold">
                  Affordable Premium • Jammu
                </span>
              </div>
            </a>
            <p className="text-gray-400 leading-relaxed font-light text-sm">
              We provide Jammu’s most hygienic, well-equipped, and affordable premium gym experience. Located conveniently in Gandhi Nagar, Gandhi Nagar's favorite workout hub for lifters and beginners alike.
            </p>
            {/* Social handles */}
            <div className="flex items-center gap-3 pt-2">
              <a
                href={`https://instagram.com/${INSTAGRAM_HANDLE}`}
                target="_blank"
                rel="noopener noreferrer"
                className="w-8 h-8 rounded-lg bg-white/5 border border-white/10 hover:border-emerald-400 hover:bg-emerald-400 hover:text-black flex items-center justify-center text-gray-400 transition-all duration-300"
                aria-label="Instagram profile"
              >
                <Instagram className="w-4 h-4" />
              </a>
              <a
                href={`https://facebook.com/${FACEBOOK_HANDLE}`}
                target="_blank"
                rel="noopener noreferrer"
                className="w-8 h-8 rounded-lg bg-white/5 border border-white/10 hover:border-emerald-400 hover:bg-emerald-400 hover:text-black flex items-center justify-center text-gray-400 transition-all duration-300"
                aria-label="Facebook page"
              >
                <Facebook className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Location Links */}
          <div className="md:col-span-4 space-y-4 text-sm">
            <h4 className="font-display font-bold text-sm text-white tracking-wide uppercase">
              Location details
            </h4>
            <ul className="space-y-3 font-light text-gray-400">
              <li className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                <span>3-A/C, Green Belt Rd, Gandhi Nagar, Jammu, Jammu and Kashmir 180004</span>
              </li>
              <li className="flex items-center gap-2.5">
                <Phone className="w-4 h-4 text-emerald-400 shrink-0" />
                <span>Call support: <a href={`tel:${gymPhoneNumber}`} className="text-white hover:text-emerald-400">{gymPhoneNumber}</a></span>
              </li>
              <li className="flex items-center gap-2.5">
                <Mail className="w-4 h-4 text-emerald-400 shrink-0" />
                <span>Email response: <a href="mailto:info@rkmgym.com" className="text-white hover:text-emerald-400">info@rkmgym.com</a></span>
              </li>
            </ul>
          </div>

          {/* Quick Nav Links */}
          <div className="md:col-span-3 space-y-4 text-sm">
            <h4 className="font-display font-bold text-sm text-white tracking-wide uppercase">
              Quick Links
            </h4>
            <div className="grid grid-cols-2 gap-2 text-gray-400 font-light">
              <a href="#home" className="hover:text-emerald-400 transition-colors">Home</a>
              <a href="#why-choose" className="hover:text-emerald-400 transition-colors">Why RKM</a>
              <a href="#membership" className="hover:text-emerald-400 transition-colors">Plans</a>
              <a href="#facilities" className="hover:text-emerald-400 transition-colors">Facilities</a>
              <a href="#gallery" className="hover:text-emerald-400 transition-colors">Gallery</a>
              <a href="#location" className="hover:text-emerald-400 transition-colors">Location</a>
            </div>
            
            {/* Stars display */}
            <div className="pt-4 border-t border-white/5 flex items-center gap-2">
              <div className="flex text-emerald-400">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="w-3.5 h-3.5 fill-current stroke-none" />
                ))}
              </div>
              <span className="text-[11px] text-gray-300 font-bold">
                {GOOGLE_RATING.stars} ★ Rating on Google
              </span>
            </div>
          </div>

        </div>
      </div>

      {/* Bottom Legal Segment */}
      <div className="bg-black py-6 border-t border-white/5">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-gray-500">
          <p>© {currentYear} RKM GYM Jammu. All absolute rights reserved.</p>
          <div className="flex gap-4">
            <a href="#" className="hover:text-gray-400">Terms of Service</a>
            <span>•</span>
            <a href="#" className="hover:text-gray-400">Privacy Shield</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
