import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';
import { SectionHeader } from '@/components/ui/SectionHeader';
import { SOLUTIONS } from '@/data/home';
import { stagger, fadeUp, viewportOnce } from '@/utils/motion';
import styles from './Solutions.module.scss';

export function Solutions() {
  return (
    <section className="section" id="solutions">
      <div className="container">
        <SectionHeader
          eyebrow="Solutions"
          title="One platform. Every layer of education."
          subtitle="From K-12 classrooms to global corporate academies — MassEduTech unifies the tools your teams already need."
        />

        <motion.div
          className={styles.grid}
          variants={stagger}
          initial="hidden"
          whileInView="show"
          viewport={viewportOnce}
        >
          {SOLUTIONS.map(({ icon: Icon, ...s }) => (
            <motion.div key={s.slug} className={styles.card} variants={fadeUp}>
              <Link to={s.href} className={styles.link}>
                <div className={styles.icon}><Icon size={22} strokeWidth={1.8} /></div>
                <div className={styles.body}>
                  <h3>{s.title}</h3>
                  <p>{s.description}</p>
                </div>
                <ArrowUpRight className={styles.arrow} size={18} />
              </Link>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
