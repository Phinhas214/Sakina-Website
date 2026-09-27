import { StoryCard } from "../components";
import styles from "../styles/StoryGrid.module.css";


export default function AmericanStories() {
    return (
        <>
            <div className={styles.grid}>
                <StoryCard
                    origin="us"
                    region="American Stories"
                    title="Malcom X on Blessings"
                    byline="Malcom X · California · 1963"
                    blurb="Is it hateful to speak truth?"
                    image="/malcolm_x.jpg"
                    videoId="i2voz15am5g"
                />  
                <StoryCard
                    origin="us"
                    region="American Stories"
                    title="Nikki Giovanni dialogue with James Baldwin"
                    byline="Nikki Giovanni · London · 1971"
                    blurb="The toll of American life on black love."
                    image="/nikki_giovanni.jpg"
                    videoId="AFGkNEt30Fo"
                />  
                <StoryCard
                    origin="us"
                    region="American Stories"
                    title="Why Capitalism Needs You to Lose"
                    byline="Clara Mattei · Tulsa · 2025"
                    blurb="Clara Mattei uncover the built-in exploitation at the heart of capitalism with Richard Wolff"
                    image="clara_mattei.jpg"
                    videoId="RXKjSk-wXiw"
                />  
                <StoryCard
                    origin="us"
                    region="American Stories"
                    title="The Color of Law"
                    byline="Richard Rothstein · Washington, D.C. · 2017"
                    blurb="A dialogue on how to unconstitutionally segregate America with Ta-Nehisi Coates?"
                    image="/richard_rothstein.jpg"
                    videoId="9Pb6y9rNKmo"
                />  
            </div>
        </>
    );
}