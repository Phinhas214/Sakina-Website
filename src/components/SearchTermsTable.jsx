import styles from "../styles/SearchTermsTable.module.css";

const COUNTRY = {
  us: "United States",
  za: "South Africa",
};

/**
 * Table of speakers and the key search terms for their interviews.
 */
export default function SearchTermsTable({ speakers }) {
  return (
    <div className={styles.wrap}>
      <table className={styles.table}>
        <thead>
          <tr>
            <th scope="col">Speaker</th>
            <th scope="col">Country</th>
            <th scope="col">Key search terms</th>
          </tr>
        </thead>
        <tbody>
          {speakers.map(({ speaker, origin, terms }) => (
            <tr key={speaker}>
              <th scope="row" className={styles.speaker}>{speaker}</th>
              <td className={styles.country}>{COUNTRY[origin]}</td>
              <td>{terms.join(", ")}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
