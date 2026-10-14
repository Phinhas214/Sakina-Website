import homeText from "../styles/HomeText.module.css";

export default function Home() {
    return (
        <div>
            <h3 className={homeText.title}>“Dream with Our Eyes Wide Open”:
            </h3>
            <h2 className={homeText.subtitle}>
                Uplift Narratives, Black Excellence and
            </h2>
            <h2 className={homeText.subtitle}>
                 the Cost of Being “Born Free”
            </h2>
        </div>  
    );
}