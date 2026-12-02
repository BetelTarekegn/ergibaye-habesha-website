
import React from "react";
import "./Contact.css";

function Contact() {
  const contactItems = [
    {
      icon: "☎",
      title: "Phone",
      details: ["+251-901087694", "+251-937603056"],
      links: ["tel:+251901087694", "tel:+251937603056"],
    },
    {
      icon: "✉",
      title: "Email",
      details: ["ergibewondimuethiopian@gmail.com"],
      links: ["mailto:ergibewondimuethiopian@gmail.com"],
    },
    {
      icon: "⌖",
      title: "Our Location",
      details: ["Addis Ababa, Ethiopia"],
      links: [],
    },
  ];

  const socialLinks = [
    {
      name: "Facebook",
      icon: "f",
      url: "https://www.facebook.com/profile.php?id=61583040110007",
    },
    {
      name: "Instagram",
      icon: "◎",
      url: "https://www.instagram.com/ergibayetourguideethiopia?igsi=MWhjdHhhczYxam5nbA==",
    },
    {
      name: "TikTok",
      icon: "♪",
      url: "https://www.tiktok.com/@ergibatravelandhikeevent?_r=1&_t=ZS-99Ka1idJq6v",
    },
    {
      name: "LinkedIn",
      icon: "in",
      url: "https://www.linkedin.com/in/ergibe-wondimu-ergibaye-habesha-travel-ethiopia-1abb43270",
    },
  ];

  return (
    <section className="contact-section" id="contact">
      <div className="contact-container">

        {/* SECTION HEADING */}
        <div className="contact-heading">
          <span className="contact-label">GET IN TOUCH</span>

          <h2>
            Connect With <span>Us</span>
          </h2>

          <p>
            Ready to explore Ethiopia? Let's connect and start planning
            your next unforgettable travel, hiking, or cultural experience.
          </p>
        </div>

        <div className="contact-layout">

          {/* LEFT SIDE */}
          <div className="contact-information">

            <div className="contact-intro">
              <span className="contact-small-label">
                WE WOULD LOVE TO HEAR FROM YOU
              </span>

              <h3>
                Your Next Adventure
                <span> Starts Here.</span>
              </h3>

              <p>
                Whether you are planning a hiking adventure, a cultural
                journey, a nature retreat, or a customized tour, our team
                is ready to help you.
              </p>
            </div>

            {/* CONTACT DETAILS */}
            <div className="contact-details">
              {contactItems.map((item, index) => (
                <div className="contact-card" key={index}>
                  <div className="contact-icon">
                    {item.icon}
                  </div>

                  <div className="contact-card-content">
                    <h4>{item.title}</h4>

                    {item.details.map((detail, i) => (
                      <p key={i}>
                        {item.links[i] ? (
                          <a href={item.links[i]}>
                            {detail}
                          </a>
                        ) : (
                          detail
                        )}
                      </p>
                    ))}
                  </div>
                </div>
              ))}
            </div>

            {/* SOCIAL MEDIA */}
            <div className="contact-social">
              <h4>Follow Our Journey</h4>

              <div className="social-links">
                {socialLinks.map((social) => (
                  <a
                    key={social.name}
                    href={social.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={social.name}
                    title={social.name}
                    className="social-link"
                  >
                    <span>{social.icon}</span>
                  </a>
                ))}
              </div>
            </div>
          </div>

          {/* RIGHT SIDE */}
          <div className="contact-connect-card">

            <div className="connect-card-decoration"></div>

            <span className="connect-label">LET'S EXPLORE ETHIOPIA</span>

            <h3>
              Discover More.
              <br />
              Experience More.
              <br />
              <span>Travel With Us.</span>
            </h3>

            <p>
              Experience the beauty of Ethiopia through its landscapes,
              rich culture, local communities, and unforgettable adventures.
            </p>

            <div className="connect-divider"></div>

            <h4>Connect With Us Online</h4>

            <div className="online-contact-links">
              <a
                href="https://t.me/+Yvu23T2BRo9iNzY0"
                target="_blank"
                rel="noopener noreferrer"
              >
                <span>✈</span>
                Telegram Channel
                <span className="contact-arrow">↗</span>
              </a>

              <a
                href="https://t.me/cometravelergibayetour"
                target="_blank"
                rel="noopener noreferrer"
              >
                <span>✈</span>
                Telegram Group
                <span className="contact-arrow">↗</span>
              </a>
            </div>

            <a
              href="mailto:ergibewondimuethiopian@gmail.com"
              className="contact-main-button"
            >
              Send Us an Email
              <span>↗</span>
            </a>

            <div className="connect-bottom-text">
              <span>ERGIBAYE HABESHA</span>
              <span>TRAVEL • DISCOVER • CONNECT</span>
            </div>

          </div>
        </div>
      </div>
    </section>
  );
}

export default Contact;
