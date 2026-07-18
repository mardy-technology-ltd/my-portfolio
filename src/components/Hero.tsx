import styles from './Hero.module.css';

export default function Hero() {
  return (
    <section id="hero" className={styles.heroSection}>
      <div className={`container ${styles.heroContainer}`}>
        <div className={`${styles.textContent} animate-fade-in`}>
          <p className={styles.greeting}>Hi, I'm a</p>
          <h1 className={styles.title}>
            Flutter <span className="text-gradient">Developer</span> & Software Engineer.
          </h1>
          <p className={styles.subtitle}>
            I craft stunning, high-performance mobile applications and seamless cross-platform experiences using Flutter. Let's build something extraordinary.
          </p>
          <div className={styles.ctaGroup}>
            <a href="#projects" className={`glow-box ${styles.primaryBtn}`}>View My Work</a>
            <a href="#contact" className={styles.secondaryBtn}>Get in touch</a>
          </div>
        </div>
        <div className={styles.visualContent}>
          <div className={styles.imageWrapper}>
            <img src="/profile.jpg" alt="My Profile" className={styles.heroImage} />
            <div className={styles.floatingElement1}></div>
            <div className={styles.floatingElement2}></div>
          </div>
        </div>
      </div>
    </section>
  );
}
