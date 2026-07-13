import { motion } from 'framer-motion';
import { fadeUp, stagger } from '@/utils/motion';
import styles from './PageHero.module.scss';

interface Props {
  eyebrow?: string;
  title: string;
  subtitle?: string;
}

export function PageHero({ eyebrow, title, subtitle }: Props) {
  return (
    <section className={styles.hero}>
      <div className={styles.mesh} aria-hidden />
      <motion.div
        className={`container ${styles.inner}`}
        variants={stagger}
        initial="hidden"
        animate="show"
      >
        {eyebrow && <motion.span className={styles.eyebrow} variants={fadeUp}>{eyebrow}</motion.span>}
        <motion.h1 variants={fadeUp}>{title}</motion.h1>
        {subtitle && <motion.p variants={fadeUp}>{subtitle}</motion.p>}
      </motion.div>
    </section>
  );
}
