import styles from './Spinner.module.css';

/** Simple centered loading spinner. */
export default function Spinner() {
  return (
    <div className={styles.wrap} role="status" aria-label="Loading">
      <div className={styles.spinner} />
    </div>
  );
}
