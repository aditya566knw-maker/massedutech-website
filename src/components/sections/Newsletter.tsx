import { useState, type FormEvent } from 'react';
import { motion } from 'framer-motion';
import { Send, Check } from 'lucide-react';
import { fadeUp, viewportOnce } from '@/utils/motion';
import styles from './Newsletter.module.scss';

export function Newsletter() {
  const [email, setEmail] = useState('');
  const [sent, setSent] = useState(false);
  const [error, setError] = useState('');

  const onSubmit = (e: FormEvent) => {
    e.preventDefault();
    setError('');
    if (!/^\S+@\S+\.\S+$/.test(email)) {
      setError('Please enter a valid email address.');
      return;
    }
    setSent(true);
    setEmail('');
    setTimeout(() => setSent(false), 4000);
  };

  return (
    <section className={`section ${styles.wrap}`}>
      <motion.div
        className={`container ${styles.inner}`}
        variants={fadeUp}
        initial="hidden"
        whileInView="show"
        viewport={viewportOnce}
      >
        <h2>Get the MassEduTech monthly.</h2>
        <p>One email a month. Product updates, research, and playbooks for education leaders.</p>
        <form onSubmit={onSubmit} className={styles.form} noValidate>
          <input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="your@work-email.com"
            aria-label="Email address"
            required
          />
          <button type="submit" aria-label="Subscribe">
            {sent ? <><Check size={16} /> Subscribed</> : <><Send size={16} /> Subscribe</>}
          </button>
        </form>
        {error && <span className={styles.error}>{error}</span>}
      </motion.div>
    </section>
  );
}
