
import { useEffect, useState } from "react";
import "./TourPackages.css";

const packages = [
  {
    id: 1,
    name: "Explorer Day",
    duration: "1 Day",
    idealFor: "Individuals & Friends",
    category: "Day Trips",
    description:
      "Enjoy a memorable day discovering local destinations, culture, food, and interesting places with a guided experience.",
    elements: [
      "Guided sightseeing",
      "Cultural experiences",
      "Local food discovery",
      "Photography and exploration",
    ],
    label: "Perfect for a short getaway",
  },
  {
    id: 2,
    name: "Weekend Adventure",
    duration: "2 Days / 1 Night",
    idealFor: "Young Groups & Couples",
    category: "Adventure",
    description:
      "Spend an exciting weekend exploring nature, enjoying outdoor activities, and sharing memorable moments.",
    elements: [
      "Hiking and outdoor exploration",
      "Camping experiences",
      "Group games and activities",
      "Music and social experiences",
    ],
    label: "Adventure with friends",
  },
  {
    id: 3,
    name: "Nature Retreat",
    duration: "2 Days / 1 Night",
    idealFor: "Wellness & Social Groups",
    category: "Nature & Relaxation",
    description:
      "Take time to relax and reconnect with nature through peaceful outdoor activities and creative experiences.",
    elements: [
      "Nature walks and trekking",
      "Relaxation and meditation",
      "Painting and creative activities",
      "Traditional coffee experiences",
    ],
    label: "Relax and reconnect",
  },
  {
    id: 4,
    name: "Heritage Journey",
    duration: "4–7 Days",
    idealFor: "Domestic & International Travelers",
    category: "Culture & Heritage",
    description:
      "Discover Ethiopia's rich history, heritage destinations, traditions, and local communities.",
    elements: [
      "Historic destinations",
      "Professional guided tours",
      "Cultural experiences",
      "Local community interaction",
    ],
    label: "Discover Ethiopian heritage",
  },
  {
    id: 5,
    name: "Mountain Expedition",
    duration: "3–7+ Days",
    idealFor: "Adventure Travelers",
    category: "Adventure",
    description:
      "Experience Ethiopia's beautiful mountain landscapes through guided trekking and outdoor adventures.",
    elements: [
      "Mountain trekking",
      "Camping experiences",
      "Scenic landscape exploration",
      "Outdoor group activities",
    ],
    label: "Explore the mountains",
  },
  {
    id: 6,
    name: "Custom Ethiopia",
    duration: "Flexible",
    idealFor: "Families, Institutions & Companies",
    category: "Customized Travel",
    description:
      "Create a personalized Ethiopian travel experience based on your interests, schedule, group size, and preferred travel style.",
    elements: [
      "Personalized itineraries",
      "Transport arrangements",
      "Accommodation planning",
      "Customized activities",
    ],
    label: "Designed around you",
  },
];

const filters = [
  "All Packages",
  "Day Trips",
  "Adventure",
  "Nature & Relaxation",
  "Culture & Heritage",
  "Customized Travel",
];

