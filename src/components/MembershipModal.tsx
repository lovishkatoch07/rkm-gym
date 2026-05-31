/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect, ChangeEvent, FormEvent } from "react";
import { X, Send, CheckCircle2, MessageSquare, PhoneCall } from "lucide-react";
import { gymPhoneNumber } from "../data";

interface MembershipModalProps {
  isOpen: boolean;
  onClose: () => void;
  selectedPlanName?: string;
}

export default function MembershipModal({
  isOpen,
  onClose,
  selectedPlanName = "Cardio Plan"
}: MembershipModalProps) {
  const [formData, setFormData] = useState({
    fullName: "",
    phoneNumber: "",
    chosenPlan: selectedPlanName,
    preferredSlot: "Morning (06:00 AM - 10:00 AM)"
  });
  const [isSubmitted, setIsSubmitted] = useState(false);

  // React to plan selection changes when modal opens or selectedPlanName changes
  useEffect(() => {
    if (isOpen) {
      setFormData((prev) => ({ ...prev, chosenPlan: selectedPlanName }));
    }
  }, [isOpen, selectedPlanName]);

  if (!isOpen) return null;

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.fullName || !formData.phoneNumber) {
      alert("Please fill in your basic contact details.");
      return;
    }
    setIsSubmitted(true);
  };

  // Compile pre-filled Whatsapp text message
  const whatsappText = encodeURIComponent(
    `Hello RKM GYM Jammu!\n\nI want to enroll under your *${formData.chosenPlan}* Plan.\n\n*Name:* ${formData.fullName}\n*Phone:* ${formData.phoneNumber}\n*Preferred Workout Timings:* ${formData.preferredSlot}\n\nCan you please confirm my slot allocation? Thank you!`
  );

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto flex items-center justify-center p-4">
      {/* Background Dark Overlay */}
      <div className="fixed inset-0 bg-black/80 backdrop-blur-sm transition-opacity" onClick={onClose} />

      {/* Main Modal Panel */}
      <div className="relative w-full max-w-lg bg-zinc-950 border border-white/10 rounded-3xl overflow-hidden shadow-2xl z-10 p-6 sm:p-8">
        
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 p-2 text-gray-400 hover:text-white hover:bg-white/5 rounded-full transition-colors"
          aria-label="Close modal"
        >
          <X className="w-5 h-5" />
        </button>

        {!isSubmitted ? (
          <div>
            <div className="mb-6">
              <span className="text-[10px] font-black tracking-widest text-emerald-400 uppercase block mb-1">
                SECURE YOUR SPOT
              </span>
              <h3 className="font-display font-black text-2xl text-white">
                RKM GYM JAMMU Enrollment
              </h3>
              <p className="font-sans text-xs text-gray-400 font-light mt-1">
                Enter your details to register. After simple submission, you can immediately notify our training coordinator via WhatsApp message.
              </p>
            </div>

            <form onSubmit={handleSubmit} className="space-y-4">
              {/* Full Name */}
              <div>
                <label htmlFor="fullName" className="block text-xs font-bold text-gray-300 uppercase tracking-wide mb-1.5">
                  Full Name
                </label>
                <input
                  type="text"
                  id="fullName"
                  name="fullName"
                  value={formData.fullName}
                  onChange={handleInputChange}
                  placeholder="e.g. Amir Kohli"
                  required
                  className="w-full px-4 py-3 bg-zinc-900 border border-white/10 rounded-xl text-sm text-white focus:outline-none focus:border-emerald-500 placeholder:text-gray-600 transition-colors"
                />
              </div>

              {/* Phone Number */}
              <div>
                <label htmlFor="phoneNumber" className="block text-xs font-bold text-gray-300 uppercase tracking-wide mb-1.5">
                  Mobile Number
                </label>
                <input
                  type="tel"
                  id="phoneNumber"
                  name="phoneNumber"
                  value={formData.phoneNumber}
                  onChange={handleInputChange}
                  placeholder="e.g. +91 94191 94200"
                  required
                  className="w-full px-4 py-3 bg-zinc-900 border border-white/10 rounded-xl text-sm text-white focus:outline-none focus:border-emerald-500 placeholder:text-gray-600 transition-colors"
                />
              </div>

              {/* Membership Plan Choice */}
              <div>
                <label htmlFor="chosenPlan" className="block text-xs font-bold text-gray-300 uppercase tracking-wide mb-1.5">
                  Preferred Program
                </label>
                <select
                  id="chosenPlan"
                  name="chosenPlan"
                  value={formData.chosenPlan}
                  onChange={handleInputChange}
                  className="w-full px-4 py-3 bg-zinc-900 border border-white/10 rounded-xl text-sm text-white focus:outline-none focus:border-emerald-500 transition-colors"
                >
                  <option value="Strength Plan">Strength Plan — ₹800/Month</option>
                  <option value="Cardio Plan">Cardio Plan — ₹1500/Month</option>
                </select>
              </div>

              {/* Preferred Workout timings slot */}
              <div>
                <label htmlFor="preferredSlot" className="block text-xs font-bold text-gray-300 uppercase tracking-wide mb-1.5">
                  Workout Timings Slot
                </label>
                <select
                  id="preferredSlot"
                  name="preferredSlot"
                  value={formData.preferredSlot}
                  onChange={handleInputChange}
                  className="w-full px-4 py-3 bg-zinc-900 border border-white/10 rounded-xl text-sm text-white focus:outline-none focus:border-emerald-500 transition-colors"
                >
                  <option value="Early Morning (05:00 AM - 08:00 AM)">Early Morning (05:00 AM - 08:00 AM)</option>
                  <option value="Morning (08:00 AM - 11:00 AM)">Morning (08:00 AM - 11:00 AM)</option>
                  <option value="Evening (04:00 PM - 07:00 PM)">Evening (04:00 PM - 07:00 PM)</option>
                  <option value="Late Evening (07:00 PM - 10:00 PM)">Late Evening (07:00 PM - 10:00 PM)</option>
                </select>
              </div>

              {/* Action Button */}
              <button
                type="submit"
                className="w-full mt-6 py-4 bg-gradient-to-r from-emerald-400 to-teal-500 hover:from-emerald-500 hover:to-teal-600 text-black font-display font-black rounded-xl text-sm shadow-[0_5px_15px_rgba(16,185,129,0.2)] flex items-center justify-center gap-2 transition-all cursor-pointer"
              >
                <Send className="w-4 h-4 stroke-[2.5]" />
                Proceed with Registration
              </button>
            </form>
          </div>
        ) : (
          <div className="text-center py-6">
            <div className="w-16 h-16 rounded-full bg-emerald-500/10 border border-emerald-500/20 flex items-center justify-center text-emerald-400 mx-auto mb-6">
              <CheckCircle2 className="w-8 h-8 stroke-[2.5] animate-bounce" />
            </div>

            <h3 className="font-display font-black text-2xl text-white">
              Successfully Registered!
            </h3>
            <p className="font-sans text-sm font-light text-gray-400 mt-2 max-w-sm mx-auto leading-relaxed">
              Hello <span className="font-bold text-white">{formData.fullName}</span>, we have provisionally reserved your slot! 
            </p>

            <div className="mt-8 p-4 rounded-2xl bg-zinc-900 border border-white/5 space-y-3">
              <span className="text-[10px] font-sans text-gray-500 font-extrabold tracking-widest uppercase">Summary Details</span>
              <div className="text-xs space-y-1">
                <p className="text-gray-300">Name: <span className="text-white font-semibold">{formData.fullName}</span></p>
                <p className="text-gray-300">Program: <span className="text-emerald-400 font-semibold">{formData.chosenPlan}</span></p>
                <p className="text-gray-300">Timings: <span className="text-white font-semibold">{formData.preferredSlot}</span></p>
              </div>
            </div>

            {/* Whatsapp Direct link */}
            <div className="mt-8 space-y-3">
              <a
                href={`https://wa.me/919419194200?text=${whatsappText}`}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full py-4 bg-gradient-to-r from-emerald-500 to-emerald-600 text-white font-display font-black rounded-xl text-sm shadow-lg flex items-center justify-center gap-2 hover:bg-emerald-600 transition-colors"
              >
                <MessageSquare className="w-5 h-5 fill-current" />
                Send enrollment to Trainer on WhatsApp
              </a>

              <a
                href={`tel:${gymPhoneNumber}`}
                className="w-full py-3 bg-zinc-900 hover:bg-zinc-800 text-gray-300 font-display font-bold rounded-xl text-xs flex items-center justify-center gap-1.5 transition-colors"
              >
                <PhoneCall className="w-3.5 h-3.5 text-emerald-400" />
                Or Call +91-9419194200
              </a>
            </div>

            <button
              onClick={() => {
                setIsSubmitted(false);
                onClose();
              }}
              className="mt-6 text-xs text-gray-500 hover:text-white underline"
            >
              Close Window
            </button>
          </div>
        )}

      </div>
    </div>
  );
}
