import styles from "../styles/PageFrame.module.css";

/**
 * Ink frame around a rounded paper sheet. Wraps every page under the navbar.
 * The footer sits at the bottom of the sheet, also on short pages.
 */
export default function PageFrame({ children }) {
  return (
    <main className={styles.frame}>
      <div className={styles.sheet}>
        <div className={styles.content}>{children}</div>
        <footer className={styles.footer}>© 2026 Dr. Sakina Hughes</footer>
      </div>
    </main>
  );
}
