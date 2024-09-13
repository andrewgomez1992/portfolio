import React from "react";
import { HiArrowNarrowRight } from "react-icons/hi";
import {
  HomeContainer,
  ContentContainer,
  IntroText,
  Description,
  ButtonWrapper,
  ProjectsButton,
} from "./styles/Home.styles";

const Home = () => {
  const scrollToSection = (id) => {
    const section = document.getElementById(id);
    if (section) {
      section.scrollIntoView({
        behavior: "smooth", // Enables smooth scrolling
        block: "start", // Aligns the section to the start of the viewport
      });
    }
  };

  return (
    <HomeContainer id="home">
      <ContentContainer>
        <IntroText>Hey, I'm Drew Gomez</IntroText>
        <Description>
          A Results-Driven Web Developer specializing in creating and managing
          Websites and Web Applications that contribute to the overall success
          of the product.
        </Description>
        <ButtonWrapper>
          <ProjectsButton onClick={() => scrollToSection("projects")}>
            PROJECTS
            <span className="arrow-icon">
              <HiArrowNarrowRight />
            </span>
          </ProjectsButton>
        </ButtonWrapper>
      </ContentContainer>
    </HomeContainer>
  );
};

export default Home;
