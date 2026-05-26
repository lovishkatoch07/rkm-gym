/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { Testimonial, Facility, MembershipPlan, WhyChooseItem, GalleryItem } from "./types";

export const GOOGLE_RATING = {
  stars: 4.4,
  reviewsCount: "110+",
  source: "Google Reviews"
};

export const INSTAGRAM_HANDLE = "rkmgym_jammu";
export const FACEBOOK_HANDLE = "rkmgym.jammu";
export const gymPhoneNumber = "+919419194200"; // Real-style contact
export const GYM_LOCATION = {
  address: "3-A/C, Green Belt Rd, Gandhi Nagar, Jammu, Jammu and Kashmir 180004",
  mapEmbedUrl: "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3356.5912386419515!2d74.8647039!3d32.7100959!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!2f40!3m2!1i1024!2i768!2f40!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x391e846059c28891%3A0xe4f7574ea6d12347!2shere%20RKM%20GYM!5e0!3m2!1sen!2sin!4v1700000000000!5m2!1sen!2sin", // Valid Google Map placeholder embed or near real coordinates
  gmapsLink: "https://maps.app.goo.gl/YmsN1C4qgM4MvS3K7",
  openingHours: [
    { day: "Monday - Saturday", hours: "05:00 AM - 10:00 PM" },
    { day: "Sunday", hours: "06:00 AM - 11:00 AM" }
  ]
};

export const membershipPlans: MembershipPlan[] = [
  {
    id: "strength-training",
    name: "Strength Plan",
    price: 800,
    period: "month",
    badge: "Popular Value",
    features: [
      "Full access to Heavy Weight area",
      "Custom free-weights training setup",
      "Essential gym accessories & safety belts",
      "Central air-conditioned comfort",
      "Hot & Cold RO Purified Water",
      "Pristine hygienic floors & restrooms",
      "Beginner-friendly basic guidance",
      "No hidden maintenance fees"
    ],
    recommended: false
  },
  {
    id: "cardio-training",
    name: "Cardio Plan",
    price: 1500,
    period: "month",
    badge: "Premium Elite",
    features: [
      "ALL Strength Plan benefits included",
      "Unlimited access to High-End Cardio Zone",
      "Premium Treadmills & Cross Trainers",
      "Interactive digital interface on cardio machines",
      "Priority assistance from motivating trainers",
      "Personal locker accessibility",
      "Flexible workout hours slots",
      "Complementary fitness body analysis"
    ],
    recommended: true
  }
];

export const facilities: Facility[] = [
  {
    id: "cardio-machines",
    title: "Cardio Zone",
    description: "Equipped with pristine commercial-grade treadmills, stationary bikes, and cross-trainers for elite stamina building.",
    iconName: "Flame"
  },
  {
    id: "heavy-weights",
    title: "Heavy Resistance Section",
    description: "Premium olympic-grade barbells, multi-grip pullup bars, dumbbells up to 40kg+ and plate-loaded heavy machines.",
    iconName: "Dumbbell"
  },
  {
    id: "air-conditioned",
    title: "Optimized Temperature Control",
    description: "Keep your training intensity high under complete central air-conditioning, engineered for active fresh air extraction.",
    iconName: "Wind"
  },
  {
    id: "ro-water",
    title: "Pure RO Drinking Water",
    description: "Stay hydrated with clean, double-filtered Hot, Cold, and Room Temperature RO water systems available at all times.",
    iconName: "Droplet"
  },
  {
    id: "cleanliness",
    title: "Impeccable Cleanliness & Sanitation",
    description: "Strict multi-cycle sanitation schedules ensuring spotless benches, accessories, disinfected floors, and healthy air quality.",
    iconName: "Sparkles"
  },
  {
    id: "gym-accessories",
    title: "Essential Gym Accessories",
    description: "High-quality yoga mats, foam rollers, resistance loops, wrist wraps, lifting belts, and premium lifting chalk ready for training.",
    iconName: "ShieldCheck"
  }
];

