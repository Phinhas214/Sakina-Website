import banner from "../styles/Banner.module.css";
import headshot from "../styles/Headshot.module.css";


const bio = `Sakina Hughes, Ph.D., is an associate professor in the Department of Ethnic Studies at Santa Clara University. She specializes in the nineteenth and early twentieth centuries history, African American history, and Comparative African American and Native American histories. 

She completed her doctoral degree at Michigan State University in 2012 and was the Du Bois Mandela Rodney fellow at the University of Michigan in the Department of African American Studies. 

Hughes’ research considers mobility and racial uplift. She argues that circuses and other traveling performance venues in the post-bellum, pre-Harlem era enabled African and Native Americans to sustain robust communities and build national and international careers. These artists spread African American and Native American culture such as ragtime, blues, dance, art, and foodways. 

Hughes has written articles on topics such as African American missionaries, Black and Native American artists, conceptions of respectability among African American and Native American communities, and African American cookbooks and etiquette books. 

Her current book project, Under Other Tents: African Americans and Native Americans in the Golden Age of the Circus, will excavate for the first time the experiences that African Americans and Native Americans shared during the rise of American popular entertainment in the late nineteenth and twentieth centuries. Hughes’ research has been supported by a Newberry Library D’Arcy McNickle Center Fellowship and is featured in the PBS American Experience documentary, The Circus.`



export default function About() {
  return (
    <>
      <Banner />
      <Headshot />
    </>
  );
}

function Banner() {
  return (
    <div className={banner.bannerContainer}>
      <img
        src={`${import.meta.env.BASE_URL}website_banner_image.jpg`}
        alt="Full width banner"
        className={banner.bannerImage}
      />
    </div>
  );
}

function Headshot() {
  return (
    <section className={headshot.headshot}>
      <img
        src={`${import.meta.env.BASE_URL}sakina_hughes_pic.JPG`}
        alt="Dr. Sakina Hughes"
        className={headshot.photo}
      />
      <h1 className={headshot.name}>Dr. Sakina Hughes</h1>
      <p className={headshot.title}>
        Historian <br/>
        Associate Professor
      </p>
      <p className={headshot.affiliation}>
        Ethnic Studies &middot; Santa Clara University
      </p>
      <p className={headshot.bio}>
        {bio}
      </p>
    </section>
  );
}




