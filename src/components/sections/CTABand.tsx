import { motion } from 'framer-motion';
import { Button } from '@/components/ui/Button';
import { ROUTES } from '@/constants';
import { fadeUp, viewportOnce } from '@/utils/motion';
import styles from './CTABand.module.scss';

interface Props {
  title?: string;
  subtitle?: string;
  primaryLabel?: string;
  primaryTo?: string;
  secondaryLabel?: string;
  secondaryTo?: string;
}

export function CTABand({
  title = 'Ready to see MassEduTech in action?',
  subtitle = 'A 30-minute demo tailored to your institution. No pitch. No pressure.',
  primaryLabel = 'Book a Demo',
  primaryTo = ROUTES.contact,
  secondaryLabel = 'Explore Solutions',
  secondaryTo = ROUTES.solutions,
}: Props) {
  return (
    <section className={styles.wrap}>
      <motion.div
        className={`container ${styles.inner}`}
        variants={fadeUp}
        initial="hidden"
        whileInView="show"
        viewport={viewportOnce}
      >
        <h2>{title}</h2>
        <p>{subtitle}</p>
        <div className={styles.actions}>
          <Button to={primaryTo} variant="secondary" size="lg" icon>{primaryLabel}</Button>
          <Button to={secondaryTo} variant="outline" size="lg">{secondaryLabel}</Button>
        </div>
      </motion.div>
    </section>
  );
}
