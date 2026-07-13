import { Target, Heart, Compass, Users } from 'lucide-react';
import type { Feature } from '@/types';

export const VALUES: Feature[] = [
  { icon: Target, title: 'Outcomes over output', description: 'We measure success by learner outcomes, not features shipped. Every roadmap decision starts with what actually moves the needle.' },
  { icon: Heart, title: 'Educator empathy', description: 'Half our team has taught in a classroom. We build tools we would use ourselves — never software imposed on people who never asked for it.' },
  { icon: Compass, title: 'Long-term thinking', description: 'Education is a decade game. We plan for the ten-year customer, not the quarterly demo. Every technical decision compounds over time.' },
  { icon: Users, title: 'Radical clarity', description: 'Documented, explicit, and public by default. Roadmaps, incidents, pricing, decisions — clarity is the foundation of trust with schools.' },
];

export const MILESTONES = [
  { year: '2018', title: 'Founded in Bangalore', desc: 'Three educators and two engineers set out to rebuild the school ERP from scratch.' },
  { year: '2020', title: 'First 100 schools', desc: 'Onboarded 100 K-12 institutions across India during the pandemic, learning what actually matters.' },
  { year: '2022', title: 'Series B and university launch', desc: 'Raised $42M and launched the higher-education platform serving 12 universities in year one.' },
  { year: '2024', title: 'AI grading and 500+ customers', desc: 'Shipped the AI grading assistant. Crossed 500 institutions across 40 countries.' },
  { year: '2025', title: 'Enterprise + global expansion', desc: 'Opened offices in Singapore and London. Launched Corporate Learning for Fortune 1000.' },
];

export const LEADERS_STATS = [
  { value: '150+', label: 'Team members' },
  { value: '6', label: 'Offices worldwide' },
  { value: '$62M', label: 'Total raised' },
  { value: '92%', label: 'Employee retention' },
];
