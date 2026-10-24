import styles from "../styles/PageFrame.module.css";

/**
 * Ink frame around a rounded paper sheet. Wraps every page under the navbar.
 */
export default function PageFrame({ children }) {
  return (
    <main className={styles.frame}>
      <div className={styles.sheet}>{children}</div>
    </main>
  );
}
