/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export interface Testimonial {
  id: string;
  author: string;
  role: string;
  rating: number;
  text: string;
  date: string;
  isGoogleReview?: boolean;
}

export interface Facility {
  id: string;
  title: string;
  description: string;
  iconName: string;
}

export interface MembershipPlan {
  id: string;
  name: string;
  price: number;
  period: string;
  badge?: string;
  features: string[];
  recommended?: boolean;
}

export interface WhyChooseItem {
  id: string;
  title: string;
  description: string;
  iconName: string;
  accentText?: string;
}

export interface GalleryItem {
  id: string;
  imageUrl: string;
  category: string;
  title: string;
  caption: string;
}
