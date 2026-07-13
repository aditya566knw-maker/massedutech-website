import { motion } from 'framer-motion';
import { SEO } from '@/components/ui/SEO';
import { Button } from '@/components/ui/Button';
import { ROUTES } from '@/constants';
import { fadeUp, stagger } from '@/utils/motion';
import styles from './NotFound.module.scss';

export default function NotFound() {
  return (
    <>
      <SEO title="Page not found" description="The page you are looking for does not exist." path="/404" />
      <section className={styles.wrap}>
        <motion.div
          className={`container ${styles.inner}`}
          variants={stagger}
          initial="hidden"
          animate="show"
        >
          <motion.span className={styles.code} variants={fadeUp}>404</motion.span>
          <motion.h1 variants={fadeUp}>This page took a study break.</motion.h1>
          <motion.p variants={fadeUp}>
            The page you were looking for does not exist or has moved. Let us get you back on track.
          </motion.p>
          <motion.div className={styles.actions} variants={fadeUp}>
            <Button to={ROUTES.home} variant="primary" size="lg" icon>Back to home</Button>
            <Button to={ROUTES.contact} variant="outline" size="lg">Contact support</Button>
          </motion.div>
        </motion.div>
      </section>
    </>
  );
}
