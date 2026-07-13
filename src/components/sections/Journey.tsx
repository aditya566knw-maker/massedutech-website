import { motion } from 'framer-motion';
import { SectionHeader } from '@/components/ui/SectionHeader';
import { fadeUp, stagger, viewportOnce } from '@/utils/motion';
import styles from './Journey.module.scss';

const STEPS = [
  { num: '01', title: 'Discover', desc: 'Kick-off, technical audit, and success metrics defined with your leadership team.' },
  { num: '02', title: 'Design', desc: 'Curriculum mapping, role permissions, and integration blueprint approved.' },
  { num: '03', title: 'Configure', desc: 'Your tenant is provisioned, branded, and connected to your existing stack.' },
  { num: '04', title: 'Launch', desc: 'Pilot cohort, faculty training, and a phased rollout with white-glove support.' },
  { num: '05', title: 'Scale', desc: 'Quarterly reviews, new modules, and continuous product engineering.' },
];

export function Journey() {
  return (
    <section className="section">
      <div className="container">
        <SectionHeader
          eyebrow="Student & Institution Journey"
          title="From kickoff to campus-wide adoption."
          subtitle="A predictable, five-stage delivery model refined across 500+ implementations."
        />
        <motion.ol
          className={styles.timeline}
          variants={stagger}
          initial="hidden"
          whileInView="show"
          viewport={viewportOnce}
        >
          {STEPS.map((s) => (
            <motion.li key={s.num} className={styles.step} variants={fadeUp}>
              <span className={styles.num}>{s.num}</span>
              <h3>{s.title}</h3>
              <p>{s.desc}</p>
            </motion.li>
          ))}
        </motion.ol>
      </div>
    </section>
  );
}
