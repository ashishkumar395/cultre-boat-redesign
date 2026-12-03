import styles from './ContactCta.module.css';

// Shared call to action at the bottom of each page.
export default function ContactCta() {
  return (
    <div className={styles.cta}>
      <p className={styles.text}>Have a brand story to tell?</p>
      <a className={styles.button} href="https://cultreboat.com/contact">
        Contact Cultre Boat
      </a>
      <a className={styles.button} href="https://www.instagram.com/cultreboat/" target="_blank" rel="noopener noreferrer">
        Instagram
      </a>
    </div>
  );
}
