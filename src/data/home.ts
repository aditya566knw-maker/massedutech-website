import {
  Brain, GraduationCap, Building2, Users, ClipboardCheck, LineChart,
  Shield, Zap, Globe, Sparkles, BookOpen, BarChart3,
} from 'lucide-react';
import type { Solution, Feature, Stat, Testimonial, FAQItem, BlogPost, PricingTier } from '@/types';
import { ROUTES } from '@/constants';

export const SOLUTIONS: Solution[] = [
  { slug: 'ai-learning', title: 'AI Powered Learning', description: 'Adaptive learning paths that adjust to every learner in real time.', icon: Brain, href: ROUTES.products },
  { slug: 'lms', title: 'Learning Management System', description: 'A modern LMS for courses, cohorts, and credentials — at any scale.', icon: BookOpen, href: ROUTES.products },
  { slug: 'school-erp', title: 'School ERP', description: 'Admissions, attendance, fees, and academics unified in one platform.', icon: Building2, href: ROUTES.institutions },
  { slug: 'university-erp', title: 'University ERP', description: 'Enterprise-grade ERP built for the complexity of higher education.', icon: GraduationCap, href: ROUTES.institutions },
  { slug: 'corporate', title: 'Corporate Learning', description: 'Upskill your workforce with role-based learning and analytics.', icon: Users, href: ROUTES.corporate },
  { slug: 'assessment', title: 'Assessment Platform', description: 'Secure online exams with AI proctoring and detailed analytics.', icon: ClipboardCheck, href: ROUTES.products },
];

export const FEATURES: Feature[] = [
  { icon: Shield, title: 'Enterprise-grade security', description: 'SOC 2 Type II and FERPA-aligned. Encryption at rest and in transit by default.' },
  { icon: Zap, title: 'Built for scale', description: 'Powers institutions with 100 to 100,000 learners on the same platform.' },
  { icon: Sparkles, title: 'AI, actually useful', description: 'Personalized paths, smart grading, and content generation grounded in your curriculum.' },
  { icon: Globe, title: 'Global by design', description: '14 languages, regional data residency, and 24/7 support across time zones.' },
  { icon: LineChart, title: 'Analytics that decide', description: 'Real-time dashboards for administrators, faculty, and learners.' },
  { icon: BarChart3, title: 'Open ecosystem', description: 'REST and GraphQL APIs, LTI 1.3, SCIM, SSO, and 40+ native integrations.' },
];

export const STATS: Stat[] = [
  { value: 500, suffix: '+', label: 'Institutions served' },
  { value: 2, suffix: 'M+', label: 'Active learners' },
  { value: 40, suffix: '+', label: 'Countries' },
  { value: 99.99, suffix: '%', label: 'Platform uptime' },
];

export const TESTIMONIALS: Testimonial[] = [
  { quote: 'We migrated 32,000 students to MassEduTech in a single semester. The rollout was the smoothest technical project we have run in a decade.', author: 'Dr. Anika Rao', role: 'Chief Digital Officer', institution: 'Meridian University' },
  { quote: 'The AI grading assistant cut our faculty grading time by 60% — without a single complaint about accuracy. That is remarkable.', author: 'Prof. Marcus Bell', role: 'Dean of Sciences', institution: 'Northfield Institute' },
  { quote: 'Assessment security was our biggest concern. MassEduTech proctoring has flagged issues our old vendor missed entirely.', author: 'Sarah Chen', role: 'Director of Assessments', institution: 'Cascadia Public Schools' },
];

export const FAQS: FAQItem[] = [
  { question: 'How long does implementation take?', answer: 'Typical school deployments launch in 4–6 weeks. Enterprise universities and large corporates plan for 8–12 weeks with a dedicated success engineer.' },
  { question: 'Can MassEduTech integrate with our existing systems?', answer: 'Yes. We support SSO (SAML, OIDC), SCIM provisioning, LTI 1.3, and native integrations with Google Workspace, Microsoft 365, Zoom, Stripe, and 40+ tools. Custom integrations are available on Enterprise plans.' },
  { question: 'Is our student data secure and compliant?', answer: 'MassEduTech is SOC 2 Type II certified and aligned with GDPR, FERPA, and India DPDP. Data is encrypted at rest (AES-256) and in transit (TLS 1.3). Regional data residency is available.' },
  { question: 'Do you offer training for our staff?', answer: 'Every deployment includes admin, faculty, and IT training. We provide role-based learning paths, live workshops, and a 24/7 knowledge base.' },
  { question: 'How is pricing structured?', answer: 'We price per active learner per month with volume tiers. Institutions can choose annual or multi-year commitments. Contact sales for a tailored quote.' },
  { question: 'What support levels do you offer?', answer: 'Every customer gets email and chat support. Growth and Enterprise plans include named CSMs, priority response SLAs, and quarterly business reviews.' },
];

export const BLOG_POSTS: BlogPost[] = [
  { slug: 'ai-in-classrooms-2025', title: 'What actually works: AI in K-12 classrooms in 2025', excerpt: 'A pragmatic look at where AI is delivering measurable outcomes for teachers — and where it is still noise.', category: 'Insights', readTime: '8 min read', date: 'Dec 12, 2025', image: 'https://images.unsplash.com/photo-1503676260728-1c00da094a0b?w=800&q=80' },
  { slug: 'university-erp-migration', title: 'The university ERP migration playbook', excerpt: 'A field-tested guide to moving a mid-sized university off legacy systems without disrupting a single semester.', category: 'Guides', readTime: '12 min read', date: 'Dec 5, 2025', image: 'https://images.unsplash.com/photo-1523240795612-9a054b0db644?w=800&q=80' },
  { slug: 'assessment-integrity', title: 'Assessment integrity beyond proctoring', excerpt: 'Why exam integrity is a design problem, not a surveillance problem — and what to do about it.', category: 'Research', readTime: '6 min read', date: 'Nov 28, 2025', image: 'https://images.unsplash.com/photo-1434030216411-0b793f4b4173?w=800&q=80' },
];

export const PRICING: PricingTier[] = [
  { name: 'Starter', price: '$4', period: 'per learner / month', description: 'For schools and programs getting started.', features: ['Up to 500 learners', 'Core LMS + assessments', 'Standard integrations', 'Email support'], cta: 'Start free trial' },
  { name: 'Growth', price: '$8', period: 'per learner / month', description: 'For growing institutions and mid-market corporates.', features: ['Unlimited learners', 'Full ERP + LMS + Analytics', 'AI grading and paths', 'Priority support + CSM'], highlighted: true, cta: 'Book a demo' },
  { name: 'Enterprise', price: 'Custom', description: 'For universities, systems, and Fortune 1000.', features: ['Multi-tenant + data residency', 'Custom integrations + SSO', 'Dedicated success engineer', '24/7 SLA + quarterly reviews'], cta: 'Talk to sales' },
];

export const TRUSTED_BY = [
  'Meridian University', 'Northfield Institute', 'Cascadia Schools',
  'Verdant Academy', 'Halcyon College', 'Ridgeway Group',
];
