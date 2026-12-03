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
import { HiArrowNarrowRight } from "react-icons/hi";
import { scrollToSection } from "../util/scrollToSection";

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
              I'm a full stack engineer with 4 years of experience shipping
              production features on a SaaS platform with 50,000+ users. At
              Thryv I've built subscription, free-trial and billing systems end to
              end, from Node.js microservices and SQL to React checkout flows
              integrated with Recurly.
            </p>
            <p>
              I'm strongest in React, TypeScript, Node.js and payments, and I
              care about clean, tested code that's easy for the next engineer
              to pick up. Let's connect!
            </p>
            <ProjectsButton onClick={() => scrollToSection("contact")}>
              CONTACT
              <span className="arrow-icon">
                <HiArrowNarrowRight />
              </span>
            </ProjectsButton>
          </IntroText>
          <SkillsContainer>
            <h3>My Skills</h3>
            <SkillsList>
              <span>TypeScript</span>
              <span>JavaScript</span>
              <span>React</span>
              <span>Redux</span>
              <span>Node.js</span>
              <span>NestJS</span>
              <span>Express</span>
              <span>REST APIs</span>
              <span>Microservices</span>
              <span>SQL / MySQL</span>
              <span>MongoDB</span>
              <span>Redis</span>
              <span>Stripe</span>
              <span>Recurly</span>
              <span>AWS</span>
              <span>Jest</span>
              <span>Cypress</span>
              <span>Git</span>
            </SkillsList>
          </SkillsContainer>
        </ContentGrid>
      </InnerContainer>
    </AboutContainer>
  );
};

export default About;
