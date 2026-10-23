import { StoryCard } from "../components";
import styles from "../styles/StoryGrid.module.css";
import {US_INTERVIEW} from "../data/interview.js";

export default function AmericanStories() {
    return (
        <>
            <div className={styles.grid}>
                {US_INTERVIEW.map((interview) => 
                    <StoryCard 
                        key={interview.videoId}
                        origin={interview.origin}
                        region={interview.region}
                        title={interview.title}
                        byline={interview.byline}
                        blurb={interview.blurb}
                        image={interview.image}
                        imageAlt={interview.imageAlt}
                        videoId={interview.videoId}
                    />
                )}
            </div>
        </>
    );
}