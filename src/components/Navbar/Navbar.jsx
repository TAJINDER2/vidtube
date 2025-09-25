import React from "react";
import "./Navbar.css";
import logo from "../../assets/logo.png";
import { FaSearch } from "react-icons/fa";
import { FaBell } from "react-icons/fa";
import { CgProfile } from "react-icons/cg";
import { IoMdArrowDropdown } from "react-icons/io";
import { logout } from "../../Firebase";

const Navbar = () => {
  return (
    <div className="navbar">
      <div className="navbar-left">
        <img src={logo} alt="" />
        <ul>
          <li>Home</li>
          <li>TV Shows</li>
          <li>Movies</li>
        </ul>
      </div>
      <div className="navbar-right">
        {/* <FaSearch className="icons" />
        <p>Children</p> */}
        {/* <FaBell className="icons" /> */}
        <div className="profilepic">
          <CgProfile className="icons profile" />
          <IoMdArrowDropdown className="icons " />
          <div className="dropdown">
            <p
              onClick={() => {
                logout();
              }}
            >
              Sign out
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Navbar;
