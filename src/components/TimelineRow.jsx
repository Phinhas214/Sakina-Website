import Label from "./Label.jsx";
import styles from "../styles/TimelineRow.module.css";

function Side({ data, side }) {
  const cls = `${styles.side} ${styles[side]}`;
  if (!data) return <div className={cls} />;
  return (
    <div id={data.id} className={`${cls} ${styles.filled}`}>
      <Label accent={side}>{side === "us" ? "United States" : "South Africa"}</Label>
      {data.source ? (
        <a href={data.source.url} target="_blank" rel="noopener noreferrer" className={styles.eventLink}>
          <span className={styles.event}>{data.title}</span>
        </a>
      ) : (
        <span className={styles.event}>{data.title}</span>
      )}
      {data.meta && <span className={styles.meta}>{data.meta}</span>}
    </div>
  );
}

/**
 * One year on the vertical timeline. `us` / `za` are `{ id, title, meta, source }` or
 * null; `id` makes the event a target for the map pins, and `source` ({ name, url })
 * turns the title into a link to the article the event is drawn from.
 * United States sits left of the centre rail, South Africa right.
 */
export default function TimelineRow({ year, us = null, za = null }) {
  return (
    <div className={styles.row}>
      <Side data={us} side="us" />
      <div className={styles.node}>
        <span className={styles.dot} />
        <span className={styles.year}>{year}</span>
      </div>
      <Side data={za} side="za" />
    </div>
  );
}
