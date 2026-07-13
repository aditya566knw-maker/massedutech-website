import type { LucideIcon } from 'lucide-react';
import type { ReactNode } from 'react';

export interface NavItem {
  label: string;
  path: string;
  children?: NavItem[];
}

export interface Feature {
  icon: LucideIcon;
  title: string;
  description: string;
}

export interface Solution {
  slug: string;
  title: string;
  description: string;
  icon: LucideIcon;
  href: string;
}

export interface Stat {
  value: number;
  suffix?: string;
  label: string;
}

export interface Testimonial {
  quote: string;
  author: string;
  role: string;
  institution: string;
}

export interface FAQItem {
  question: string;
  answer: string;
}

export interface BlogPost {
  slug: string;
  title: string;
  excerpt: string;
  category: string;
  readTime: string;
  date: string;
  image: string;
}

export interface PricingTier {
  name: string;
  price: string;
  period?: string;
  description: string;
  features: string[];
  highlighted?: boolean;
  cta: string;
}

export type Theme = 'light' | 'dark';

export interface SEOProps {
  title?: string;
  description?: string;
  path?: string;
  children?: ReactNode;
}
