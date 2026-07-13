import { motion } from 'framer-motion';
import { Check } from 'lucide-react';
import { SectionHeader } from '@/components/ui/SectionHeader';
import { Button } from '@/components/ui/Button';
import { PRICING } from '@/data/home';
import { ROUTES } from '@/constants';
import { fadeUp, stagger, viewportOnce } from '@/utils/motion';
import styles from './Pricing.module.scss';

export function Pricing() {
  return (
    <section className="section">
      <div className="container">
        <SectionHeader
          eyebrow="Pricing"
          title="Simple, per-learner pricing."
          subtitle="No hidden fees. No surprise renewals. Cancel any time."
        />
        <motion.div
          className={styles.grid}
          variants={stagger}
          initial="hidden"
          whileInView="show"
          viewport={viewportOnce}
        >
          {PRICING.map((tier) => (
            <motion.article
              key={tier.name}
              className={`${styles.card} ${tier.highlighted ? styles.highlighted : ''}`}
              variants={fadeUp}
            >
              {tier.highlighted && <span className={styles.tag}>Most popular</span>}
              <h3>{tier.name}</h3>
              <p className={styles.desc}>{tier.description}</p>
              <div className={styles.price}>
                <strong>{tier.price}</strong>
                {tier.period && <span>{tier.period}</span>}
              </div>
              <ul>
                {tier.features.map((f) => (
                  <li key={f}><Check size={16} /> {f}</li>
                ))}
              </ul>
              <Button to={ROUTES.contact} variant={tier.highlighted ? 'primary' : 'outline'} size="md">
                {tier.cta}
              </Button>
            </motion.article>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
