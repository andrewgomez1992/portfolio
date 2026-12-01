import React from "react";
import {
  FooterContainer,
  FooterContent,
  SocialIcons,
  FooterBottom,
} from "./styles/Footer.styles";
import { FaLinkedin, FaGithub } from "react-icons/fa";

const Footer = () => {
  return (
    <FooterContainer>
      <FooterContent>
        <div className="footer-left">
          <h2>Andrew Gomez</h2>
          <p>
            A <span>Full Stack Web Developer</span> building and managing
            Websites and Web Applications that lead to the success of the
            overall product. Check out some of my work in the Projects section.
          </p>
        </div>
        <div className="footer-right">
          <h3>SOCIAL</h3>
          <SocialIcons>
            <a
              href="https://www.linkedin.com/in/andrewgomez1992/"
              target="_blank"
              rel="noopener noreferrer"
            >
              <FaLinkedin size={30} />
            </a>
            <a
              href="https://github.com/andrewgomez1992"
              target="_blank"
              rel="noopener noreferrer"
            >
              <FaGithub size={30} />
            </a>
          </SocialIcons>
        </div>
      </FooterContent>
      <FooterBottom>
        <p>
          © Copyright {new Date().getFullYear()}. Made by <a href="/">Andrew Gomez</a>
        </p>
      </FooterBottom>
    </FooterContainer>
  );
};

export default Footer;
