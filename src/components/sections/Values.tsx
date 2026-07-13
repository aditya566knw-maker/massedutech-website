import { motion } from 'framer-motion';
import { SectionHeader } from '@/components/ui/SectionHeader';
import { FeatureCard } from '@/components/ui/FeatureCard';
import { VALUES } from '@/data/about';
import { stagger, viewportOnce } from '@/utils/motion';
import styles from './Values.module.scss';

export function Values() {
  return (
    <section className="section">
      <div className="container">
        <SectionHeader eyebrow="What we believe" title="Four principles that guide every decision." />
        <motion.div
          className={styles.grid}
          variants={stagger}
          initial="hidden"
          whileInView="show"
          viewport={viewportOnce}
        >
          {VALUES.map((v) => <FeatureCard key={v.title} {...v} />)}
        </motion.div>
      </div>
    </section>
  );
}
