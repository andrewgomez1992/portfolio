import React from "react";
import { WorkContainer, WorkWrapper } from "./styles/Work.styles";

import airtravel from "../assets/airtravel.png";
import devspace from "../assets/devspace.png";
import flix from "../assets/flix.png";
import myadmin from "../assets/myadmin.png";
import { HeaderContainer, Title } from "./styles/About.styles";
import ProjectShowcase from "./ProjectShowcase";

const Work = () => {
  const flixURL = "https://flix-react-js-tailwind.vercel.app/";
  const airTravelURL = "https://airtravel-indol.vercel.app/#top";
  const myAdminURL = "https://myadmin-nine.vercel.app/";
  const devSpaceURL = "https://dev-space-nine.vercel.app/";

  // const devspaceCode = "https://github.com/andrewgomez1992/devSpace";
  // const airtravelCode = "https://github.com/andrewgomez1992/airtravel";
  // const flixCode = "https://github.com/andrewgomez1992/flix-react-js-tailwind";
  // const myadminCode = "https://github.com/andrewgomez1992/myadmin";

  const projectList = [
    {
      title: "My Admin",
      description:
        "Dopefolio is a successful Open-Source project that I created which has been featured on some of the biggest tech sites like CSS-Tricks, Hostinger, etc & used by thousands of developers globally.",
      buttonText: "Demo",
      buttonLink: myAdminURL,
      screenContent: <img src={myadmin} alt="Project" />,
    },
    {
      title: "Flix",
      description:
        "This is another project that showcases advanced concepts in web development and design.",
      buttonText: "Demo",
      buttonLink: flixURL,
      screenContent: <img src={flix} alt="Project" />,
    },
    {
      title: "Dev Space",
      description:
        "This is another project that showcases advanced concepts in web development and design.",
      buttonText: "Demo",
      buttonLink: devSpaceURL,
      screenContent: <img src={devspace} alt="Project" />,
    },
    {
      title: "Air Travel",
      description:
        "This is another project that showcases advanced concepts in web development and design.",
      buttonText: "Demo",
      buttonLink: airTravelURL,
      screenContent: <img src={airtravel} alt="Project" />,
    },
  ];

  return (
    <WorkContainer id="projects">
      <WorkWrapper>
        <HeaderContainer>
          <Title>
            <p>PROJECTS</p>
          </Title>
          <div>
            Below you will find some of the projects I've worked on or am
            currently working on
          </div>
        </HeaderContainer>
        <div>
          {projectList.map((project, index) => (
            <ProjectShowcase
              key={index}
              projectTitle={project.title}
              projectDescription={project.description}
              buttonText={project.buttonText}
              buttonLink={project.buttonLink}
              screenContent={project.screenContent}
            />
          ))}
        </div>
      </WorkWrapper>
    </WorkContainer>
  );
};

export default Work;
