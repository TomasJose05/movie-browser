import { Link } from 'react-router-dom';
import styles from './Navbar.module.css';

export default function Navbar() {
  return (
    <header className={styles.navbar}>
      <div className={`container ${styles.inner}`}>
        <Link to="/" className={styles.brand}>
          <span className={styles.logo}>🎬</span>
          <span>
            Reel<span className={styles.accent}>Box</span>
          </span>
        </Link>
        <span className={styles.tagline}>Powered by TMDB</span>
      </div>
    </header>
  );
}
