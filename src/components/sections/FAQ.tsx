import { motion } from 'framer-motion';
import { Plus } from 'lucide-react';
import { SectionHeader } from '@/components/ui/SectionHeader';
import { FAQS } from '@/data/home';
import { fadeUp, stagger, viewportOnce } from '@/utils/motion';
import styles from './FAQ.module.scss';

export function FAQ() {
  return (
    <section className={`section ${styles.wrap}`} id="faq">
      <div className="container">
        <SectionHeader eyebrow="FAQ" title="Straightforward answers." />
        <motion.div
          className={styles.list}
          variants={stagger}
          initial="hidden"
          whileInView="show"
          viewport={viewportOnce}
        >
          {FAQS.map((f) => (
            <motion.details key={f.question} className={styles.item} variants={fadeUp}>
              <summary>
                {f.question}
                <Plus size={20} />
              </summary>
              <p>{f.answer}</p>
            </motion.details>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
