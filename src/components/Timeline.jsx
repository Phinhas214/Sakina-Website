import styles from "../styles/Timeline.module.css";

/**
 * Vertical timeline: a centre rail running top-to-bottom, with TimelineRow
 * children placing United States events to the left and South African events
 * to the right of each year.
 */
export default function Timeline({ children }) {
  return (
    <div className={styles.timeline}>
      <span className={styles.spine} aria-hidden="true" />
      <div className={styles.rows}>{children}</div>
    </div>
  );
}
