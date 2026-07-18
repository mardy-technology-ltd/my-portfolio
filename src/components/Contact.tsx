"use client";

import styles from './Contact.module.css';

export default function Contact() {
  return (
    <section id="contact" className={styles.contactSection}>
      <div className={`container ${styles.contactContainer}`}>
        <div className={styles.contactHeader}>
          <h2 className={styles.sectionTitle}>
            Let's <span className="text-gradient">Connect</span>
          </h2>
          <p className={styles.subtitle}>
            Have a project in mind or just want to say hi? Feel free to reach out.
          </p>
        </div>
        
        <div className={`${styles.formWrapper} glass glow-box`}>
          <form className={styles.form} onSubmit={(e) => e.preventDefault()}>
            <div className={styles.inputGroup}>
              <label htmlFor="name">Name</label>
              <input type="text" id="name" placeholder="John Doe" className={styles.input} />
            </div>
            <div className={styles.inputGroup}>
              <label htmlFor="email">Email</label>
              <input type="email" id="email" placeholder="john@example.com" className={styles.input} />
            </div>
            <div className={styles.inputGroup}>
              <label htmlFor="message">Message</label>
              <textarea id="message" rows={5} placeholder="Tell me about your project..." className={styles.input}></textarea>
            </div>
            <button type="submit" className={styles.submitBtn}>
              Send Message
            </button>
          </form>
        </div>
      </div>
    </section>
  );
}
