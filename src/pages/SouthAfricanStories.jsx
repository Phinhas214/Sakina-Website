import { StoryCard } from "../components";
import styles from "../styles/StoryGrid.module.css";


export default function SouthAfricanStories() {
    return (
        <>
            <div className={styles.grid}>
                <StoryCard
                    origin="za"
                    region="South African Stories"
                    title="I Think You Should Leave"
                    byline="John Doe · Eastern Cape · 2021"
                    blurb="No, I don't know how to fucking drive. I don't know what any of this shit is, and I'm fucking scared."
                />  
                <StoryCard
                    origin="za"
                    region="South African Stories"
                    title="I Don't Think You Should Leave"
                    byline="Mary Jane · Western Cape · 1967"
                    blurb="Woah why am I here dawg?!."
                />  
                <StoryCard
                    origin="za"
                    region="South African Stories"
                    title="I Think You Should Leave"
                    byline="John Doe · Eastern Cape · 2021"
                    blurb="No, I don't know how to fucking drive. I don't know what any of this shit is, and I'm fucking scared."
                />  
                <StoryCard
                    origin="za"
                    region="South African Stories"
                    title="I Don't Think You Should Leave"
                    byline="Mary Jane · Western Cape · 1967"
                    blurb="Woah why am I here dawg?!."
                />  
            </div>
        </>
    );
}