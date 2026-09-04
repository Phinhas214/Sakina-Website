import styles from "../styles/Button.module.css";

/**
 * Primary (solid ink) or secondary (outline) action.
 * Renders an <a> when `href` is set, otherwise a <button>.
 */
export default function Button({
  variant = "primary",
  href,
  children,
  className = "",
  ...rest
}) {
  const cls = `${styles.btn} ${styles[variant] ?? styles.primary} ${className}`.trim();

  if (href) {
    return (
      <a href={href} className={cls} {...rest}>
        {children}
      </a>
    );
  }
  return (
    <button type="button" className={cls} {...rest}>
      {children}
    </button>
  );
}
