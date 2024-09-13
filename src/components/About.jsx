import React from "react";
import {
  AboutContainer,
  InnerContainer,
  HeaderContainer,
  Title,
  ContentGrid,
  IntroText,
  SkillsContainer,
  SkillsList,
} from "./styles/About.styles";
import { ProjectsButton } from "./styles/Home.styles";

const About = () => {
  return (
    <AboutContainer id="about">
      <InnerContainer>
        <HeaderContainer>
          <Title>
            <p>ABOUT ME</p>
          </Title>
          <div>
            Below you will find more information about me, what I do, and my
            current skills mostly in terms of web development.
          </div>
        </HeaderContainer>
        <ContentGrid>
          <IntroText>
            <h2>Get to know me!</h2>
            <p>
              I'm a <span>Full Stack Web Developer</span> building and managing
              Websites and Web Applications that lead to the success of the
              overall product. Check out some of my work in the Projects
              section.
            </p>
            <p>
              I'm open to <span>Job</span> opportunities where I can contribute,
              learn and grow. If you have a good opportunity that matches my
              skills and experience then don't hesitate to contact me.
            </p>
            <ProjectsButton>CONTACT</ProjectsButton>{" "}
            {/* Button stays in IntroText */}
          </IntroText>
          <SkillsContainer>
            <h3>My Skills</h3>
            <SkillsList>
              <span>HTML</span>
              <span>CSS</span>
              <span>JavaScript</span>
              <span>React</span>
              <span>Node Js</span>
              <span>GIT</span>
              <span>Github</span>
              <span>Responsive Design</span>
            </SkillsList>
          </SkillsContainer>
        </ContentGrid>
      </InnerContainer>
    </AboutContainer>
  );
};

export default About;
