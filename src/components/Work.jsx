import React from "react";
import { WorkContainer, WorkWrapper } from "./styles/Work.styles";

import airtravel from "../assets/airtravel.png";
import threejs from "../assets/threejs.png";
import flix from "../assets/flix.png";
import airtravelmobile from "../assets/airtravelmobile.png";
import flixmobile from "../assets/flixmobile.png";
import planeatrepeat from "../assets/planeatrepeat.png";
import mobilethreejs from "../assets/mobilethreejs.png";
import { HeaderContainer, Title } from "./styles/About.styles";
import ProjectShowcase from "./ProjectShowcase";

const Work = () => {
  const projectList = [
    {
      title: "Plan. Eat. Repeat.",
      description:
        "Plan Eat Repeat is a full-stack meal planning app built with React, Node.js, and Auth0, leveraging AWS S3 for image storage, a relational database for real-time meal planning and recipe management, and Redux for state management, offering features like a cookbook, chef assignments, calendar integration, and dietary preference customization.",
      buttonText: "Coming Soon",
      buttonLink: "https://myadmin-nine.vercel.app/",
      screenContent: <img src={planeatrepeat} alt="Project" />,
      mobileImage: airtravelmobile,
    },
    {
      title: "Flix",
      description:
        "A streaming app similar to Netflix, where users can browse, stream, and discover movies and shows. It features user profiles, personalized recommendations, and seamless playback for an engaging viewing experience.",
      buttonText: "Demo",
      buttonLink: "https://flix-react-js-tailwind.vercel.app/",
      screenContent: <img src={flix} alt="Project" />,
      mobileImage: flixmobile,
    },
    {
      title: "T-Shirt Customizer",
      description:
        "An app that uses three.js to display a customizable t-shirt by uploading logos.",
      buttonText: "Demo",
      buttonLink: "https://threejs-tshirt-ai-2tx6.vercel.app",
      screenContent: <img src={threejs} alt="Project" />,
      mobileImage: mobilethreejs,
    },
    {
      title: "Air Travel",
      description:
        "Air Travel, an Airbnb-style app with a sleek design, allowing users to book flights, explore destinations, and manage trips effortlessly with an intuitive interface.",
      buttonText: "Demo",
      buttonLink: "https://airtravel-indol.vercel.app/#top",
      screenContent: <img src={airtravel} alt="Project" />,
      mobileImage: airtravelmobile,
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
              mobileImage={project.mobileImage}
            />
          ))}
        </div>
      </WorkWrapper>
    </WorkContainer>
  );
};

export default Work;
