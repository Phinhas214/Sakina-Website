import { Glossary, SearchTermsTable } from "../components";
import { GLOSSARY } from "../data/glossary.js";
import { SEARCH_TERMS } from "../data/searchTerms.js";
import styles from "../styles/Resources.module.css";

export default function Resources() {
    return (
        <div className={styles.resources}>
            <section className={styles.section}>
                <h1>Glossary</h1>
                <Glossary terms={GLOSSARY} />
            </section>

            <section className={styles.section}>
                <h2>Key Search Terms</h2>
                <SearchTermsTable speakers={SEARCH_TERMS} />
            </section>
        </div>
    )
}
