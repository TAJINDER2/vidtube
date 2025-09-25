import React from "react";
import herobanner from "../../assets/herobanner.jpg";
import "./Herosec.css";
import { FaPlay } from "react-icons/fa";
import { IoMdInformationCircleOutline } from "react-icons/io";

const HeroSec = () => {
  return (
    <div className="herosection">
      <img src={herobanner} alt="" />
      <div className="herobtns">
        <div className="hero-btn">
          <FaPlay />
          <h3>Play</h3>
        </div>
        <div className="hero-btn">
          <IoMdInformationCircleOutline />
          <h3>More Info</h3>
        </div>
      </div>
    </div>
  );
};

export default HeroSec;
