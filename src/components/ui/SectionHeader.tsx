import { motion } from 'framer-motion';
import { fadeUp, viewportOnce } from '@/utils/motion';
import styles from './SectionHeader.module.scss';

interface Props {
  eyebrow?: string;
  title: string;
  subtitle?: string;
  align?: 'center' | 'left';
}

export function SectionHeader({ eyebrow, title, subtitle, align = 'center' }: Props) {
  return (
    <motion.div
      className={`${styles.head} ${styles[align]}`}
      variants={fadeUp}
      initial="hidden"
      whileInView="show"
      viewport={viewportOnce}
    >
      {eyebrow && <span className={styles.eyebrow}>{eyebrow}</span>}
      <h2 className={styles.title}>{title}</h2>
      {subtitle && <p className={styles.subtitle}>{subtitle}</p>}
    </motion.div>
  );
}
