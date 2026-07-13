import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';
import { SectionHeader } from '@/components/ui/SectionHeader';
import { BLOG_POSTS } from '@/data/home';
import { ROUTES } from '@/constants';
import { fadeUp, stagger, viewportOnce } from '@/utils/motion';
import styles from './BlogPreview.module.scss';

export function BlogPreview() {
  return (
    <section className="section">
      <div className="container">
        <SectionHeader
          eyebrow="Insights"
          title="Ideas, playbooks, and research."
        />
        <motion.div
          className={styles.grid}
          variants={stagger}
          initial="hidden"
          whileInView="show"
          viewport={viewportOnce}
        >
          {BLOG_POSTS.map((post) => (
            <motion.article key={post.slug} className={styles.card} variants={fadeUp}>
              <Link to={`${ROUTES.blog}/${post.slug}`} className={styles.link}>
                <div className={styles.image}>
                  <img src={post.image} alt="" loading="lazy" />
                </div>
                <div className={styles.body}>
                  <span className={styles.meta}>{post.category} · {post.readTime}</span>
                  <h3>{post.title}</h3>
                  <p>{post.excerpt}</p>
                  <span className={styles.readMore}>Read article <ArrowUpRight size={14} /></span>
                </div>
              </Link>
            </motion.article>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
