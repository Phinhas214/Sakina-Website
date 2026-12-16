import { useRef, useState } from "react";
import { geoAlbersUsa, geoMercator } from "d3-geo";
import styles from "../styles/TimelineMap.module.css";

/*
 * The outline maps in public/maps/ were drawn with these exact projections, so a
 * pin projected here lands on the same spot of the image. If you redraw a map,
 * update its projection to match.
 */
const MAPS = {
  us: {
    label: "United States",
    src: `${import.meta.env.BASE_URL}maps/us.svg`,
    alt: "Outline map of the United States with the places on the timeline",
    width: 975,
    height: 610,
    projection: geoAlbersUsa().scale(1300).translate([487.5, 305]),
  },
  za: {
    label: "South Africa",
    src: `${import.meta.env.BASE_URL}maps/za.svg`,
    alt: "Outline map of South Africa with the places on the timeline",
    width: 900,
    height: 794,
    projection: geoMercator().scale(3025.517).translate([-852.475, -1183.656]),
  },
};

const GLOW_MS = 1200; // two 1.2s pulses, see TimelineRow.module.css

/** Resolves once the window has stopped scrolling for a few frames. */
function waitForScrollEnd() {
  return new Promise((resolve) => {
    let last = window.scrollY;
    let still = 0;
    function check() {
      if (window.scrollY === last) still += 1;
      else {
        still = 0;
        last = window.scrollY;
      }
      if (still >= 6) resolve();
      else requestAnimationFrame(check);
    }
    requestAnimationFrame(check);
  });
}

/**
 * Map under the historical timeline. A toggle switches between the United
 * States and South Africa; each pin scrolls to its timeline event and makes it
 * glow. `rows` is the same list the timeline renders (src/data/timeline.js).
 */
export default function TimelineMap({ rows }) {
  const [country, setCountry] = useState("us");
  const glowTimer = useRef(null);
  const map = MAPS[country];

  const pins = rows
    .filter((row) => row[country]?.place)
    .map((row) => {
      const event = row[country];
      const [x, y] = map.projection([event.place.lon, event.place.lat]) ?? [];
      return { ...event, year: row.year, x, y };
    })
    .filter((pin) => pin.x !== undefined);

  async function goTo(e, id) {
    const target = document.getElementById(id);
    if (!target) return;
    e.preventDefault();

    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    target.scrollIntoView({ behavior: reduceMotion ? "auto" : "smooth", block: "center" });
    await waitForScrollEnd();

    // Restart the glow even if this event is still glowing from a last click.
    clearTimeout(glowTimer.current);
    document.querySelectorAll("[data-glow]").forEach((el) => el.removeAttribute("data-glow"));
    void target.offsetWidth;
    target.setAttribute("data-glow", "");
    glowTimer.current = setTimeout(() => target.removeAttribute("data-glow"), GLOW_MS);
  }

  return (
    <section className={styles.section} aria-labelledby="Places on the timeline">
      <div className={styles.head}>
        {/* <Label as="h2" id="timeline-map-heading">
          Places on the timeline
        </Label> */}
        <div className={styles.toggle} role="group" aria-label="Choose a map">
          {Object.entries(MAPS).map(([key, { label }]) => (
            <button
              key={key}
              type="button"
              className={`${styles.option} ${styles[key]}`}
              aria-pressed={country === key}
              onClick={() => setCountry(key)}
            >
              {label}
            </button>
          ))}
        </div>
      </div>

      <div className={`${styles.map} ${styles[country]}`}>
        <img src={map.src} alt={map.alt} className={styles.image} />
        {pins.map((pin) => (
          <a
            key={pin.id}
            href={`#${pin.id}`}
            className={styles.pin}
            style={{
              left: `${(pin.x / map.width) * 100}%`,
              top: `${(pin.y / map.height) * 100}%`,
            }}
            onClick={(e) => goTo(e, pin.id)}
          >
            <span className={styles.tip}>
              {pin.title} &middot; {pin.year}
              <span className={styles.place}>{pin.place.name}</span>
            </span>
          </a>
        ))}
      </div>
    </section>
  );
}
