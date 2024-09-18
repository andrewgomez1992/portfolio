import React from "react";
import "./WantedSign.css";
import wantedImage from "../assets/wanted-sign.png"; // Replace with your own image or SVG

const WantedSign = () => {
  return (
    <div className="wanted-container">
      <img src={wantedImage} alt="Wanted Sign" className="wanted-sign" />
      <div className="smoke-container">
        <div className="smoke"></div>
        <div className="smoke"></div>
        <div className="smoke"></div>
      </div>
    </div>
  );
};

export default WantedSign;
