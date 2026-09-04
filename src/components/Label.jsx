import styles from "../styles/Label.module.css";

const ACCENT = {
  slate: "var(--color-slate)",
  us: "var(--color-us)",
  za: "var(--color-za)",
};

/**
 * Small tracked-caps kicker used above titles and section headings.
 */
export default function Label({ children, accent = "slate", as: Tag = "span", ...rest }) {
  return (
    <Tag className={styles.label} style={{ color: ACCENT[accent] ?? ACCENT.slate }} {...rest}>
      {children}
    </Tag>
  );
}
