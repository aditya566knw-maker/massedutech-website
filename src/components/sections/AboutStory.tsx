import { motion } from 'framer-motion';
import { fadeUp, stagger, viewportOnce } from '@/utils/motion';
import styles from './AboutStory.module.scss';

export function AboutStory() {
  return (
    <section className={`section ${styles.wrap}`}>
      <motion.div
        className={`container ${styles.grid}`}
        variants={stagger}
        initial="hidden"
        whileInView="show"
        viewport={viewportOnce}
      >
        <motion.div className={styles.copy} variants={fadeUp}>
          <span className={styles.eyebrow}>Our story</span>
          <h2>We are rebuilding the software layer of education.</h2>
        </motion.div>
        <motion.div className={styles.body} variants={fadeUp}>
          <p>
            MassEduTech was founded on a simple observation: the software running most schools and universities was written a generation ago. It survived — barely — because switching costs are high and educators are patient. Meanwhile, the tools students use everywhere else in their lives kept getting better.
          </p>
          <p>
            We started in 2018 with a bet that the modern SaaS playbook — clean design, real-time infrastructure, honest pricing — could work in education. Six years and 500+ institutions later, that bet has paid off in ways we did not expect.
          </p>
          <p>
            Today MassEduTech serves K-12 schools in 40 countries, top-ranked universities running enterprise deployments, and Fortune 1000 corporates upskilling entire workforces. One platform, one codebase, one team.
          </p>
        </motion.div>
      </motion.div>
    </section>
  );
}
