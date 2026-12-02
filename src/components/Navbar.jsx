
import React, { useState } from "react";
import "./Navbar.css";
import logo from "../assets/images/logo.jpg";

function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  const closeMenu = () => setMenuOpen(false);

  return (
    <header className="navbar-wrapper">
      <nav className="navbar">
        {/* Logo */}
        <a href="#home" className="logo" onClick={closeMenu}>
          <img src={logo} alt="Ergibaye Habesha Logo" />
          <span className="logo-text">
            ERGIBAYE
            <strong>HABESHA</strong>
          </span>
        </a>

        {/* Mobile Menu Button */}
        <button
          className={`menu-toggle ${menuOpen ? "active" : ""}`}
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Toggle navigation menu"
          aria-expanded={menuOpen}
        >
          <span></span>
          <span></span>
          <span></span>
        </button>

        {/* Navigation Links */}
        <ul className={`nav-links ${menuOpen ? "show" : ""}`}>
          <li>
            <a href="#home" onClick={closeMenu}>Home</a>
          </li>
          <li>
            <a href="#about" onClick={closeMenu}>About</a>
          </li>
          <li>
            <a href="#services" onClick={closeMenu}>Services</a>
          </li>
          <li>
            <a href="#destinations" onClick={closeMenu}>Destinations</a>
          </li>
          <li>
            <a href="#packages" onClick={closeMenu}>Tour Packages</a>
          </li>
          <li>
            <a href="#contact" onClick={closeMenu}>Contact</a>
          </li>
        </ul>
      </nav>
    </header>
  );
}

export default Navbar;
