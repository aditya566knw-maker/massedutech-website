import { motion } from 'framer-motion';
import { SectionHeader } from '@/components/ui/SectionHeader';
import { FeatureCard } from '@/components/ui/FeatureCard';
import { FEATURES } from '@/data/home';
import { stagger, viewportOnce } from '@/utils/motion';
import styles from './Features.module.scss';

export function Features() {
  return (
    <section className={`section ${styles.wrap}`}>
      <div className="container">
        <SectionHeader
          eyebrow="Why MassEduTech"
          title="Built for the reality of running an institution."
          subtitle="Six things every deployment gets on day one — not day 180."
        />

        <motion.div
          className={styles.grid}
          variants={stagger}
          initial="hidden"
          whileInView="show"
          viewport={viewportOnce}
        >
          {FEATURES.map((f) => (
            <FeatureCard key={f.title} {...f} />
          ))}
        </motion.div>
      </div>
    </section>
  );
}
