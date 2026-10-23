import React from "react";
import { HiArrowNarrowRight } from "react-icons/hi";
import {
  HomeContainer,
  ContentContainer,
  IntroText,
  Description,
  ButtonWrapper,
  ProjectsButton,
  ResumeButton,
} from "./styles/Home.styles";
import { scrollToSection } from "../util/scrollToSection";
import DynamicGreeting from "../util/dynamicGreeting";

// introduce welcome modal
const Home = () => {
  return (
    <HomeContainer id="home">
      <ContentContainer>
        <IntroText>
          <DynamicGreeting />
        </IntroText>
        <Description>
          Full stack engineer building React, TypeScript and Node.js products,
          with a focus on payments, subscriptions and checkout flows.
        </Description>
        <ButtonWrapper>
          <ProjectsButton onClick={() => scrollToSection("projects")}>
            PROJECTS
            <span className="arrow-icon">
              <HiArrowNarrowRight />
            </span>
          </ProjectsButton>
          <ResumeButton
            href="/Andrew_Gomez_Resume.pdf"
            target="_blank"
            rel="noopener noreferrer"
          >
            RESUME
          </ResumeButton>
        </ButtonWrapper>
      </ContentContainer>
    </HomeContainer>
  );
};

export default Home;
