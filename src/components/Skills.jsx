import React from "react";
import {
  SkillsContainer,
  SkillsWrapper,
  SkillsTitle,
  SkillsGrid,
  SkillCard,
} from "./styles/Skills.styles";

import HTML from "../assets/html.png";
import CSS from "../assets/css.png";
import JavaScript from "../assets/javascript.png";
import ReactImg from "../assets/react.png";
import Node from "../assets/node.png";
import FireBase from "../assets/firebase.png";
import Tailwind from "../assets/tailwind.png";
import Mongo from "../assets/mongo.png";

const Skills = () => {
  return (
    <SkillsContainer id="skills">
      <SkillsWrapper>
        <SkillsTitle>
          <p>Skills</p>
          <p className="subTitle">
            These are the technologies <span>I've recently</span> worked with
          </p>
        </SkillsTitle>

        <SkillsGrid>
          <SkillCard>
            <img src={JavaScript} alt="JavaScript icon" />
            <p>JavaScript</p>
          </SkillCard>

          <SkillCard>
            <img src={ReactImg} alt="React icon" />
            <p>React</p>
          </SkillCard>

          <SkillCard>
            <img src={HTML} alt="HTML icon" />
            <p>HTML</p>
          </SkillCard>

          <SkillCard>
            <img src={CSS} alt="CSS icon" />
            <p>CSS</p>
          </SkillCard>

          <SkillCard>
            <img src={Tailwind} alt="Tailwind icon" />
            <p>Tailwind</p>
          </SkillCard>

          <SkillCard>
            <img src={Node} alt="Node.js icon" />
            <p>Node Js</p>
          </SkillCard>

          <SkillCard>
            <img src={FireBase} alt="Firebase icon" />
            <p>FireBase</p>
          </SkillCard>

          <SkillCard>
            <img src={Mongo} alt="MongoDB icon" />
            <p>Mongo DB</p>
          </SkillCard>
        </SkillsGrid>
      </SkillsWrapper>
    </SkillsContainer>
  );
};

export default Skills;
