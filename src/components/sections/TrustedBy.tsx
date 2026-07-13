import { TRUSTED_BY } from '@/data/home';
import styles from './TrustedBy.module.scss';

export function TrustedBy() {
  const duplicatedLogos = [...TRUSTED_BY, ...TRUSTED_BY, ...TRUSTED_BY, ...TRUSTED_BY];

  return (
    <section className={styles.wrap}>
      <p className={styles.label}>Trusted by leading institutions worldwide</p>
      <div className={styles.tickerContainer}>
        <div className={styles.tickerTrack}>
          {duplicatedLogos.map((name, index) => (
            <span key={index} className={styles.logoItem}>{name}</span>
          ))}
        </div>
      </div>
    </section>
  );
}
