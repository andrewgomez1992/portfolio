import React from "react";
import { WorkContainer, WorkWrapper } from "./styles/Work.styles";

import novaai from "../assets/novaai.png";
import threejs from "../assets/threejs.png";
// import flix from "../assets/flix.png";
import vanish from "../assets/vanishcandles.png";
// import airtravelmobile from "../assets/airtravelmobile.png";
// import flixmobile from "../assets/flixmobile.png";
import planeatrepeat from "../assets/planeatrepeat.png";
// import mobilethreejs from "../assets/mobilethreejs.png";
import { HeaderContainer, Title } from "./styles/About.styles";
import ProjectShowcase from "./ProjectShowcase";

const Work = () => {
  const projectList = [
    {
      title: "Free-Trial & Subscription Checkout (Thryv)",
      description:
        "Professional work at Thryv: stood up a new Node.js microservice for the free-trial program and built it end to end, from API endpoints and business logic to the React checkout. Integrated Recurly billing for sign-up, trial-to-paid conversion and plan management, now serving thousands of trial members on a platform with 50,000+ users.",
      buttonText: "Professional Work",
      buttonLink: "",
      screenContent: (
        <div
          style={{
            width: "100%",
            height: "100%",
            display: "flex",
            flexDirection: "column",
            justifyContent: "center",
            padding: "8%",
            background: "#0d1117",
            color: "#e6edf3",
            fontFamily: "monospace",
            fontSize: "clamp(8px, 1.4vw, 14px)",
            lineHeight: 1.6,
            textAlign: "left",
          }}
        >
          <span style={{ color: "#8b949e" }}>{"// free-trial flow"}</span>
          <span style={{ color: "#79c0ff" }}>{"React checkout"}</span>
          <span>{"  → Node.js trial service"}</span>
          <span>{"  → Recurly subscription"}</span>
          <span style={{ color: "#7ee787" }}>{"  → trial-to-paid ✓"}</span>
        </div>
      ),
    },
    {
      title: "Regex Simplifier",
      description:
        "A published open-source NPM package that explains, builds and tests regular expressions in plain English. Fully typed TypeScript API with comprehensive Jest test coverage, input validation and Docusaurus documentation.",
      buttonText: "View on NPM",
      buttonLink:
        "https://www.npmjs.com/package/@the-node-forge/regex-simplifier",
      codeLink: "https://github.com/The-Node-Forge/regex-simplifier",
      screenContent: (
        <div
          style={{
            width: "100%",
            height: "100%",
            display: "flex",
            flexDirection: "column",
            justifyContent: "center",
            padding: "8%",
            background: "#0d1117",
            color: "#e6edf3",
            fontFamily: "monospace",
            fontSize: "clamp(8px, 1.4vw, 14px)",
            lineHeight: 1.6,
            textAlign: "left",
          }}
        >
          <span style={{ color: "#8b949e" }}>
            $ npm i @the-node-forge/regex-simplifier
          </span>
          <span style={{ color: "#79c0ff" }}>{"explain(/^\\d{5}$/)"}</span>
          <span style={{ color: "#7ee787" }}>
            {"// starts with, exactly five digits, ends with"}
          </span>
          <span style={{ color: "#79c0ff" }}>
            {"test('12345', 'zip') // true"}
          </span>
        </div>
      ),
    },
    {
      title: "Plan. Eat. Repeat.",
      description:
        "Plan Eat Repeat is a full-stack meal planning app built with React, Node.js, and Auth0, leveraging AWS S3 for image storage, a relational database for real-time meal planning and recipe management, and Redux for state management, offering features like a cookbook, chef assignments, calendar integration, and dietary preference customization.",
      buttonText: "In Progress",
      buttonLink: "",
      screenContent: <img src={planeatrepeat} alt="Project" />,
      // mobileImage: airtravelmobile,
    },
    {
      title: "Vanish Candles",
      description:
        "A full stack e-commerce storefront built with React, TypeScript and a NestJS back end. Mobile-first, with reusable components and cart and checkout flows powered by Stripe payments and webhook handling (test mode).",
      buttonText: "Live Demo",
      buttonLink: "https://vanish-candles.vercel.app/",
      codeLink: "https://github.com/andrewgomez1992/vanish-candles",
      screenContent: <img src={vanish} alt="Project" />,
      // mobileImage: flixmobile,
    },
    {
      title: "Nova AI",
      description:
        "Nova AI is a conversational AI chat application rebuilt using React, Vite, and Google’s Generative AI library. It features an intuitive interface with support for data visualization through Highcharts, responsive design elements, and dynamic interactions, providing an engaging and efficient way to interact with AI.",
      buttonText: "Live Demo",
      buttonLink: "https://deployed-ari-ai.vercel.app/",
      screenContent: <img src={novaai} alt="Project" />,
      // mobileImage: airtravelmobile,
    },
    {
      title: "T-Shirt Customizer",
      description:
        "An app that uses three.js to display a customizable t-shirt by uploading logos.",
      buttonText: "Live Demo",
      buttonLink: "https://threejs-tshirt-ai-2tx6.vercel.app",
      screenContent: <img src={threejs} alt="Project" />,
      // mobileImage: mobilethreejs,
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
              codeLink={project.codeLink}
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
