import { NavLink } from "react-router-dom";
import styles from "../styles/Navbar.module.css";

const LINKS = [
  { to: "/", label: "Home", end: true },
  { to: "/about", label: "About", end: true },
  { to: "/south-african-stories", label: "South African Stories" },
  { to: "/american-stories", label: "American Stories" },
  { to: "/timeline", label: "Historical Timeline" },
  { to: "/glossary", label: "Glossary" },
];

/**
 * Site navigation — serif wordmark on the left, section links on the right.
 */
export default function Navbar() {
  return (
    <nav className={styles.nav}>
      <NavLink to="/" className={styles.brand}>
        Logo
      </NavLink>
      <ul className={styles.links}>
        {LINKS.map(({ to, label, end }) => (
          <li key={to}>
            <NavLink
              to={to}
              end={end}
              className={({ isActive }) =>
                isActive ? `${styles.link} ${styles.linkActive}` : styles.link
              }
            >
              {label}
            </NavLink>
          </li>
        ))}
      </ul>
    </nav>
  );
}
