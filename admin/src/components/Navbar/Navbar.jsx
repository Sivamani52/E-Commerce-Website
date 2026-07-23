import React from "react";
import "./Navbar.css";

import nav_logo from "../../assets/Admin_Assets/nav-logo.svg";
import nav_profile from "../../assets/Admin_Assets/nav-profile.svg";

function Navbar() {
  return (
    <div className="navbar">
      <img src={nav_logo} alt="Logo" className="nav-logo" />
      <img src={nav_profile} alt="Profile" className="nav-profile" />
    </div>
  );
}

export default Navbar;