import { useEffect, useMemo, useState } from "react";
import "./Destinations.css";

import historicImage from "../assets/images/historic.jpg";
import mountainImage from "../assets/images/mountain.jpg";
import natureImage from "../assets/images/wildlife.jpg";
import cultureImage from "../assets/images/community.jpg";
import addisImage from "../assets/images/addis.jpg";
import resortImage from "../assets/images/resort.jpg";
import customizedImage from "../assets/images/customized.jpg";

const destinations = [
  {
    id: 1,
    title: "Historic Ethiopia",
    category: "History & Heritage",
    image: historicImage,
    location: "Gondar, Lalibela, Axum",
    description:
      "Discover Ethiopia's remarkable history, ancient civilizations, historic churches, castles, and cultural heritage.",
    places: ["Gondar", "Lalibela", "Axum", "Harar"],
    activities: [
      "Explore historic castles and monuments",
      "Visit ancient churches and heritage sites",
      "Discover Ethiopian history and traditions",
      "Experience local culture and storytelling",
    ],
  },
  {
    id: 2,
    title: "Mountain & Hiking",
    category: "Adventure & Outdoors",
    image: mountainImage,
    location: "Simien Mountains, Entoto, Yerer",
    description:
      "Enjoy outdoor adventures through Ethiopia's beautiful mountains, scenic trails, and breathtaking landscapes.",
    places: ["Simien Mountains", "Entoto", "Mount Yerer"],
    activities: [
      "Mountain hiking and trekking",
      "Nature walks and outdoor exploration",
      "Scenic photography",
      "Guided hiking experiences",
    ],
  },
  {
    id: 3,
    title: "Nature & Wildlife",
    category: "Nature & Wildlife",
    image: natureImage,
    location: "Bale Mountains, Lakes & Forests",
    description:
      "Explore beautiful natural environments, wildlife areas, forests, lakes, and peaceful countryside destinations.",
    places: ["Bale Mountains", "Rift Valley Lakes", "National Parks"],
    activities: [
      "Wildlife and nature observation",
      "Explore forests and lakes",
      "Scenic countryside tours",
      "Eco-tourism experiences",
    ],
  },
  {
    id: 4,
    title: "Culture & Community",
    category: "Culture & Heritage",
    image: cultureImage,
    location: "Local Communities Across Ethiopia",
    description:
      "Connect with local communities and experience Ethiopian traditions, food, coffee ceremonies, crafts, and storytelling.",
    places: ["Local Villages", "Cultural Centers", "Traditional Markets"],
    activities: [
      "Traditional Ethiopian coffee ceremonies",
      "Experience local food and cuisine",
      "Discover traditional crafts",
      "Community interaction and storytelling",
    ],
  },
  {
    id: 5,
    title: "Addis Ababa Experiences",
    category: "City Experiences",
    image: addisImage,
    location: "Addis Ababa",
    description:
      "Discover the capital city through city tours, cultural attractions, viewpoints, art, food, and social experiences.",
    places: ["Entoto", "Unity Park", "National Museum", "Mountainside Viewpoints"],
    activities: [
      "City sightseeing tours",
      "Explore cultural and historical attractions",
      "Visit art spaces and local markets",
      "Experience Ethiopian food and coffee",
    ],
  },
  {
    id: 6,
    title: "Resort & Weekend Escapes",
    category: "Relaxation & Leisure",
    image: resortImage,
    location: "Bishoftu, Kuriftu & Nearby Destinations",
    description:
      "Take a break from everyday life with relaxing weekend trips, lakeside experiences, and leisure destinations.",
    places: ["Bishoftu", "Kuriftu", "Lake Areas"],
    activities: [
      "Weekend getaways",
      "Lakeside relaxation",
      "Group leisure trips",
      "Resort and recreational experiences",
    ],
  },
  {
    id: 7,
    title: "Customized Destinations",
    category: "Personalized Travel",
    image: customizedImage,
    location: "Destinations Based on Your Interests",
    description:
      "We create personalized travel itineraries based on your interests, schedule, group size, and preferred travel style.",
    places: [
      "Your preferred destinations",
      "Individual travel locations",
      "Group travel destinations",
    ],
    activities: [
      "Personalized travel planning",
      "Flexible itineraries",
      "Individual and group experiences",
      "Customized adventure and cultural trips",
    ],
  },
];

const categories = [
  "All Destinations",
  "History & Heritage",
  "Adventure & Outdoors",
  "Nature & Wildlife",
  "Culture & Heritage",
  "City Experiences",
  "Relaxation & Leisure",
  "Personalized Travel",
];

