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
                    image="/winnie_mandela.webp"
                    imageAlt="Portrait of Winnie Mandela"
                    videoId="aZydib--qw4"
                />  
                <StoryCard
                    origin="za"
                    region="South African Stories"
                    title="I Don't Think You Should Leave"
                    byline="Mary Jane · Western Cape · 1967"
                    blurb="Woah why am I here dawg?!."
                    image="/nelson_mandela.webp"
                    imageAlt="Portrait of Nelson Mandela"
                    videoId="gDHN0aGChR0"
                />  
                <StoryCard
                    origin="za"
                    region="South African Stories"
                    title="I Think You Should Leave"
                    byline="John Doe · Eastern Cape · 2021"
                    blurb="No, I don't know how to fucking drive. I don't know what any of this shit is, and I'm fucking scared."
                    image="/albertina_sisulu.webp"
                    imageAlt="Portrait of Albertina Sisulu"
                    videoId="ZOttTKfDDGc"
                />
            </div>
        </>
    );
}