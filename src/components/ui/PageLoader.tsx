import styles from './PageLoader.module.scss';

export function PageLoader() {
  return (
    <div className={styles.wrap} role="status" aria-label="Loading">
      <div className={styles.spinner} />
    </div>
  );
}