function TourPackages() {
  const [activeFilter, setActiveFilter] = useState("All Packages");
  const [selectedPackage, setSelectedPackage] = useState(null);

  const filteredPackages =
    activeFilter === "All Packages"
      ? packages
      : packages.filter((item) => item.category === activeFilter);

  useEffect(() => {
    if (!selectedPackage) return;

    const handleEscape = (event) => {
      if (event.key === "Escape") {
        setSelectedPackage(null);
      }
    };

    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", handleEscape);

    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", handleEscape);
    };
  }, [selectedPackage]);

  return (
    <section className="tour-packages-section" id="packages">
      <div className="tour-packages-container">

        {/* Heading */}
        <div className="packages-heading">
          <span>SAMPLE TOUR PACKAGES</span>

          <h2>
            Find Your Perfect <span>Journey</span>
          </h2>

          <p>
            Flexible travel packages designed for different travelers.
            Whether you are looking for a day trip, an outdoor adventure,
            a cultural journey, or a personalized experience, we have
            something for you.
          </p>
        </div>

        {/* Filters */}
        <div className="packages-filters">
          {filters.map((filter) => (
            <button
              key={filter}
              type="button"
              className={activeFilter === filter ? "active" : ""}
              onClick={() => setActiveFilter(filter)}
            >
              {filter}
            </button>
          ))}
        </div>

        {/* Package Count */}
        <div className="packages-count">
          Showing <strong>{filteredPackages.length}</strong> packages
        </div>

        {/* Package Cards */}
        <div className="packages-grid">
          {filteredPackages.map((item, index) => (
            <article className="package-card" key={item.id}>
              <div className="package-card-top">
                <span className="package-number">
                  PACKAGE 0{item.id}
                </span>

                <span className="package-category">
                  {item.category}
                </span>
              </div>

              <div className="package-card-content">
                <h3>{item.name}</h3>

                <p className="package-label">{item.label}</p>

                <div className="package-info">
                  <div>
                    <span className="package-info-label">
                      DURATION
                    </span>
                    <strong>{item.duration}</strong>
                  </div>

                  <div>
                    <span className="package-info-label">
                      IDEAL FOR
                    </span>
                    <strong>{item.idealFor}</strong>
                  </div>
                </div>

                <p className="package-description">
                  {item.description}
                </p>

                <div className="package-elements">
                  <h4>Key Experiences</h4>

                  <ul>
                    {item.elements.slice(0, 3).map((element) => (
                      <li key={element}>{element}</li>
                    ))}
                  </ul>
                </div>

                <button
                  type="button"
                  className="package-details-button"
                  onClick={() => setSelectedPackage(item)}
                >
                  View Package Details <span>→</span>
                </button>
              </div>
            </article>
          ))}
        </div>

        {/* Package Design Principles */}
        <div className="package-principles">
          <div className="principles-heading">
            <span>OUR APPROACH</span>
            <h3>Travel Designed Around You</h3>
            <p>
              Every journey is planned with flexibility, transparency,
              and clear communication.
            </p>
          </div>

          <div className="principles-grid">
            <div className="principle-item">
              <span className="principle-icon">✓</span>
              <h4>Clear Package Details</h4>
              <p>
                Understand what is included and excluded before booking.
              </p>
            </div>

            <div className="principle-item">
              <span className="principle-icon">◇</span>
              <h4>Transparent Pricing</h4>
              <p>
                Pricing based on group size and selected service level.
              </p>
            </div>

            <div className="principle-item">
              <span className="principle-icon">✦</span>
              <h4>Flexible Experiences</h4>
              <p>
                Optional Regular, VIP, and VVIP experiences when available.
              </p>
            </div>

            <div className="principle-item">
              <span className="principle-icon">◎</span>
              <h4>Personalized Planning</h4>
              <p>
                Packages adapted for individuals, families, and groups.
              </p>
            </div>

            <div className="principle-item">
              <span className="principle-icon">↗</span>
              <h4>Pre-Trip Communication</h4>
              <p>
                Clear meeting points, travel requirements, and trip briefings.
              </p>
            </div>

            <div className="principle-item">
              <span className="principle-icon">♡</span>
              <h4>Tailor-Made Options</h4>
              <p>
                Travel experiences shaped around your preferences.
              </p>
            </div>
          </div>
        </div>

        {/* Bottom CTA */}
        <div className="packages-cta">
          <div>
            <span>START YOUR NEXT ADVENTURE</span>
            <h3>Can't find the package you are looking for?</h3>
            <p>
              Tell us what you have in mind. We can create a journey
              that matches your needs.
            </p>
          </div>

          <a href="#contact">
            Customize Your Trip <span>→</span>
          </a>
        </div>
      </div>

      {/* Package Details Modal */}
      {selectedPackage && (
        <div
          className="package-modal-overlay"
          onClick={() => setSelectedPackage(null)}
        >
          <div
            className="package-modal"
            role="dialog"
            aria-modal="true"
            aria-labelledby="package-modal-title"
            onClick={(event) => event.stopPropagation()}
          >
            <button
              type="button"
              className="package-modal-close"
              onClick={() => setSelectedPackage(null)}
              aria-label="Close package details"
            >
              ×
            </button>

            <span>{selectedPackage.category}</span>

            <h2 id="package-modal-title">
              {selectedPackage.name}
            </h2>

            <div className="package-modal-info">
              <p>
                <strong>Duration:</strong> {selectedPackage.duration}
              </p>

              <p>
                <strong>Ideal for:</strong> {selectedPackage.idealFor}
              </p>
            </div>

            <p className="package-modal-description">
              {selectedPackage.description}
            </p>

            <h3>Package Experiences</h3>

            <ul>
              {selectedPackage.elements.map((element) => (
                <li key={element}>{element}</li>
              ))}
            </ul>

            <p className="package-pricing-note">
              Final pricing and package inclusions will be provided
              based on your selected destination, group size, and
              preferred service level.
            </p>

            <a href="#contact" className="package-modal-contact">
              Contact Us About This Package →
            </a>
          </div>
        </div>
      )}
    </section>
  );
}

export default TourPackages;
