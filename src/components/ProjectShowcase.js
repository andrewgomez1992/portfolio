import React from "react";
import laptopImage from "../assets/laptop.png";
import {
  CaseStudyButton,
  DetailsContainer,
  ImageContainer,
  ShowcaseContainer,
  ScreenOverlay,
  Endorsement,
  EndorsementQuote,
  EndorsementBy,
} from "./styles/ProjectShowcase.styles";

const ProjectShowcase = ({
  projectTitle,
  projectDescription,
  buttonText,
  buttonLink,
  codeLink,
  screenContent,
  endorsement,
}) => {
  return (
    <ShowcaseContainer>
      <ImageContainer>
        <img src={laptopImage} alt="Laptop showcasing project" />
        <ScreenOverlay>{screenContent}</ScreenOverlay>
      </ImageContainer>
      <DetailsContainer>
        <h3>{projectTitle}</h3>
        <p>{projectDescription}</p>

        {endorsement && (
          <Endorsement>
            <EndorsementQuote>{endorsement.quote}</EndorsementQuote>
            <EndorsementBy>
              {endorsement.name}
              <span>
                {" "}
                · {endorsement.role}
                {endorsement.relation ? ` · ${endorsement.relation}` : ""}
              </span>
            </EndorsementBy>
          </Endorsement>
        )}

        <div className="button-row">
          {buttonLink ? (
            <a href={buttonLink} target="_blank" rel="noopener noreferrer">
              <CaseStudyButton>{buttonText}</CaseStudyButton>
            </a>
          ) : (
            <CaseStudyButton
              as="span"
              style={{ cursor: "default", opacity: 0.7 }}
            >
              {buttonText}
            </CaseStudyButton>
          )}
          {codeLink && (
            <a href={codeLink} target="_blank" rel="noopener noreferrer">
              <CaseStudyButton>View Code</CaseStudyButton>
            </a>
          )}
        </div>
      </DetailsContainer>
    </ShowcaseContainer>
  );
};

export default ProjectShowcase;
