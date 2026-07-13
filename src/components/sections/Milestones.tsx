import { motion } from 'framer-motion';
import { SectionHeader } from '@/components/ui/SectionHeader';
import { MILESTONES, LEADERS_STATS } from '@/data/about';
import { fadeUp, stagger, viewportOnce } from '@/utils/motion';
import styles from './Milestones.module.scss';

export function Milestones() {
  return (
    <section className={`section ${styles.wrap}`}>
      <div className="container">
        <SectionHeader eyebrow="Journey" title="Seven years, one mission." />

        <motion.ol
          className={styles.timeline}
          variants={stagger}
          initial="hidden"
          whileInView="show"
          viewport={viewportOnce}
        >
          {MILESTONES.map((m) => (
            <motion.li key={m.year} className={styles.item} variants={fadeUp}>
              <span className={styles.year}>{m.year}</span>
              <div>
                <h3>{m.title}</h3>
                <p>{m.desc}</p>
              </div>
            </motion.li>
          ))}
        </motion.ol>

        <motion.div
          className={styles.stats}
          variants={fadeUp}
          initial="hidden"
          whileInView="show"
          viewport={viewportOnce}
        >
          {LEADERS_STATS.map((s) => (
            <div key={s.label}>
              <strong>{s.value}</strong>
              <span>{s.label}</span>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
