import styles from './Navbar.module.css';
import ThemeToggle from './ThemeToggle';

export default function Navbar() {
  return (
    <nav className={`${styles.navbar} glass`}>
      <div className={`container ${styles.navContainer}`}>
        <a href="#" className={styles.logo}>
          <span className="text-gradient">Portfolio.</span>
        </a>
        <div style={{ display: 'flex', alignItems: 'center' }}>
          <div className={styles.navLinks}>
            <a href="#about" className={styles.link}>About</a>
            <a href="#projects" className={styles.link}>Projects</a>
            <a href="#skills" className={styles.link}>Skills</a>
            <a href="#contact" className={styles.link}>Contact</a>
          </div>
          <ThemeToggle />
        </div>
      </div>
    </nav>
  );
}
