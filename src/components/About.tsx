import styles from './About.module.css';

export default function About() {
  return (
    <section id="about" className={styles.aboutSection}>
      <div className={`container ${styles.aboutContainer}`}>
        <h2 className={styles.sectionTitle}>
          About <span className="text-gradient">Me</span>
        </h2>
        
        <div className={styles.bentoGrid}>
          <div className={`${styles.bentoBox} ${styles.largeBox} glass glow-box`}>
            <h3>The Journey</h3>
            <p>
              I am a passionate software engineer with a strong focus on building scalable mobile and cross-platform applications. My journey started with a fascination for interactive design and evolved into specialized development using Flutter and Dart. I believe in writing clean, maintainable code and designing user interfaces that feel intuitive and responsive across all devices.
            </p>
          </div>
          
          <div className={`${styles.bentoBox} glass glow-box`}>
            <h3>Experience</h3>
            <ul className={styles.timeline}>
              <li>
                <span className={styles.year}>2023 - Present</span>
                <h4>Senior Developer</h4>
                <p>Leading frontend architecture and team mentorship.</p>
              </li>
              <li>
                <span className={styles.year}>2021 - 2023</span>
                <h4>Full Stack Dev</h4>
                <p>Developed full-stack web apps using Next.js & Node.</p>
              </li>
            </ul>
          </div>
          
          <div className={`${styles.bentoBox} glass glow-box`}>
            <h3>Core Stack</h3>
            <div className={styles.skillsWrapper}>
              <span className={styles.skillTag}>Flutter</span>
              <span className={styles.skillTag}>Dart</span>
              <span className={styles.skillTag}>Firebase</span>
              <span className={styles.skillTag}>React</span>
              <span className={styles.skillTag}>Next.js</span>
              <span className={styles.skillTag}>Node.js</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
