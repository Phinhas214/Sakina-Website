import { Link } from "react-router-dom";
import { TIMELINE } from "../data/timeline.js";
import styles from "../styles/Home.module.css";

/* Timeline events shown in the home page preview, by id from src/data/timeline.js. */
const PREVIEW_IDS = [
    "montgomery-bus-boycott",
    "congress-of-the-people",
    "sharpeville-massacre",
    "march-on-washington",
];

const PREVIEW = TIMELINE.flatMap((row) =>
    ["us", "za"]
        .filter((side) => row[side])
        .map((side) => ({ ...row[side], year: row.year, side }))
).filter((event) => PREVIEW_IDS.includes(event.id));

function Diamond() {
    return (
        <svg width="18" height="18" viewBox="0 0 18 18" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden="true">
            <path d="M9 1 L17 9 L9 17 L1 9 Z" />
            <path d="M9 5.5 L12.5 9 L9 12.5 L5.5 9 Z" />
        </svg>
    );
}

export default function Home() {
    return (
        <div className={styles.home}>
            {/* Hero */}
            <section className={styles.hero}>
                <div className={styles.heroText}>
                    <h1 className={styles.title}>
                        “Dream with Our Eyes Wide Open”: Uplift Narratives, Black Excellence and the Cost of Being “Born Free”
                    </h1>
                    <p className={styles.lede}>
                        An oral-history archive of black women in the United States &amp; South Africa.
                    </p>
                    <div className={styles.actions}>
                        <Link to="/about" className={styles.button}>
                            <Diamond />
                            <span>About</span>
                            <Diamond />
                        </Link>
                    </div>
                </div>

                <figure className={styles.photo}>
                    <div className={styles.photoFrame}>
                        <div className={styles.photoImage}>[Archival photograph]</div>
                    </div>
                </figure>
            </section>

            {/* Ornamental divider */}
            <div className={styles.divider} aria-hidden="true">
                <svg width="320" height="70" viewBox="0 0 320 70" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
                    <path d="M0 64 C40 64 80 58 110 42" />
                    <path d="M320 64 C280 64 240 58 210 42" />
                    <path d="M110 42 C126 32 140 38 138 50 C136 60 122 60 121 51 C120 45 127 43 130 47" />
                    <path d="M210 42 C194 32 180 38 182 50 C184 60 198 60 199 51 C200 45 193 43 190 47" />
                    <path d="M160 64 C148 50 138 36 148 26 C154 20 160 26 160 32 C160 26 166 20 172 26 C182 36 172 50 160 64 Z" fill="currentColor" />
                    <path d="M160 22 C156 14 158 6 164 4" />
                    <path d="M150 64 C140 60 132 62 126 66" />
                    <path d="M170 64 C180 60 188 62 194 66" />
                </svg>
                <span className={styles.ruleThick} />
                <span className={styles.ruleThin} />
            </div>

            {/* Stories */}
            <section className={styles.stories}>
                <div className={styles.sectionHead}>
                    <h2 className={styles.heading}>Places of Interest</h2>
                    <p className={styles.sectionLede}>
                        Black women share their stories in their own words, across the United States and South Africa.
                    </p>
                </div>

                <div className={styles.cards}>
                    <Link to="/south-african-stories" className={`${styles.card} ${styles.za}`}>
                        <div className={styles.cardImage}>[Photograph]</div>
                        <span className={styles.cardTitle}>South African Stories</span>
                        <span className={styles.cardText}>[N] interviews from [provinces].</span>
                        <span className={styles.cardLink}>Watch the interviews →</span>
                    </Link>
                    <Link to="/american-stories" className={`${styles.card} ${styles.us}`}>
                        <div className={styles.cardImage}>[Photograph]</div>
                        <span className={styles.cardTitle}>American Stories</span>
                        <span className={styles.cardText}>[N] interviews from [states].</span>
                        <span className={styles.cardLink}>Watch the interviews →</span>
                    </Link>
                </div>
            </section>

            {/* Timeline preview */}
            <section className={styles.timeline}>
                <div className={styles.timelineHead}>
                    <div className={styles.timelineTitle}>
                        <p className={styles.kicker}>Historical timeline</p>
                        <h2 className={`${styles.heading} ${styles.headingLight}`}>Two Struggles, Side by Side</h2>
                    </div>
                    <Link to="/timeline" className={styles.buttonOutline}>
                        <Diamond />
                        <span>See the full timeline</span>
                        <Diamond />
                    </Link>
                </div>

                <div className={styles.events}>
                    {PREVIEW.map((event) => (
                        <div key={event.id} className={styles.event}>
                            <span className={styles.year}>{event.year}</span>
                            <span className={`${styles.country} ${styles[event.side]}`}>
                                {event.side === "us" ? "United States" : "South Africa"}
                            </span>
                            <span className={styles.eventTitle}>{event.title}</span>
                        </div>
                    ))}
                </div>
            </section>

            {/* Acknowledgement */}
            <section className={styles.thanks}>
                <svg width="120" height="24" viewBox="0 0 120 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" aria-hidden="true" className={styles.flourish}>
                    <path d="M2 18 H40 M80 18 H118 M40 18 C46 6 54 4 60 14 C66 4 74 6 80 18 M48 18 C51 11 57 11 60 20 C63 11 69 11 72 18" />
                </svg>
                <h2 className={styles.heading}>With Thanks</h2>
                <p className={styles.thanksText}>
                    [Thank-you and acknowledgement from Sakina — to the women who shared their stories, their families and communities, and the people and institutions who supported the project.]
                </p>
                <p className={styles.consent}>[Note on consent and how these stories may be used and cited.]</p>
            </section>

            <footer className={styles.footer}>© 2026 Dr. Sakina Hughes</footer>
        </div>
    );
}
