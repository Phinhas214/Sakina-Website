import { NavLink } from "react-router-dom";
import styles from "../styles/Navbar.module.css";
import React, {useState} from 'react';
import Hamburger from 'hamburger-react';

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
  const [isOpen, setIsOpen] = useState(false);

  const toggleMenu = () => {
    setIsOpen(!isOpen);
  };

  return (
    <nav className={styles.nav}>
      <NavLink to="/" className={styles.brand}>
        Logo
      </NavLink>
      <div className={styles.toggle}>
        <Hamburger toggled={isOpen} toggle={toggleMenu} size={18} />
      </div>
      {/* <Hamburger className={styles.toggle} onClick={toggleMenu}/> */}
      <ul className={`${styles.links} ${isOpen ? styles.linksOpen : ''}`} >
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
