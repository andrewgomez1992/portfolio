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
          As The Coding Cowboy, I specialize in building and wrangling Websites
          and Web Applications that drive results and contribute to the success
          of every project. With a sharp focus on clean code and functional
          design, I make sure every line I write rides smoothly toward
          delivering exceptional digital experiences.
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
