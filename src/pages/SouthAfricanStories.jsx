import { StoryCard } from "../components";
import styles from "../styles/StoryGrid.module.css";
import { ZA_INTERVIEW } from "../data/interview";


export default function SouthAfricanStories() {
    return (
        <>
            <div className={styles.grid}>
                {ZA_INTERVIEW.map((interview) => 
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