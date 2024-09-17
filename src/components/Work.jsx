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
        "An admin app that simplifies user and content management with an intuitive dashboard, real-time updates, and secure access controls, making admin tasks efficient and scalable",
      buttonText: "Demo",
      buttonLink: myAdminURL,
      screenContent: <img src={myadmin} alt="Project" />,
    },
    {
      title: "Flix",
      description:
        "A streaming app similar to Netflix, where users can browse, stream, and discover movies and shows. It features user profiles, personalized recommendations, and seamless playback for an engaging viewing experience.",
      buttonText: "Demo",
      buttonLink: flixURL,
      screenContent: <img src={flix} alt="Project" />,
    },
    {
      title: "Dev Space",
      description:
        "An app that revives the nostalgia of Myspace but tailored for developers. It’s a fun platform where coders can customize their profiles, share projects, and connect with fellow developers in a creative way.",
      buttonText: "Demo",
      buttonLink: devSpaceURL,
      screenContent: <img src={devspace} alt="Project" />,
    },
    {
      title: "Air Travel",
      description:
        "Air Travel, an Airbnb-style app with a sleek, beautiful design, allowing users to book flights, explore destinations, and manage their trips effortlessly, all while enjoying an intuitive and visually appealing interface.",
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