function Destinations() {
  const [activeCategory, setActiveCategory] = useState("All Destinations");
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedDestination, setSelectedDestination] = useState(null);

  const filteredDestinations = useMemo(() => {
    return destinations.filter((destination) => {
      const matchesCategory =
        activeCategory === "All Destinations" ||
        destination.category === activeCategory;

      const searchContent = [
        destination.title,
        destination.category,
        destination.location,
        destination.description,
        ...destination.places,
      ]
        .join(" ")
        .toLowerCase();

      const matchesSearch = searchContent.includes(
        searchTerm.trim().toLowerCase()
      );

      return matchesCategory && matchesSearch;
    });
  }, [activeCategory, searchTerm]);

  useEffect(() => {
    if (!selectedDestination) return;

    const handleEscape = (event) => {
      if (event.key === "Escape") {
        setSelectedDestination(null);
      }
    };

    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", handleEscape);

    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", handleEscape);
    };
  }, [selectedDestination]);

  const resetFilters = () => {
    setActiveCategory("All Destinations");
    setSearchTerm("");
  };

  return (
    <section className="destinations-section" id="destinations">
      <div className="destinations-container">

        {/* Section Heading */}
        <div className="destinations-heading">
          <span className="destinations-subtitle">
            DISCOVER ETHIOPIA
          </span>

          <h2>
            Destinations & <span>Tour Themes</span>
          </h2>

          <p>
            Ethiopia through different lenses. Discover history, culture,
            adventure, nature, and unforgettable travel experiences.
          </p>
        </div>

        {/* Search */}
        <div className="destinations-search">
          <input
            type="text"
            placeholder="Search destinations or experiences..."
            value={searchTerm}
            onChange={(event) => setSearchTerm(event.target.value)}
            aria-label="Search destinations"
          />

          <span className="search-icon">⌕</span>
        </div>

        {/* Category Filters */}
        <div className="destination-filters">
          {categories.map((category) => (
            <button
              key={category}
              type="button"
              className={
                activeCategory === category ? "active" : ""
              }
              onClick={() => setActiveCategory(category)}
            >
              {category}
            </button>
          ))}
        </div>

        {/* Results */}
        <div className="destination-results">
          <p>
            Showing <strong>{filteredDestinations.length}</strong>{" "}
            {filteredDestinations.length === 1
              ? "destination theme"
              : "destination themes"}
          </p>
        </div>

        {/* Destination Cards */}
        <div className="destinations-grid">
          {filteredDestinations.map((destination) => (
            <article className="destination-card" key={destination.id}>
              <div className="destination-image-wrapper">
                <img
                  src={destination.image}
                  alt={destination.title}
                  className="destination-image"
                  loading="lazy"
                />

                <span className="destination-number">
                  0{destination.id}
                </span>

                <span className="destination-category">
                  {destination.category}
                </span>
              </div>

              <div className="destination-content">
                <h3>{destination.title}</h3>

                <p className="destination-location">
                  <span aria-hidden="true">⌖</span>{" "}
                  {destination.location}
                </p>

                <p className="destination-description">
                  {destination.description}
                </p>

                <button
                  type="button"
                  className="destination-explore"
                  onClick={() => setSelectedDestination(destination)}
                >
                  Explore Theme <span>→</span>
                </button>
              </div>
            </article>
          ))}
        </div>

        {/* Empty Search Result */}
        {filteredDestinations.length === 0 && (
          <div className="destination-empty">
            <h3>No destinations found</h3>
            <p>
              Try another search term or choose a different category.
            </p>

            <button type="button" onClick={resetFilters}>
              Reset Filters
            </button>
          </div>
        )}

        {/* Customized Travel CTA */}
        <div className="custom-destination-banner">
          <div>
            <span>YOUR JOURNEY, YOUR WAY</span>
            <h3>Looking for a personalized travel experience?</h3>
            <p>
              Let us create a travel plan that matches your interests,
              schedule, group size, and preferred travel style.
            </p>
          </div>

          <a href="#contact" className="custom-destination-button">
            Plan Your Trip <span>→</span>
          </a>
        </div>
      </div>

      {/* Destination Details Modal */}
      {selectedDestination && (
        <div
          className="destination-modal-overlay"
          onClick={() => setSelectedDestination(null)}
        >
          <div
            className="destination-modal"
            role="dialog"
            aria-modal="true"
            aria-labelledby="destination-modal-title"
            onClick={(event) => event.stopPropagation()}
          >
            <button
              type="button"
              className="destination-modal-close"
              onClick={() => setSelectedDestination(null)}
              aria-label="Close destination details"
            >
              ×
            </button>

            <img
              src={selectedDestination.image}
              alt={selectedDestination.title}
              className="destination-modal-image"
            />

            <div className="destination-modal-content">
              <span>{selectedDestination.category}</span>

              <h2 id="destination-modal-title">
                {selectedDestination.title}
              </h2>

              <p className="destination-location">
                ⌖ {selectedDestination.location}
              </p>

              <p>{selectedDestination.description}</p>

              <h3>Places & Experiences</h3>

              <div className="destination-place-list">
                {selectedDestination.places.map((place) => (
                  <span key={place}>{place}</span>
                ))}
              </div>

              <h3>What You Can Experience</h3>

              <ul>
                {selectedDestination.activities.map((activity) => (
                  <li key={activity}>{activity}</li>
                ))}
              </ul>

              <a href="#contact" className="destination-modal-cta">
                Contact Us to Plan Your Trip →
              </a>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}

export default Destinations;