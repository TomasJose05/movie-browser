import styles from './Message.module.css';

/**
 * Full-width message block for error / empty states.
 * @param {'error'|'empty'} variant
 */
export default function Message({ variant = 'empty', title, children }) {
  const icon = variant === 'error' ? '⚠️' : '🎞️';
  return (
    <div className={`${styles.box} ${styles[variant]}`} role={variant === 'error' ? 'alert' : undefined}>
      <span className={styles.icon}>{icon}</span>
      {title && <h2 className={styles.title}>{title}</h2>}
      {children && <p className={styles.text}>{children}</p>}
    </div>
  );
}
