
import React from "react";
import "./Hero.css";

function Hero() {
  return (
    <section className="hero" id="home">

      <div className="hero-decoration hero-circle-one"></div>
      <div className="hero-decoration hero-circle-two"></div>

      <div className="hero-content">

        <span className="hero-tag">
          <span className="hero-tag-dot"></span>
          DISCOVER ETHIOPIA WITH ERGIBAYE HABESHA
        </span>

        <h1>
          Explore Nature.
          <br />
          <span>Experience Adventure.</span>
        </h1>

        <p className="hero-description">
          Discover the beauty of Ethiopia through authentic
          travel, cultural discoveries, and unforgettable
          outdoor experiences.
        </p>

        <div className="hero-buttons">

          <a href="#destinations" className="primary-btn">
            Explore Destinations
            <span>→</span>
          </a>

          <a href="#about" className="secondary-btn">
            About Us
          </a>

        </div>


        <div className="hero-profile-link">
          <a
            href="/Ergibaye-Habesha-Company-Profile.pdf"
            download="Ergibaye-Habesha-Company-Profile.pdf"
            className="profile-download-link"
          >
            <span className="profile-download-icon">↓</span>

            <span className="profile-download-text">
              <strong>Company Profile</strong>
              <small>Download PDF</small>
            </span>

            <span className="profile-download-arrow">↗</span>
          </a>
        </div>


      </div>

      <div className="hero-bottom-text">
        <span>TRAVEL</span>
        <span className="hero-bottom-line"></span>
        <span>DISCOVER</span>
        <span className="hero-bottom-line"></span>
        <span>CONNECT</span>
      </div>

    </section>
  );
}

export default Hero;
