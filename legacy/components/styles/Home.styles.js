import styled from "styled-components";
import diamonds from "../../assets/diamonds.webp";

export const HomeContainer = styled.div`
  width: 100%;
  height: 100vh;
  background-color: #f2f2f2; // theme needed
  position: relative;

  @media (max-width: 576px) {
    height: 90vh;
  }

  // Adding a background image with reduced opacity using ::before pseudo-element
  &::before {
    content: "";
    position: absolute;
    top: 0;
    left: 0;
    width: 100%;
    height: 100%;
    background: url(${diamonds}) no-repeat center center;
    background-size: cover;
    opacity: 0.2; // Set the opacity of the image only
    z-index: 0; // Keep it behind the content
    pointer-events: none; // Ensure the background doesn't interfere with content interaction
  }

  z-index: 1;
`;

export const ContentContainer = styled.div`
  max-width: 1000px;
  margin: 0 auto;
  padding: 0 8px;
  display: flex;
  flex-direction: column;
  justify-content: center;
  height: 100%;
  position: relative;
  z-index: 1;
`;

export const IntroText = styled.div`
  font-family: "Lato", sans-serif;
  font-weight: 900;
  font-style: normal;
  font-size: 3rem;
  letter-spacing: 3px;
  text-align: center;

  @media (max-width: 1200px) {
    font-size: 3.5rem;
  }

  @media (max-width: 992px) {
    font-size: 3.5rem;
  }

  @media (max-width: 768px) {
    font-size: 3rem;
  }

  @media (max-width: 576px) {
    font-size: 2.3rem;
  }

  @media (max-width: 400px) {
    font-size: 1.5;
  }
`;

export const Description = styled.p`
  font-family: "Lato", sans-serif;
  font-size: 1rem;
  line-height: 2rem;
  padding-top: 1.5rem;
  padding-bottom: 1rem;
  max-width: 600px;
  text-align: center;
  margin: 0 auto;
`;

export const ButtonWrapper = styled.div`
  display: flex;
  justify-content: center;
  column-gap: 16px;
  flex-wrap: wrap;
`;

export const ResumeButton = styled.a`
  color: #000;
  font-weight: bold;
  height: 48px;
  width: 220px;
  margin-top: 1.5rem;
  margin-bottom: 10px;
  display: flex;
  align-items: center;
  justify-content: center;
  border: 2px solid #000;
  border-radius: 4px;
  text-decoration: none;
  letter-spacing: 1px;
  background-color: rgba(255, 255, 255, 0.7);
  transition:
    transform 0.3s ease,
    background-color 0.3s ease;

  &:hover {
    background-color: #fff;
    transform: translateY(-3px);
  }
`;

export const ProjectsButton = styled.a`
  color: #fff;
  font-weight: bold;
  /* border: 2px solid #29ab87; */
  height: 48px;
  width: 220px;
  margin-top: 1.5rem;
  margin-bottom: 10px;
  display: flex;
  align-items: center;
  justify-content: center;
  border-radius: 4px;
  cursor: pointer;
  text-decoration: none;
  transition: all 0.3s ease;
  background-color: #000000; // theme needed
  letter-spacing: 1px;

  &:hover {
    color: #fff;
    cursor: pointer;
    transform: translateY(-3px);
    transition: transform 0.3s ease;
  }

  .arrow-icon {
    margin-left: 0px;
    position: relative;
    left: 12px;
    transition: transform 0.3s ease;
  }

  &:hover .arrow-icon {
    transform: rotate(90deg);
  }
`;
