import React from "react";
import { WorkContainer, WorkWrapper } from "./styles/Work.styles";

// import flix from "../assets/flix.png";
import vanish from "../assets/vanishcandles.jpg";
import fieldvoice from "../assets/fieldvoice.png";
import nodeforge from "../assets/nodeforge.jpg";
import thryvFlow from "../assets/thryv-flow.png";
import trail from "../assets/trail.png";

// import airtravelmobile from "../assets/airtravelmobile.png";
// import flixmobile from "../assets/flixmobile.png";
// import mobilethreejs from "../assets/mobilethreejs.png";
import { HeaderContainer, Title } from "./styles/About.styles";
import ProjectShowcase from "./ProjectShowcase";

// Paste the Vercel URL of the Trail demo here.
const TRAIL_DEMO_URL = "https://job-tracker-two-bay.vercel.app";

const Work = () => {
  const projectList = [
    {
      title: "Free-Trial & Subscription Checkout (Thryv)",
      description:
        "Professional work at Thryv: stood up a new Node.js microservice for the free-trial program and built it end to end, from API endpoints and business logic to the React checkout. Integrated Recurly billing for sign-up, trial-to-paid conversion and plan management, now serving thousands of trial members on a platform with 50,000+ users.",
      buttonText: "Professional Work",
      buttonLink: "",
      endorsement: {
        quote: (
          <>
            &ldquo;His contributions spanned both frontend and backend
            development, including complex API integrations and the development
            of Marketing Center&rsquo;s{" "}
            <strong>in-app checkout and subscription management</strong>{" "}
            functionality, <strong>integrating with Recurly</strong> to support
            billing, plan changes, and the{" "}
            <strong>full subscription lifecycle</strong>.&rdquo;
          </>
        ),
        name: "Bryan Hawkins",
        role: "Senior Product Engineer & Tech Lead, Thryv",
        relation: "managed Andrew directly",
      },
      screenContent: (
        <img
          src={thryvFlow}
          alt="Free-trial checkout architecture: React, Node.js, SQL, Recurly"
        />
      ),
    },
    {
      title: "Trail: Job Search Command Center",
      description:
        "A full stack job tracker I built and use for my own search. A drag-and-drop pipeline, daily goals and streaks, automatic follow-up reminders, resume-to-posting match scores, interview prep with a STAR story bank, LinkedIn outreach templates, and a one-click bookmarklet that saves jobs from any site. React 19, Vite and TanStack Query on the front end; Express 5, SQLite and Zod on the back end. The live demo runs the real backend code in your browser on SQLite (WebAssembly), so you can click around with sample data.",
      buttonText: "Live Demo",
      buttonLink: TRAIL_DEMO_URL,
      codeLink: "https://github.com/andrewgomez1992/job-tracker",
      screenContent: (
        <img src={trail} alt="Trail job tracker dashboard on desktop and phone" />
      ),
    },
    {
      title: "The Node Forge: 3 Published NPM Packages",
      description:
        "Three open-source TypeScript packages I built and published to NPM: Regex Simplifier (explains, builds and tests regular expressions in plain English), URL Shortener (custom aliases and expiry with Redis), and Loader Kit (spinners, progress bars and dots). Each has a fully typed API, Jest test coverage, CI with GitHub Actions and Docusaurus documentation.",
      buttonText: "View on NPM",
      buttonLink: "https://www.npmjs.com/org/the-node-forge",
      codeLink: "https://github.com/The-Node-Forge",
      screenContent: (
        <img src={nodeforge} alt="The Node Forge logo and NPM packages" />
      ),
    },
    {
      title: "FieldVoice: AI Voice Reporting App",
      description:
        "An AI voice assistant that writes inspection reports for water-damage field crews, hands-free. It runs two interchangeable engines: a live speech-to-speech conversation over WebRTC with OpenAI's realtime model, and a cheaper step-by-step wizard driven by AWS Polly. The OpenAI key never reaches the phone \u2014 the server mints 300-second ephemeral credentials instead \u2014 and every session carries a hard 25-minute cap with live per-token cost estimation. Reports build from JSON templates, so new report types ship without new code. React and Vite front end, Node.js and Express back end.",
      buttonText: "How It Works",
      buttonLink:
        "https://github.com/andrewgomez1992/fieldvoice#two-engines-one-report",
      codeLink: "https://github.com/andrewgomez1992/fieldvoice",
      screenContent: <img src={fieldvoice} alt="FieldVoice app screens" />,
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
              endorsement={project.endorsement}
              mobileImage={project.mobileImage}
            />
          ))}
        </div>
      </WorkWrapper>
    </WorkContainer>
  );
};

export default Work;
