import React, { useState } from "react";
import { FaGithub, FaLinkedin } from "react-icons/fa";
import { HiOutlineMail } from "react-icons/hi";
import { BsFillPersonLinesFill } from "react-icons/bs";
import purplehat from "../assets/purplehat.png";
import {
  NavbarContainer,
  LogoContainer,
  Menu,
  Hamburger,
  MobileMenu,
  SocialIcons,
  HamburgerIcon,
  CloseIcon,
} from "./styles/Navbar.styles";

const Navbar = () => {
  const linkedInURL = "https://www.linkedin.com/in/andrewgomez1992";
  const githubURL = "https://github.com/andrewgomez1992";
  const resumeURL =
    "https://docs.google.com/document/d/1SaiNKo1XMetDAVxoI-2XGdLZ8rt305D3rzMARIqyCLU/edit?usp=sharing";

  const [nav, setNav] = useState(false);

  const handleClick = () => {
    setNav(!nav);
  };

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
    <NavbarContainer>
      <LogoContainer href="/">
        <img src={purplehat} alt="purple-hat" />
        <h1>The Coding Cowboy</h1>
      </LogoContainer>

      <Menu>
        <ul>
          <li>
            {/* Prevent default behavior */}
            <a
              href="#home"
              onClick={(e) => {
                e.preventDefault();
                scrollToSection("home");
              }}
            >
              Home
            </a>
          </li>
          <li>
            <a
              href="#about"
              onClick={(e) => {
                e.preventDefault();
                scrollToSection("about");
              }}
            >
              About
            </a>
          </li>
          <li>
            <a
              href="#projects"
              onClick={(e) => {
                e.preventDefault();
                scrollToSection("projects");
              }}
            >
              Projects
            </a>
          </li>
          <li>
            <a
              href="#contact"
              onClick={(e) => {
                e.preventDefault();
                scrollToSection("contact");
              }}
            >
              Contact
            </a>
          </li>
        </ul>
      </Menu>

      <Hamburger onClick={handleClick}>
        {!nav ? <HamburgerIcon /> : <CloseIcon />}
      </Hamburger>

      <MobileMenu isOpen={nav}>
        <li onClick={handleClick}>
          <a
            href="#home"
            onClick={(e) => {
              e.preventDefault();
              scrollToSection("home");
            }}
          >
            Home
          </a>
        </li>
        <li onClick={handleClick}>
          <a
            href="#about"
            onClick={(e) => {
              e.preventDefault();
              scrollToSection("about");
            }}
          >
            About
          </a>
        </li>
        <li onClick={handleClick}>
          <a
            href="#projects"
            onClick={(e) => {
              e.preventDefault();
              scrollToSection("projects");
            }}
          >
            Projects
          </a>
        </li>
        <li onClick={handleClick}>
          <a
            href="#contact"
            onClick={(e) => {
              e.preventDefault();
              scrollToSection("contact");
            }}
          >
            Contact
          </a>
        </li>
      </MobileMenu>

      <SocialIcons>
        <ul>
          <li bgColor="#0e76a8">
            <a href="/" onClick={() => window.open(linkedInURL, "_blank")}>
              Linkedin <FaLinkedin size={30} />
            </a>
          </li>
          <li bgColor="#333">
            <a href="/" onClick={() => window.open(githubURL, "_blank")}>
              Github <FaGithub size={30} />
            </a>
          </li>
          <li bgColor="#6fc2b0">
            <a href="mailto:drewgomez209@gmail.com">
              Email <HiOutlineMail size={30} />
            </a>
          </li>
          <li bgColor="#565f69">
            <a href="/" onClick={() => window.open(resumeURL, "_blank")}>
              Resume <BsFillPersonLinesFill size={30} />
            </a>
          </li>
        </ul>
      </SocialIcons>
    </NavbarContainer>
  );
};

export default Navbar;
