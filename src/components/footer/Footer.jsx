import React from "react";
import { FaFacebookF } from "react-icons/fa";
import { FaInstagram } from "react-icons/fa6";
import { FaTwitter } from "react-icons/fa";
import { FaYoutube } from "react-icons/fa";
import { FaRegCopyright } from "react-icons/fa";
import "./Footer.css";

const Footer = () => {
  return (
    <div className="footercontent">
      <div className="social-icons">
        <FaFacebookF />
        <FaInstagram />
        <FaTwitter />
        <FaYoutube />
      </div>
      <p>
        <FaRegCopyright /> All Rights Reserved
      </p>
    </div>
  );
};

export default Footer;
