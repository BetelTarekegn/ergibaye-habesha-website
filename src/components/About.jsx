
import React from "react";
import "./About.css";

function About() {
  return (
    <section className="about-page" id="about">
      <div className="about-container">

        {/* ABOUT INTRODUCTION */}
        <div className="about-heading">
          <span className="about-label">ABOUT ERGIBAYE HABESHA</span>

          <h2>
            Every Journey Begins
            <span> With a Purpose.</span>
          </h2>

          <p>
            Ergibaye Habesha Travel & Tour is an Ethiopia-based
            travel and experience company headquartered in Addis
            Ababa. We create authentic, safe, responsible, and
            memorable journeys for local and international travelers.
          </p>
        </div>

        {/* FOUNDER */}
        <div className="about-founder">
          <div className="founder-card">
            <div className="founder-monogram">EW</div>
            <span className="founder-card-label">FOUNDER & CEO</span>
            <h3>Ergibe Wondimu</h3>
            <p>
              Certified Tour Guide, Tour Operator
              & Tourism Promoter
            </p>

            <div className="founder-card-line"></div>

            <span className="founder-location">
              📍 Addis Ababa, Ethiopia
            </span>
          </div>

          <div className="founder-description">
            <span className="about-label">MEET OUR FOUNDER</span>

            <h2>
              Leadership Inspired
              <span> by Exploration.</span>
            </h2>

            <p>
              Founded and led by Ergibe Wondimu, Ergibaye Habesha
              combines professional tourism knowledge with a passion
              for showcasing Ethiopia's natural beauty, cultural
              heritage, and warm hospitality.
            </p>

            <p>
              His vision is to create meaningful travel experiences
              that bring people closer to Ethiopia and its communities.
            </p>

            <a href="#contact" className="about-button">
              Get in Touch <span>→</span>
            </a>
          </div>
        </div>

        {/* PHILOSOPHY */}
        <div className="about-philosophy">
          <span className="about-label">OUR PHILOSOPHY</span>

          <h2>
            Connecting People with
            <span> Nature, Culture & Community.</span>
          </h2>

          <p>
            We believe travel is more than visiting places. It is
            about discovering new perspectives, appreciating
            different cultures, and creating meaningful connections.
          </p>
        </div>

        {/* PURPOSE */}
        <div className="about-purpose">
          <div className="purpose-heading">
            <span className="about-label">OUR PURPOSE</span>
            <h2>
              Making Every Journey
              <span> Meaningful.</span>
            </h2>
          </div>

          <p>
            To connect travelers with Ethiopia's rich heritage,
            breathtaking landscapes, vibrant communities, and
            warm hospitality. We aim to make every journey
            memorable and every guest feel connected to Ethiopia.
          </p>
        </div>

      </div>
    </section>
  );
}

export default About;
