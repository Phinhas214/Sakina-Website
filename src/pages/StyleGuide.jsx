import { Label, Button, StoryCard, Timeline, TimelineRow } from "../components";
import styles from "./StyleGuide.module.css";

const SWATCHES = [
  { name: "Ink", value: "#22201b", role: "text", token: "--color-ink" },
  { name: "Slate", value: "#6c6658", role: "captions", token: "--color-slate" },
  { name: "Line", value: "#ded8c9", role: "rules", token: "--color-line" },
  { name: "Paper", value: "#f5f2ea", role: "page", token: "--color-paper" },
  { name: "Card", value: "#fbf9f3", role: "surfaces", token: "--color-card" },
  { name: "Clay", value: "#9a5a38", role: "United States", token: "--color-us" },
  { name: "Teal", value: "#2e6a63", role: "South Africa", token: "--color-za" },
];

const TYPE = [
  { spec: "Newsreader 300 · 52 / 1.05", sample: "Their names, kept", style: { fontFamily: "var(--font-display)", fontWeight: 300, fontSize: "3.25rem", lineHeight: 1.04, letterSpacing: "-0.01em" } },
  { spec: "Newsreader 400 · 34 / 1.1", sample: "South African Stories", style: { fontFamily: "var(--font-display)", fontWeight: 400, fontSize: "2.125rem", lineHeight: 1.1 } },
  { spec: "Newsreader 500 · 22 / 1.15", sample: "The week the trucks came", style: { fontFamily: "var(--font-display)", fontWeight: 500, fontSize: "1.375rem", lineHeight: 1.15 } },
  { spec: "Spectral 400 · 18 / 1.62 — body", sample: "The archive keeps the speaker's own words first, with a short note to place the account in its time and country.", style: { fontFamily: "var(--font-text)", fontWeight: 400, fontSize: "1.125rem", lineHeight: 1.62, maxWidth: "60ch" } },
];

function Section({ kicker, children }) {
  return (
    <section className={styles.section}>
      <Label>{kicker}</Label>
      {children}
    </section>
  );
}

export default function StyleGuide() {
  return (
    <div className={styles.page}>
      <header className={styles.head}>
        <Label>Sakina — Design language</Label>
        <h1>Style tile</h1>
        <p className={styles.lede}>
          A quiet, editorial system for an archive of Black women&#8217;s stories across America and
          South Africa. Paper ground, one serif voice, two earth accents, wide margins.
        </p>
      </header>

      <Section kicker="Colour">
        <div className={styles.swatches}>
          {SWATCHES.map((s) => (
            <div key={s.name} className={styles.swatch}>
              <span className={styles.chip} style={{ background: s.value }} />
              <span className={styles.swatchName}>{s.name}</span>
              <span className={styles.swatchMeta}>
                {s.value} · {s.role}
              </span>
            </div>
          ))}
        </div>
        <p className={styles.note}>
          Accents carry meaning: clay marks United States material, teal marks South African
          material. They never appear together on the same element.
        </p>
      </Section>

      <Section kicker="Typography — Newsreader (display) + Spectral (text)">
        <div className={styles.typeList}>
          {TYPE.map((t) => (
            <div key={t.spec} className={styles.typeRow}>
              <span className={styles.typeSpec}>{t.spec}</span>
              <span style={t.style}>{t.sample}</span>
            </div>
          ))}
        </div>
      </Section>

      <Section kicker="Story card">
        <StoryCard
          origin="za"
          region="South African Stories"
          title="The week the trucks came"
          byline="[Name] · [Town], Eastern Cape · interviewed [year]"
          blurb="She was nineteen when the removals reached her street. She retraces the last days in [neighbourhood] — the furniture on the pavement, the neighbours who scattered, the church that held the baptism register for thirty years."
        />
      </Section>

      <Section kicker="Buttons & links">
        <div className={styles.buttons}>
          <Button variant="primary">Enter the archive &#8594;</Button>
          <Button variant="secondary">About the project</Button>
          <a href="#">Read a story &#8594;</a>
        </div>
      </Section>

      <Section kicker="Timeline — centre rail, United States left / South Africa right">
        <Timeline>
          <TimelineRow year="1950" za={{ title: "Group Areas Act", meta: "3 linked stories" }} />
          <TimelineRow
            year="1955"
            us={{ title: "Montgomery bus boycott", meta: "2 linked stories" }}
            za={{ title: "Congress of the People, Kliptown", meta: "1 linked story" }}
          />
          <TimelineRow
            year="1960"
            us={{ title: "Greensboro sit-ins" }}
            za={{ title: "Sharpeville massacre", meta: "1 linked story" }}
          />
          <TimelineRow year="1963" us={{ title: "March on Washington" }} />
        </Timeline>
      </Section>
    </div>
  );
}
