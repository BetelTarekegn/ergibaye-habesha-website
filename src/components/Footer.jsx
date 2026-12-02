
import React from "react";
import "./Footer.css";

function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="footer">

      <div className="footer-container">

        {/* COMPANY BRAND */}
        <div className="footer-brand">
          <a href="#home" className="footer-logo">
            ERGIBAYE <span>HABESHA</span>
          </a>

          <p>
            Connecting people with nature, culture, and community.
            Discover Ethiopia through meaningful journeys and
            unforgettable adventures.
          </p>

          <div className="footer-tagline">
            TRAVEL <span>•</span> DISCOVER <span>•</span> CONNECT
          </div>
        </div>

        {/* QUICK NAVIGATION */}
        <div className="footer-links">
          <h3>Explore</h3>

          <ul>
            <li><a href="#home">Home</a></li>
            <li><a href="#about">About Us</a></li>
            <li><a href="#services">Our Services</a></li>
            <li><a href="#destinations">Destinations</a></li>
            <li><a href="#packages">Tour Packages</a></li>
            <li><a href="#contact">Contact Us</a></li>
          </ul>
        </div>

      </div>

      {/* COPYRIGHT */}
      <div className="footer-bottom">
        <p>
          © {currentYear} <strong>Ergibaye Habesha</strong>.
          All rights reserved.
        </p>

        <a href="#home" className="back-to-top">
          Back to Top ↑
        </a>
      </div>

    </footer>
  );
}

export default Footer;
