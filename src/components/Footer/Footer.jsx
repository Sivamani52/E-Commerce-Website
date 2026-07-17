import React from "react";
import "./Footer.css";

import footer_logo from "../../assets/Frontend_Assets/logo_big.png";
import instagram_icon from "../../assets/Frontend_Assets/instagram_icon.png";
import pinterest_icon from "../../assets/Frontend_Assets/pintester_icon.png";
import whatsapp_icon from "../../assets/Frontend_Assets/whatsapp_icon.png";

function Footer() {
  return (
    <footer className="footer">
      <div className="footer-logo">
        <img src={footer_logo} alt="Shopper Logo" />
        <h2>SHOPPER</h2>
      </div>

      <ul className="footer-links">
        <li>Company</li>
        <li>Products</li>
        <li>Offices</li>
        <li>About</li>
        <li>Contact</li>
      </ul>

      <div className="footer-social">
        <div className="footer-social-icon">
          <img src={instagram_icon} alt="Instagram" />
        </div>

        <div className="footer-social-icon">
          <img src={pinterest_icon} alt="Pinterest" />
        </div>

        <div className="footer-social-icon">
          <img src={whatsapp_icon} alt="WhatsApp" />
        </div>
      </div>

      <hr />

      <p className="footer-copy">
        © 2026 Shopper. All Rights Reserved.
      </p>
    </footer>
  );
}

export default Footer;