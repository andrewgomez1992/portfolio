import styled from "styled-components";

const ACCENT = "#0a7969";

export const TestimonialsContainer = styled.div`
  width: 100%;
  background-color: #121212;
  color: #f5f5f5;
  padding: 20px;
`;

export const InnerContainer = styled.div`
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  width: 100%;
  margin-top: 4rem;
  margin-bottom: 4rem;
`;

export const HeaderContainer = styled.div`
  max-width: 1000px;
  width: 100%;
  text-align: center;
  margin-bottom: 20px;

  div {
    font-size: 1rem;
    margin-top: 10px;
    color: #a9a9a9;
  }
`;

export const Title = styled.div`
  text-align: center;
  padding-bottom: 12px;

  p {
    color: #ffffff;
    font-size: 2rem;
    font-weight: 700;
    display: inline-block;
    position: relative;
    padding-bottom: 8px;
    letter-spacing: 3px;

    &::after {
      content: "";
      position: absolute;
      left: 50%;
      bottom: 0;
      transform: translateX(-50%);
      width: 30%;
      height: 4px;
      background-color: ${ACCENT};
      border-radius: 10px;
    }
  }
`;

export const Grid = styled.div`
  max-width: 1100px;
  width: 100%;
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
  gap: 24px;
  align-items: stretch;
  padding: 0 16px;
  margin-top: 36px;
`;

export const Card = styled.figure`
  margin: 0;
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  background-color: #1b1b1b;
  border: 1px solid #2a2a2a;
  border-radius: 14px;
  padding: 26px 24px 22px;
  position: relative;
  transition: transform 0.2s ease, border-color 0.2s ease;

  &::before {
    content: "\\201C";
    position: absolute;
    top: 6px;
    left: 18px;
    font-family: Georgia, serif;
    font-size: 4rem;
    line-height: 1;
    color: ${ACCENT};
    opacity: 0.5;
  }

  &:hover {
    transform: translateY(-4px);
    border-color: ${ACCENT};
  }
`;

export const Quote = styled.blockquote`
  margin: 18px 0 22px;
  font-size: 0.95rem;
  line-height: 1.7;
  color: #d8d8d8;

  strong {
    color: #ffffff;
    font-weight: 700;
    box-shadow: inset 0 -0.55em 0 rgba(10, 121, 105, 0.35);
  }
`;

export const Person = styled.figcaption`
  display: flex;
  align-items: center;
  gap: 12px;
  border-top: 1px solid #2a2a2a;
  padding-top: 16px;
`;

export const Avatar = styled.div`
  flex-shrink: 0;
  width: 44px;
  height: 44px;
  border-radius: 50%;
  background-color: ${ACCENT};
  color: #ffffff;
  display: flex;
  align-items: center;
  justify-content: center;
  font-weight: 700;
  font-size: 0.9rem;
  letter-spacing: 1px;
`;

export const PersonInfo = styled.div`
  min-width: 0;
`;

export const Name = styled.div`
  font-weight: 700;
  font-size: 1rem;
  color: #ffffff;
`;

export const Role = styled.div`
  font-size: 0.82rem;
  color: #a9a9a9;
  margin-top: 2px;
`;

export const Meta = styled.div`
  font-size: 0.75rem;
  color: #7d7d7d;
  margin-top: 3px;
  font-style: italic;
`;

export const SourceLink = styled.a`
  margin-top: 32px;
  display: inline-flex;
  align-items: center;
  gap: 8px;
  color: #a9a9a9;
  text-decoration: none;
  font-size: 0.9rem;
  font-weight: 600;
  border: 1px solid #2a2a2a;
  border-radius: 999px;
  padding: 10px 20px;
  transition: color 0.2s ease, border-color 0.2s ease;

  &:hover {
    color: #ffffff;
    border-color: ${ACCENT};
  }

  svg {
    font-size: 1.1rem;
  }
`;
