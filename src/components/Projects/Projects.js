import React from "react";
import { Container, Row, Col } from "react-bootstrap";
import ProjectCard from "./ProjectCards";
import Particle from "../Particle";
import rsdorm from "../../Assets/Projects/rsdorm.png";
import rise from "../../Assets/Projects/rise.png";
import our from "../../Assets/Projects/our.png";
import tolentino from "../../Assets/Projects/tolentino.png";
import rotc from "../../Assets/Projects/rotc.png";
import population from "../../Assets/Projects/population.png";
import kiko from "../../Assets/Projects/kiko.png";
import abd from "../../Assets/Projects/abd.png";
import bisdak from "../../Assets/Projects/bisdak.png";
import giga from "../../Assets/Projects/giga.png";
import rotcph from "../../Assets/Projects/rotcph.png";

function Projects() {
  return (
    <Container fluid className="project-section">
      <Particle />
      <Container>
        <h1 className="project-heading">
          My Recent <strong className="purple">Works </strong>
        </h1>
        <p style={{ color: "white" }}>
          Here are a few projects I've worked on recently.
        </p>
        <Row style={{ justifyContent: "center", paddingBottom: "10px" }}>
          <Col md={4} className="project-card">
            <ProjectCard
              imgPath={rise}
              isDoc={false}
              isWeb={false}
              title="RISE 2.0 - Connect Psych Services"
              description="As a Junior Full Stack Developer at Connect Psych Services, I contributed to the development of RISE, a new appointment scheduling system designed to allow users to seamlessly book and manage online consultations with licensed mental health professionals. RISE is currently in the staging phase, undergoing final testing and optimization before full production launch."
              demoLink="https://drive.google.com/file/d/1aXmuCzaITkFnzKTkScIR-HDiQmGqKVCb/view?usp=sharing"
            />
          </Col>

          <Col md={4} className="project-card">
            <ProjectCard
              imgPath={our}
              isDoc={true}
              isWeb={false}
              title="Mobile App: Form Generator for University of the Philippines Baguio - Office of the University Registrar"
              description="The OUR System: Form Generator Mobile Application - is a mobile application used to generate the usual forms commonly requested by the University of the Philippines Baguio students to the Office of the Registrar (OUR). This mobile application will only be open to the students, alumni and faculty members of the university. It aims to give both its users and clients an easier time in handling the requested forms."
              docLink="https://drive.google.com/file/d/1qbVJWvYBjY8MCrPYa_qtl-MuPJo39Slx/view?usp=sharing"
            />
          </Col>

          <Col md={4} className="project-card">
            <ProjectCard
              imgPath={tolentino}
              isWeb={true}
              title="Sen. Francis Tolentino’s Official Website"
              description="I developed and maintained the official website of Senator Francis Tolentino, serving as a digital hub for legislative updates, public service announcements, media content, and community engagement. Built on WordPress, the site was designed to reflect the senator’s values, amplify his advocacies, and provide constituents with easy access to resources and news."
              webLink="https://francistolentino.ph/"            
            />
          </Col>

          <Col md={4} className="project-card">
            <ProjectCard
              imgPath={rsdorm}
              isDoc={false}
              isWeb={false}
              title="RS Dormitory"
              description="RS Dormitory is a website that a student can use to find a list of rooms available to live in while attending their respective universities. This site targets college students who are looking for dormitory rooms to rent. It provides a comprehensive list of dormitories across the country and information about each one, such as location, rooms, and pricing. With the help of this website, students can easily find a room that fits their needs and budget. (P.S: The demo was explained in Filipino)"
              demoLink="https://drive.google.com/file/d/1xmG44KwRbimRtinUSd1RcYP4Vxn7_knc/view?usp=sharing"            
            />
          </Col>

          <Col md={4} className="project-card">
            <ProjectCard
              imgPath={rotc}
              isWeb={true}
              title="ROTC Philippines Daily"
              description="This project involved building a fully functional, mobile-responsive news platform for the Reserve Officers' Training Corps (ROTC) community using WordPress. The site, ROTC Philippines Daily, serves as a centralized hub for ROTC news, updates, events, and competitions nationwide."
              webLink="https://rotc-daily.com/"            
            />
          </Col>

          <Col md={4} className="project-card">
            <ProjectCard
              imgPath={kiko}
              isDoc={true}
              isWeb={false}
              title="Sen. Kiko Pangilinan 2025 ELections Heatmap"
              description="This project visualizes the top-performing provinces and regions where Senator Kiko Pangilinan garnered the highest voter percentage in the 2025 Philippine elections. As the data mapper and visualization lead, I used Python for initial data cleaning and aggregation, transforming raw electoral results into structured datasets. These were then imported into QGIS, where I joined them with official shapefiles to generate a choropleth-style heatmap."
              docLink="https://drive.google.com/file/d/1OSZhoLkqdxhBvXzHir8UJAH_Q6gnKuXl/view?usp=sharing"
            />
          </Col>

          <Col md={4} className="project-card">
            <ProjectCard
              imgPath={population}
              isDoc={true}
              isWeb={false}
              title="Philippine Population Heatmap"
              description="This project visualizes the estimated population distribution across all provinces of the Philippines for the year 2025, using data-driven cartography techniques. With Python for preprocessing and QGIS for spatial mapping, I created a nationwide choropleth map that shows population concentration across provinces—from less than 200,000 to over 3 million residents. This heatmap allows for fast, visual insights into regional demographics, helping identify urban centers, population-dense areas, and underserved rural regions."
              docLink="https://drive.google.com/file/d/1sXZnf4qMG_48eIgqPE2-vKJuXrPZP5qP/view?usp=sharing"
            />
          </Col>

          <Col md={4} className="project-card">
            <ProjectCard
              imgPath={abd}
              isDoc={true}
              isWeb={false}
              title="Analysis on the Acute Bloody Diarrheal Cases in Baguio City Using R and QGIS"
              description="This study aims to analyze the Acute Bloody Diarrheal cases in Baguio City’s barangays based on reported cases from the year 2015 to 2018. It provides descriptions and associations of the demographic profiles of individuals diagnosed with acute bloody diarrhea (ABD), particularly with age and morbidity. It demonstrates an exploratory analysis of the significant locations of ABD cases by mapping disease rates."
              docLink="https://drive.google.com/file/d/1rwLhJUTGENT37aRaVO2gX2eLwqWRiEJ2/view?usp=sharing"
            />
          </Col>

          <Col md={4} className="project-card">
            <ProjectCard
              imgPath={bisdak}
              isWeb={true}
              title="Abante Bisdak Partylist"
              description="As the Social Media Manager and Graphic Designer for Abante Bisdak Partylist, I developed platform-specific content calendars, designed engaging visual assets, and produced localized content to resonate with grassroots communities. On Facebook, I managed daily publishing, graphic creation, and community engagement, while on TikTok, I posted narrative-driven videos using trending formats to boost organic reach."
              webLink="https://www.facebook.com/abantebisdakpartylist"            
            />
          </Col>

          <Col md={4} className="project-card">
            <ProjectCard
              imgPath={giga}
              isWeb={true}
              title="Giga Cinema"
              description="I founded and managed Giga Cinema, a monetized YouTube passion project that achieved over 100 million views in its first year. I edited and published more than 400 videos, resulting in a 200% increase in average watch time and growing the channel by 100,000+ subscribers. Beyond content creation, I spearheaded brand partnerships with TikTok and Fandomion, generating additional revenue streams and expanding the channel’s digital reach."
              webLink="https://www.youtube.com/@GigaCinemaOfficial"            
            />
          </Col>

          <Col md={4} className="project-card">
            <ProjectCard
              imgPath={rotcph}
              isWeb={true}
              title="ROTC Philippines"
              description="I served as the Social Media Manager, Graphic Designer, and Content Strategist for the official Facebook page of ROTC Philippines Daily, where I led the end-to-end content and community management for a national audience. I developed and executed a content strategy focused on increasing public awareness and engagement around ROTC events, cadet achievements, and national updates. My responsibilities included designing branded graphics, editing photos and videos, writing copy for posts, and managing the publishing calendar."
              webLink="https://www.facebook.com/rotcdaily"            
            />
          </Col>
        </Row>
      </Container>
    </Container>
  );
}

export default Projects;
