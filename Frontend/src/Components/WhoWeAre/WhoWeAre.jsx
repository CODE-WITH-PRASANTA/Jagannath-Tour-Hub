import React, { useEffect, useRef, useState } from "react";
import {
  FaGlobeAmericas,
  FaTags,
  FaCalendarAlt,
  FaUserTie,
  FaHeadset,
  FaClock,
} from "react-icons/fa";

import "./WhoWeAre.css";

const WhoWeAre = () => {
  const sectionRef = useRef(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          observer.disconnect();
        }
      },
      {
        threshold: 0.15,
      }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => observer.disconnect();
  }, []);

  const cards = [
    {
      id: 1,
      title: "Puri & Odisha Circuits",
      description:
        "Explore Puri, Konark, Chilika Lake, and scenic destinations across Odisha with thoughtfully planned tour packages and travel services.",
      icon: <FaGlobeAmericas />,
      color: "navy",
    },
    {
      id: 2,
      title: "Transparent & Fair Pricing",
      description:
        "Choose value-for-money Puri cab and tour packages with clear pricing designed for families, couples, and groups.",
      icon: <FaTags />,
      color: "gold",
    },
    {
      id: 3,
      title: "Easy & Fast Booking",
      description:
        "Book Puri stays, temple tours, coastal sightseeing, and cabs conveniently with our experienced travel team.",
      icon: <FaCalendarAlt />,
      color: "terracotta",
    },
    {
      id: 4,
      title: "Experienced Local Team",
      description:
        "Our Puri and Odisha travel specialists help you plan comfortable journeys, pilgrimage tours, and custom holidays.",
      icon: <FaUserTie />,
      color: "saffron",
    },
    {
      id: 5,
      title: "Dedicated Yatra Support",
      description:
        "Get reliable assistance before and during your trip from Jagannath Tour & Hub across Puri and Odisha.",
      icon: <FaHeadset />,
      color: "ocean",
    },
    {
      id: 6,
      title: "Flexible Travel Plans",
      description:
        "Customize your Puri itinerary, darshan timing, hotels, and sightseeing stops around your travel preferences.",
      icon: <FaClock />,
      color: "amber",
    },
  ];

  return (
    <section
      ref={sectionRef}
      className={`WhoWeAre ${isVisible ? "WhoWeAre--visible" : ""}`}
      aria-labelledby="why-jagannath-tour-hub-title"
    >
      <div className="WhoWeAre__container">
        {/* Heading */}
        <div className="WhoWeAre__heading-area">
          <div className="WhoWeAre__label">
            <span>Jagannath Tour &amp; Hub</span>
          </div>

          <h2
            id="why-jagannath-tour-hub-title"
            className="WhoWeAre__title"
          >
            Why Choose <span>Jagannath Tour &amp; Hub</span> in Puri?
          </h2>

          <p className="WhoWeAre__intro">
            <strong>Jagannath Tour &amp; Hub</strong> is a trusted Puri-based tour
            and travel agency offering carefully planned pilgrimage and coastal
            tour packages, comfortable stays, and reliable cabs across Puri and
            Odisha so you can explore Puri, travel Odisha, and create lasting
            memories.
          </p>
        </div>

        {/* Service Cards */}
        <div className="WhoWeAre__grid">
          {cards.map((card, index) => (
            <article
              key={card.id}
              className={`WhoWeAre__card WhoWeAre__card--${card.color}`}
              style={{
                "--WhoWeAre-delay": `${index * 0.08}s`,
              }}
            >
              <div className="WhoWeAre__icon-wrapper">
                <div className="WhoWeAre__icon">{card.icon}</div>
              </div>

              <div className="WhoWeAre__card-content">
                <h3 className="WhoWeAre__card-title">{card.title}</h3>
                <p className="WhoWeAre__card-description">{card.description}</p>
              </div>
            </article>
          ))}
        </div>

        {/* Business Information */}
        <div className="WhoWeAre__business-info">
          <h3>Jagannath Tour &amp; Hub – Puri &amp; Odisha Travel Desk</h3>

          <p>
            Looking for a reliable{" "}
            <strong>tour and travel agency in Puri, Odisha</strong>?{" "}
            <strong>Jagannath Tour &amp; Hub</strong> provides Puri temple tour
            packages, beach stays, cab rentals, and customized Odisha itineraries.
          </p>

          <p>
            <strong>Hub Focus:</strong> Puri • Konark • Chilika Lake • Odisha
          </p>

          <p>
            <strong>Contact:</strong>{" "}
            <a href="tel:+919668892441">+91 96688 52453</a>
            {" | "}
            <a href="tel:+919556355446">+91 96663 54585</a>
          </p>
        </div>
      </div>
    </section>
  );
};

export default WhoWeAre;