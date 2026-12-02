
import { useEffect, useMemo, useState } from "react";
import "./Services.css";

// Local service images
import hikingImage from "../assets/images/hiking.jpg";
import campingImage from "../assets/images/camping.jpg";
import cultureImage from "../assets/images/culture.jpg";
import natureImage from "../assets/images/nature.jpg";
import creativeImage from "../assets/images/creative.jpg";
import coffeeImage from "../assets/images/coffee.jpg";
import corporateImage from "../assets/images/corporate.jpg";
import customizedImage from "../assets/images/customized.jpg";

// Services data
const services = [
  {
    id: 1,
    number: "01",
    title: "Hiking & Trekking",
    category: "Outdoor Adventures",
    shortDescription:
      "Discover breathtaking landscapes through guided hikes, mountain adventures and unforgettable outdoor journeys.",
    image: hikingImage,
    activities: [
      "Day hikes",
      "Mountain adventures",
      "Nature walks",
      "Trekking programs",
      "Guided outdoor experiences",
    ],
  },
  {
    id: 2,
    number: "02",
    title: "Adventure & Camping",
    category: "Outdoor Adventures",
    shortDescription:
      "Escape the ordinary with outdoor camping, weekend adventures and peaceful nature-based experiences.",
    image: campingImage,
    activities: [
      "Overnight camping",
      "Weekend outdoor escapes",
      "Camping events",
      "Nature-based retreats",
      "Outdoor recreation",
    ],
  },
  {
    id: 3,
    number: "03",
    title: "Cultural & Historical Tours",
    category: "Culture & Heritage",
    shortDescription:
      "Explore Ethiopia's rich heritage, historical destinations, traditions and authentic local community experiences.",
    image: cultureImage,
    activities: [
      "Heritage destinations",
      "Historical tours",
      "Local community experiences",
      "Ethiopian traditions",
      "Cultural storytelling",
      "Food and lifestyle experiences",
    ],
  },
  {
    id: 4,
    number: "04",
    title: "Nature & Wildlife",
    category: "Outdoor Adventures",
    shortDescription:
      "Connect with nature through beautiful landscapes, forests, lakes and responsible outdoor tourism.",
    image: natureImage,
    activities: [
      "Mountains and landscapes",
      "Forests and lakes",
      "Wildlife destinations",
      "Eco-experiences",
      "Hidden natural destinations",
      "Responsible outdoor tourism",
    ],
  },
  {
    id: 5,
    number: "05",
    title: "Creative Tourism",
    category: "Culture & Heritage",
    shortDescription:
      "Experience creativity through art, painting, music, cultural performances and interactive activities.",
    image: creativeImage,
    activities: [
      "Painting and art experiences",
      "Creative workshops",
      "Music and acoustic experiences",
      "Cultural performances",
      "Interactive activities",
    ],
  },
  {
    id: 6,
    number: "06",
    title: "Food & Cultural Experiences",
    category: "Culture & Heritage",
    shortDescription:
      "Discover Ethiopian culture through traditional food, coffee ceremonies, cooking and authentic flavors.",
    image: coffeeImage,
    activities: [
      "Ethiopian coffee ceremonies",
      "Cooking experiences",
      "Food tasting",
      "Traditional cuisine",
      "Cultural storytelling",
    ],
  },
  {
    id: 7,
    number: "07",
    title: "Corporate & Team Experiences",
    category: "Groups & Organizations",
    shortDescription:
      "Create meaningful connections through outdoor team building, corporate retreats and customized group activities.",
    image: corporateImage,
    activities: [
      "Team-building trips",
      "Corporate retreats",
      "Networking programs",
      "Outdoor group activities",
      "Customized institutional experiences",
    ],
  },
  {
    id: 8,
    number: "08",
    title: "Customized Travel",
    category: "Personalized Journeys",
    shortDescription:
      "Every traveler is different. Enjoy personalized itineraries designed around your interests, needs and travel goals.",
    image: customizedImage,
    activities: [
      "Individual travel",
      "Couples' journeys",
      "Family adventures",
      "Friends and group trips",
      "Institutional travel",
      "Corporate organizations",
      "International visitors",
    ],
  },
];

// Service categories
const filters = [
  "All Services",
  "Outdoor Adventures",
  "Culture & Heritage",
  "Groups & Organizations",
  "Personalized Journeys",
];

