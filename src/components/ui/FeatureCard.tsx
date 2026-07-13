import { motion } from 'framer-motion';
import type { LucideIcon } from 'lucide-react';
import { fadeUp } from '@/utils/motion';
import styles from './FeatureCard.module.scss';

interface Props {
  icon: LucideIcon;
  title: string;
  description: string;
}

export function FeatureCard({ icon: Icon, title, description }: Props) {
  return (
    <motion.article className={styles.card} variants={fadeUp}>
      <div className={styles.icon}><Icon size={22} strokeWidth={1.8} /></div>
      <h3 className={styles.title}>{title}</h3>
      <p className={styles.desc}>{description}</p>
    </motion.article>
  );
}
