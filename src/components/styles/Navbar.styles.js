import styled from "styled-components";
import { FaBars, FaTimes } from "react-icons/fa";

export const NavbarContainer = styled.div`
  position: fixed;
  z-index: 1000;
  width: 100%;
  height: 80px;
  display: flex;
  justify-content: space-between;
  align-items: center;
  background-color: #fff !important; // theme needed
`;

export const LogoContainer = styled.a`
  display: flex;
  align-items: center;
  position: relative;
  right: 50px;
  /* padding-left: 16px; */
  z-index: 9999;

  img {
    width: 200px;
    cursor: pointer;
  }

  h1 {
    font-size: 1.2rem;
    font-weight: 600;
    letter-spacing: 1px;
    position: relative;
    right: 50px;

    @media (max-width: 992px) {
      display: none;
    }
  }
`;

export const Menu = styled.div`
  ul {
    display: none;
    text-transform: uppercase;
    font-size: 0.9rem;
    margin-right: 20px;

    @media (min-width: 768px) {
      display: flex;
      letter-spacing: 1px;
      font-weight: 800;
      li {
        padding: 0 30px;
        cursor: pointer;
      }

      a {
        color: #333; // theme needed
        text-decoration: none;

        &:hover {
          color: #097969; // theme needed
        }
      }
    }
  }
`;

export const Hamburger = styled.div`
  display: block;
  z-index: 10;
  font-size: 25px;
  cursor: pointer;
  margin-right: 20px;

  @media (min-width: 768px) {
    display: none;
  }
`;

export const MobileMenu = styled.ul`
  display: ${({ isOpen }) => (isOpen ? "flex" : "none")};
  flex-direction: column;
  justify-content: center;
  align-items: end;
  position: absolute;
  top: 20px;
  left: 0;
  width: 100%;
  height: 40vh;
  background-color: #fff; // theme needed
  z-index: 9;

  li {
    padding: 12px;
    border: 1px solid #fafafa;
    width: 100%;
    font-size: 22px;
    text-align: right !important;
    cursor: pointer;

    a {
      color: #333;
      font-weight: 600;
      letter-spacing: 3px;
      text-decoration: none;

      &:hover {
        color: #0a7969;
      }
    }
  }
`;

export const SocialIcons = styled.div`
  display: none;

  @media (min-width: 1024px) {
    display: flex;
    flex-direction: column;
    position: fixed;
    top: 35%;
    left: 0;

    ul {
      li {
        width: 160px;
        height: 60px;
        display: flex;
        justify-content: space-between;
        align-items: center;
        margin-left: -100px;
        padding: 0 16px;
        /* border-radius: 0 8px 8px 0; */
        transition: margin 0.3s ease;
        background-color: #fff; // needs theme
        cursor: pointer;

        &:hover {
          margin-left: -10px;
          border-radius: 0 8px 8px 0;
        }

        a {
          display: flex;
          justify-content: space-between;
          align-items: center;
          width: 100%;
          color: black; // needs theme
          text-decoration: none;
        }
      }
    }
  }
`;

export const HamburgerIcon = styled(FaBars)`
  color: #097969;
`;

export const CloseIcon = styled(FaTimes)`
  color: #097969;
`;
