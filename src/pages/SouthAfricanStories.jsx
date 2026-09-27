import { StoryCard } from "../components";
import styles from "../styles/StoryGrid.module.css";


export default function SouthAfricanStories() {
    return (
        <>
            <div className={styles.grid}>
                <StoryCard
                    origin="za"
                    region="South African Stories"
                    title="The Trials of Winnie Mandela"
                    byline="Winnie Mandela · Eastern Cape · 2026"
                    blurb="South African icon Winnie Mandela's legacy is examined by her granddaughters in this incisive documentary series."
                    image="/winnie_mandela.webp"
                    imageAlt="Portrait of Winnie Mandela"
                    videoId="aZydib--qw4"
                />  
                <StoryCard
                    origin="za"
                    region="South African Stories"
                    title="Nelson Mandela on Muammar Gaddafi"
                    byline="Nelson Mandela · Western Cape · 1990 "
                    blurb="Their enemies should be our enemies?"
                    image="/nelson_mandela.webp"
                    imageAlt="Portrait of Nelson Mandela"
                    videoId="gDHN0aGChR0"
                />  
                <StoryCard
                    origin="za"
                    region="South African Stories"
                    title="Albertina Sisulu Memorial Tribute"
                    byline="Albertina Sisulu · Eastern Cape · 2011"
                    blurb="The multi-dimentional life of Albertina Sisulu."
                    image="/albertina_sisulu.webp"
                    imageAlt="Portrait of Albertina Sisulu"
                    videoId="ZOttTKfDDGc"
                />
            </div>
        </>
    );
}