export const whyChooseItems: WhyChooseItem[] = [
  {
    id: "affordable-pricing",
    title: "Incredible Price-To-Value Ratio",
    description: "Unlock absolute elite-quality training facilities starting at just ₹800/month. No heavy initiation charges, complete cost transparency.",
    iconName: "BadgeIndianRupee",
    accentText: "Best Rate in Jammu"
  },
  {
    id: "hygienic-environment",
    title: "Unrivaled Hygienic Shield",
    description: "We lead Jammu with our pristine cleanliness index. Equipment is actively wiped after sessions, maintaining 100% odor-free conditions.",
    iconName: "CheckCircle2",
    accentText: "Always Spotless"
  },
  {
    id: "modern-equipment",
    title: "Modern Biomechanical Brands",
    description: "Our range contains scientifically-aligned weight stacks and plate structures designed to protect joints and maximize muscle activation.",
    iconName: "Cpu",
    accentText: "State-of-the-Art"
  },
  {
    id: "motivating-atmosphere",
    title: "Calm, Focused & Welcoming",
    description: "Experience positive fitness energy with carefully designed acoustics, motivational lighting, and zero intimidation.",
    iconName: "HeartHandshake",
    accentText: "Positive Vibes Only"
  }
];

export const testimonials: Testimonial[] = [
  {
    id: "review-1",
    author: "Amir Kohli",
    role: "Regular Member, Jammu",
    rating: 5,
    text: "Great workouts, positive vibes, and visible results within weeks. The environment is always encouraging, which makes me look forward to my workouts.",
    date: "2 months ago",
    isGoogleReview: true
  },
  {
    id: "review-2",
    author: "Rohan Sharma",
    role: "Fitness Enthusiast",
    rating: 5,
    text: "The atmosphere is extremely calm and focused. There is no unnecessary display or crowd noise. Best place in Jammu to concentrate on high-quality lifting.",
    date: "1 month ago",
    isGoogleReview: true
  },
  {
    id: "review-3",
    author: "Dr. Shalini Mehta",
    role: "Regular Lifter",
    rating: 5,
    text: "Absolutely safe and hygienic environment. This was my top priority when picking a local gym, and RKM Gym delivers perfectly on this. Super clean and well-maintained.",
    date: "3 weeks ago",
    isGoogleReview: true
  },
  {
    id: "review-4",
    author: "Pranav Gupta",
    role: "Strength Trainer",
    rating: 4,
    text: "Highly affordable membership fee for such standard facilities. Well-equipped gym with outstanding cardio and strength training sections. Highly recommended!",
    date: "3 months ago",
    isGoogleReview: true
  }
];

export const galleryItems: GalleryItem[] = [
  {
    id: "gal-1",
    imageUrl: "https://images.unsplash.com/photo-1540497077202-7c8a3999166f?q=80&w=800&auto=format&fit=crop",
    category: "Cardio Zone",
    title: "Ultra-Modern Treadmills",
    caption: "Pristine, commercial Cardio setups overlooking Gandhi Nagar's scenic Green Belt."
  },
  {
    id: "gal-2",
    imageUrl: "https://images.unsplash.com/photo-1574680096145-d05b474e2155?q=80&w=800&auto=format&fit=crop",
    category: "Strength Training",
    title: "Heavy Resistance Rack",
    caption: "Premium metal bells, high weight capacities, and disinfected anti-slip bars."
  },
  {
    id: "gal-3",
    imageUrl: "https://images.unsplash.com/photo-1517838277536-f5f99be501cd?q=80&w=800&auto=format&fit=crop",
    category: "Workout Setup",
    title: "Disinfected Weight Plates",
    caption: "Clean, organized plate stacks with convenient grip patterns for easy loading."
  },
  {
    id: "gal-4",
    imageUrl: "https://images.unsplash.com/photo-1571902943202-507ec2618e8f?q=80&w=800&auto=format&fit=crop",
    category: "Interior Design",
    title: "Symmetric Aesthetic Layout",
    caption: "Spacious training floors designed for safe biomechanical movement paths."
  },
  {
    id: "gal-5",
    imageUrl: "https://images.unsplash.com/photo-1581009146145-b5ef050c2e1e?q=80&w=800&auto=format&fit=crop",
    category: "Pure RO Water",
    title: "Hydration Facilities",
    caption: "State of the art hot and cold RO water dispensers situated at key access nodes."
  },
  {
    id: "gal-6",
    imageUrl: "https://images.unsplash.com/photo-1593079831268-3381b0db4a77?q=80&w=800&auto=format&fit=crop",
    category: "Acoustics & Air",
    title: "Pure Airflow",
    caption: "Fully-functional high-capacity central air conditioners managing crisp cooling temperature."
  }
];

export const mockCounters = [
  { value: "4.4 ★", label: "Google Rating", sub: "110+ reviews verified" },
  { value: "₹800", label: "Starting Plan", sub: "Most affordable in Gandhi Nagar" },
  { value: "100%", label: "Hygienic Shield", sub: "Spotless multi-cycle clean daily" },
  { value: "05 AM", label: "Early Access", sub: "Work out in your preferred slot" }
];
