import { useState } from "react";
import Label from "./Label.jsx";
import VideoModal from "./VideoModal.jsx";
import styles from "../styles/StoryCard.module.css";

export default function StoryCard({
  origin = "za",
  region,
  title,
  byline,
  blurb,
  image,
  imageAlt = "",
  videoId,
  href = "#",
  linkText = "Watch the interview",
}) {
  const [open, setOpen] = useState(false);

  return (
    <article className={`${styles.card} ${styles[origin] ?? styles.za}`}>
      <button
        type="button"
        className={styles.media}
        onClick={() => videoId && setOpen(true)}
      >
        {image ? (
          <img src={image} alt={imageAlt} className={styles.image} />
        ) : (
          <span className={styles.placeholder}>photograph</span>
        )}
      </button>

      <div className={styles.body}>
        {region && <Label accent={origin}>{region}</Label>}
        <h3 className={styles.title}>{title}</h3>
        {byline && <p className={styles.byline}>{byline}</p>}
        {blurb && <p className={styles.blurb}>{blurb}</p>}
        {videoId ? (
          <button type="button" className={styles.link} onClick={() => setOpen(true)}>
            {linkText} &#8594;
          </button>
        ) : (
          <a href={href} className={styles.link}>
            {linkText} &#8594;
          </a>
        )}
      </div>

      {videoId && (
        <VideoModal videoId={videoId} title={title} open={open} onClose={() => setOpen(false)} />
      )}
    </article>
  );
}
