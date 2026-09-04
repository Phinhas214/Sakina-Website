import Label from "./Label.jsx";
import styles from "../styles/StoryCard.module.css";

/**
 * One interview in a story grid: image, region kicker, title, byline, blurb, link.
 *
 * @param {"za"|"us"} origin  which archive the story belongs to (sets the accent)
 */
export default function StoryCard({
  origin = "za",
  region,
  title,
  byline,
  blurb,
  image,
  imageAlt = "",
  href = "#",
  linkText = "Watch the interview",
}) {
  return (
    <article className={styles.card}>
      <div className={styles.media}>
        {image ? (
          <img src={image} alt={imageAlt} className={styles.image} />
        ) : (
          <span className={styles.placeholder}>photograph</span>
        )}
      </div>

      <div className={styles.body}>
        {region && <Label accent={origin}>{region}</Label>}
        <h3 className={styles.title}>{title}</h3>
        {byline && <p className={styles.byline}>{byline}</p>}
        {blurb && <p className={styles.blurb}>{blurb}</p>}
        <a href={href} className={styles.link}>
          {linkText} &#8594;
        </a>
      </div>
    </article>
  );
}
