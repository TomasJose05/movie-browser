import styles from './SearchBar.module.css';

export default function SearchBar({ value, onChange }) {
  return (
    <div className={styles.wrap}>
      <span className={styles.icon} aria-hidden="true">
        🔍
      </span>
      <input
        className={styles.input}
        type="search"
        placeholder="Search for a movie…"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        aria-label="Search for a movie"
      />
    </div>
  );
}
