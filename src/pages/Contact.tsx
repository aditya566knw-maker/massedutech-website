import { motion } from 'framer-motion';
import { Mail, Phone, MapPin, Clock } from 'lucide-react';
import { SEO } from '@/components/ui/SEO';
import { PageHero } from '@/components/ui/PageHero';
import { ContactForm } from '@/components/sections/ContactForm';
import { COMPANY } from '@/constants';
import { fadeUp, viewportOnce } from '@/utils/motion';
import styles from './Contact.module.scss';

const CONTACT_METHODS = [
  { icon: Mail, label: 'Email', value: COMPANY.email, href: `mailto:${COMPANY.email}` },
  { icon: Phone, label: 'Sales', value: COMPANY.phone, href: `tel:${COMPANY.phone.replace(/\s/g, '')}` },
  { icon: MapPin, label: 'HQ', value: COMPANY.address },
  { icon: Clock, label: 'Support hours', value: '24/7 for Enterprise customers' },
];

export default function Contact() {
  return (
    <>
      <SEO title="Contact" description="Book a demo, ask a question, or talk to our sales team. We respond within one business day." path="/contact" />
      <PageHero
        eyebrow="Contact"
        title="Let's talk about what you are building."
        subtitle="A member of our education team will respond within one business day. For urgent support issues, existing customers can email support@massedutech.com."
      />

      <section className="section">
        <div className={`container ${styles.grid}`}>
          <motion.div
            className={styles.info}
            variants={fadeUp}
            initial="hidden"
            whileInView="show"
            viewport={viewportOnce}
          >
            <h2>Reach us directly.</h2>
            <p>Prefer email or a call? Our sales team is available across time zones.</p>
            <ul className={styles.methods}>
              {CONTACT_METHODS.map(({ icon: Icon, label, value, href }) => (
                <li key={label}>
                  <div className={styles.icon}><Icon size={18} strokeWidth={1.8} /></div>
                  <div>
                    <span className={styles.methodLabel}>{label}</span>
                    {href ? <a href={href}>{value}</a> : <span>{value}</span>}
                  </div>
                </li>
              ))}
            </ul>
          </motion.div>

          <motion.div
            variants={fadeUp}
            initial="hidden"
            whileInView="show"
            viewport={viewportOnce}
          >
            <ContactForm />
          </motion.div>
        </div>
      </section>
    </>
  );
}
