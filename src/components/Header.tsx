/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect } from "react";
import { Dumbbell, Phone, Menu, X, MessageSquare } from "lucide-react";
import { gymPhoneNumber, INSTAGRAM_HANDLE } from "../data";

interface HeaderProps {
  currentPage: string;
}

export default function Header({ currentPage }: HeaderProps) {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navLinks = [
    { name: "Home", href: "#home" },
    { name: "Why RKM", href: "#why-choose" },
    { name: "Plans", href: "#membership" },
    { name: "Facilities", href: "#facilities" },
    { name: "Gallery", href: "#gallery" },
    { name: "Location", href: "#location" },
  ];

  const isActive = (href: string) => {
    const pageName = href.replace("#", "");
    if (currentPage === "home" && pageName === "home") return true;
    return currentPage === pageName;
  };

  return (
    <header
      id="main-header"
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled
          ? "bg-black/85 backdrop-blur-md border-b border-white/10 py-3 shadow-lg"
          : "bg-transparent py-5"
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between">
          {/* Logo */}
          <a href="#home" className="flex items-center gap-2 group">
            <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-emerald-400 to-teal-500 flex items-center justify-center shadow-[0_0_15px_rgba(16,185,129,0.3)] group-hover:scale-105 transition-transform duration-300">
              <Dumbbell className="w-5 h-5 text-black stroke-[2.5]" />
            </div>
            <div>
              <span className="font-display font-black text-xl tracking-tight text-white group-hover:text-emerald-400 transition-colors duration-300 block">
                RKM GYM
              </span>
              <span className="text-[10px] text-gray-400 tracking-widest uppercase block -mt-1 font-sans font-semibold">
                Premium • Jammu
              </span>
            </div>
          </a>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center gap-8">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                className={`font-sans text-sm font-medium transition-colors duration-300 relative py-2 ${
                  isActive(link.href)
                    ? "text-emerald-400 after:scale-x-100"
                    : "text-gray-400 hover:text-emerald-400 after:scale-x-0"
                } after:content-[''] after:absolute after:bottom-0 after:left-0 after:w-full after:h-[2px] after:bg-emerald-400 hover:after:scale-x-100 after:origin-right hover:after:origin-left after:transition-transform after:duration-300`}
              >
                {link.name}
              </a>
            ))}
          </nav>

          {/* Call and WhatsApp CTA Buttons */}
          <div className="hidden lg:flex items-center gap-4">
            <a
              href={`https://wa.me/919419194200?text=Hi RKM Gym Jammu! I want to enquire about membership plans.`}
              target="_blank"
              rel="noopener noreferrer"
              className="px-4 py-2 text-xs font-semibold text-gray-300 hover:text-white bg-white/5 hover:bg-white/10 border border-white/10 hover:border-emerald-500/30 rounded-full flex items-center gap-1.5 transition-all duration-300"
            >
              <MessageSquare className="w-3.5 h-3.5 text-emerald-400" />
              WhatsApp
            </a>
            <a
              href={`tel:${gymPhoneNumber}`}
              className="px-5 py-2 text-xs font-bold text-black bg-gradient-to-r from-emerald-400 to-teal-500 hover:from-emerald-500 hover:to-teal-600 rounded-full shadow-[0_4px_20px_-5px_rgba(16,185,129,0.3)] hover:shadow-[0_4px_25px_rgba(16,185,129,0.4)] flex items-center gap-1.5 transition-all duration-300"
            >
              <Phone className="w-3.5 h-3.5 stroke-[2.5]" />
              Call Gym
            </a>
          </div>

          {/* Mobile Menu Button */}
          <button
            id="mobile-menu-btn"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="p-2 lg:hidden text-gray-400 hover:text-white hover:bg-white/5 rounded-lg transition-colors"
            aria-label="Toggle navigation menu"
          >
            {mobileMenuOpen ? (
              <X className="w-6 h-6" />
            ) : (
              <Menu className="w-6 h-6" />
            )}
          </button>
        </div>
      </div>

      {/* Mobile Drawer Navigation */}
      {mobileMenuOpen && (
        <div id="mobile-drawer" className="lg:hidden absolute top-full left-0 right-0 bg-zinc-950 border-b border-white/10 shadow-2xl py-6 px-4 animate-fadeIn">
          <div className="flex flex-col gap-4">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                onClick={() => setMobileMenuOpen(false)}
                className={`font-display font-medium text-lg py-2 border-b border-white/5 last:border-0 transition-colors ${
                  isActive(link.href)
                    ? "text-emerald-400 font-bold"
                    : "text-gray-300 hover:text-emerald-400"
                }`}
              >
                {link.name}
              </a>
            ))}

            <div className="flex flex-col sm:flex-row gap-3 pt-4">
              <a
                href={`https://wa.me/919419194200?text=Hi RKM Gym Jammu! I want to enquire.`}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full justify-center px-4 py-3 text-sm font-semibold text-gray-300 bg-white/5 border border-white/10 rounded-xl flex items-center gap-2"
                onClick={() => setMobileMenuOpen(false)}
              >
                <MessageSquare className="w-4 h-4 text-emerald-400" />
                WhatsApp Enquiry
              </a>
              <a
                href={`tel:${gymPhoneNumber}`}
                className="w-full justify-center px-4 py-3 text-sm font-bold text-black bg-gradient-to-r from-emerald-400 to-teal-500 rounded-xl flex items-center gap-2 text-center"
                onClick={() => setMobileMenuOpen(false)}
              >
                <Phone className="w-4 h-4 stroke-[2.5]" />
                Call +91-9419194200
              </a>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