function Services() {
  const [activeFilter, setActiveFilter] = useState("All Services");
  const [selectedService, setSelectedService] = useState(null);
  const [searchTerm, setSearchTerm] = useState("");
  const [sortOrder, setSortOrder] = useState("default");

  // Filter, search and sort services
  const filteredServices = useMemo(() => {
    let result = services.filter((service) => {
      const matchesCategory =
        activeFilter === "All Services" ||
        service.category === activeFilter;

      const searchText = searchTerm.toLowerCase().trim();

      const matchesSearch =
        service.title.toLowerCase().includes(searchText) ||
        service.category.toLowerCase().includes(searchText) ||
        service.shortDescription.toLowerCase().includes(searchText) ||
        service.activities.some((activity) =>
          activity.toLowerCase().includes(searchText)
        );

      return matchesCategory && matchesSearch;
    });

    if (sortOrder === "az") {
      result.sort((a, b) => a.title.localeCompare(b.title));
    } else if (sortOrder === "za") {
      result.sort((a, b) => b.title.localeCompare(a.title));
    } else {
      result.sort((a, b) => a.id - b.id);
    }

    return result;
  }, [activeFilter, searchTerm, sortOrder]);

  // Close modal with Escape and prevent background scrolling
  useEffect(() => {
    if (!selectedService) return;

    const handleEscape = (event) => {
      if (event.key === "Escape") {
        setSelectedService(null);
      }
    };

    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", handleEscape);

    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", handleEscape);
    };
  }, [selectedService]);

  // Reset filters and search
  const resetServices = () => {
    setActiveFilter("All Services");
    setSearchTerm("");
    setSortOrder("default");
  };

  return (
    <section className="services-section" id="services">
      <div className="services-container">

        {/* SECTION HEADER */}
        <div className="services-header">
          <span className="services-subtitle">
            DISCOVER WHAT WE OFFER
          </span>

          <h2>
            Experiences Beyond
            <span> Travel</span>
          </h2>

          <p>
            From breathtaking outdoor adventures to rich cultural
            experiences, we create meaningful journeys that bring
            people closer to nature, culture and unforgettable memories.
          </p>

          <div className="services-decoration">
            <span></span>
            <span></span>
            <span></span>
          </div>
        </div>

        {/* CATEGORY FILTERS */}
        <div className="service-filters">
          {filters.map((filter) => (
            <button
              key={filter}
              type="button"
              className={
                activeFilter === filter ? "active" : ""
              }
              onClick={() => setActiveFilter(filter)}
              aria-pressed={activeFilter === filter}
            >
              {filter}
            </button>
          ))}
        </div>

        {/* SEARCH AND SORT */}
        <div className="services-toolbar">
          <div className="services-search">
            <span className="search-icon" aria-hidden="true">
              ⌕
            </span>

            <input
              type="search"
              placeholder="Search experiences..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              aria-label="Search services"
            />

            {searchTerm && (
              <button
                type="button"
                className="clear-search"
                onClick={() => setSearchTerm("")}
                aria-label="Clear search"
              >
                ×
              </button>
            )}
          </div>

          <div className="services-sort">
            <label htmlFor="service-sort">Sort by:</label>

            <select
              id="service-sort"
              value={sortOrder}
              onChange={(e) => setSortOrder(e.target.value)}
            >
              <option value="default">Default</option>
              <option value="az">Name: A to Z</option>
              <option value="za">Name: Z to A</option>
            </select>
          </div>
        </div>

        {/* RESULT COUNT */}
        <div className="services-result">
          <p>
            Showing <strong>{filteredServices.length}</strong> of{" "}
            <strong>{services.length}</strong> experiences
          </p>
        </div>

        {/* SERVICE CARDS */}
        {filteredServices.length > 0 ? (
          <div className="services-grid">
            {filteredServices.map((service) => (
              <article
                className="service-card"
                key={service.id}
              >
                <div className="service-image">
                  <img
                    src={service.image}
                    alt={service.title}
                    loading="lazy"
                  />

                  <span className="service-number">
                    {service.number}
                  </span>

                  <span className="service-category">
                    {service.category}
                  </span>

                  <div className="service-image-overlay"></div>
                </div>

                <div className="service-content">
                  <h3>{service.title}</h3>

                  <p>{service.shortDescription}</p>

                  <div className="service-card-footer">
                    <span className="activity-count">
                      {service.activities.length} activities
                    </span>

                    <button
                      type="button"
                      className="service-link"
                      onClick={() => setSelectedService(service)}
                    >
                      Explore Service
                      <span>→</span>
                    </button>
                  </div>
                </div>
              </article>
            ))}
          </div>
        ) : (
          /* EMPTY SEARCH RESULT */
          <div className="services-empty">
            <span className="empty-icon">⌕</span>
            <h3>No Experiences Found</h3>
            <p>
              We couldn't find any services matching your search.
              Try another keyword or category.
            </p>

            <button
              type="button"
              onClick={resetServices}
              className="reset-services-btn"
            >
              View All Services
            </button>
          </div>
        )}

        {/* BOTTOM CALL TO ACTION */}
        <div className="services-cta">
          <div className="services-cta-content">
            <span>YOUR NEXT ADVENTURE STARTS HERE</span>

            <h3>
              Let's Create Your Next
              Unforgettable Experience.
            </h3>

            <p>
              Tell us what you love, and let's plan a journey
              worth remembering.
            </p>
          </div>

          <a href="#contact" className="services-cta-btn">
            Plan Your Journey <span>→</span>
          </a>
        </div>
      </div>

      {/* SERVICE DETAILS MODAL */}
      {selectedService && (
        <div
          className="service-modal-overlay"
          onClick={() => setSelectedService(null)}
        >
          <div
            className="service-modal"
            onClick={(e) => e.stopPropagation()}
            role="dialog"
            aria-modal="true"
            aria-labelledby="service-modal-title"
          >
            <button
              type="button"
              className="modal-close"
              onClick={() => setSelectedService(null)}
              aria-label="Close service details"
            >
              ×
            </button>

            <div className="modal-image-wrapper">
              <img
                src={selectedService.image}
                alt={selectedService.title}
                className="modal-image"
              />

              <span className="modal-image-label">
                {selectedService.category}
              </span>
            </div>

            <div className="modal-content">
              <span className="services-subtitle">
                EXPERIENCE {selectedService.number}
              </span>

              <h2 id="service-modal-title">
                {selectedService.title}
              </h2>

              <p className="modal-description">
                {selectedService.shortDescription}
              </p>

              <div className="modal-divider"></div>

              <h4>What We Offer</h4>

              <ul>
                {selectedService.activities.map(
                  (activity, index) => (
                    <li key={index}>
                      <span>✓</span>
                      {activity}
                    </li>
                  )
                )}
              </ul>

              <a
                href="#contact"
                className="services-cta-btn modal-inquiry-btn"
                onClick={() => setSelectedService(null)}
              >
                Make an Inquiry <span>→</span>
              </a>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}

export default Services;
