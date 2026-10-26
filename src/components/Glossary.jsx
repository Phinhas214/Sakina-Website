import styles from "../styles/Glossary.module.css";
import Label from "./Label.jsx";

const COUNTRY = {
  us: "United States",
  za: "South Africa",
};

/**
 * A–Z list of glossary terms. US terms are marked in clay, SA terms in teal.
 */
export default function Glossary({ terms }) {
  const sorted = [...terms].sort((a, b) => a.term.localeCompare(b.term));

  return (
    <dl className={styles.list}>
      {sorted.map(({ term, definition, origin }) => (
        <div key={term} className={`${styles.entry} ${origin ? styles[origin] : ""}`}>
          <dt className={styles.term}>
            {term}
            {origin && <Label accent={origin}>{COUNTRY[origin]}</Label>}
          </dt>
          <dd className={styles.definition}>{definition}</dd>
        </div>
      ))}
    </dl>
  );
}
