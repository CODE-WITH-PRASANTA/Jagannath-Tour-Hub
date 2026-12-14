import React, { useState } from "react";
import { Helmet } from "react-helmet-async";

import {
  FaPrayingHands,
  FaUmbrellaBeach,
  FaWater,
  FaTree,
  FaTheaterMasks,
  FaPlay,
  FaArrowRight,
} from "react-icons/fa";

import "./WhatWeDo.css";

import templeImage from "../../assets/odisha.webp";
import beachImage from "../../assets/beaches.png";
import chilikaImage from "../../assets/chilika.png";
import wildlifeImage from "../../assets/nature.png";
import cultureImage from "../../assets/culture.png";

const YOUTUBE_URL =
  "https://www.youtube.com/watch?v=aQGK2x-T0hs&list=RDaQGK2x-T0hs&start_radio=1";

const WhatWeDo = () => {
  const activities = [
    {
      id: 1,
      name: "Temples & Pilgrimage",
      icon: <FaPrayingHands />,
      image: templeImage,
      title: "Discover Puri's Sacred Dham & Odisha Temples",
      description:
        "Begin your spiritual journey in Puri with Shree Jagannath Temple darshan and explore iconic heritage shrines across Odisha. Jagannath Tour & Hub plans comfortable pilgrimage routes, local darshan guidance, and convenient stays.",
      features: [
        "Shree Jagannath Temple, Puri",
        "Lingaraj Temple, Bhubaneswar",
        "Mukteswar & Rajarani Temples",
        "Pilgrimage & Heritage Tours",
      ],
    },
    {
      id: 2,
      name: "Beaches & Coastal Tours",
      icon: <FaUmbrellaBeach />,
      image: beachImage,
      title: "Experience Puri Beach & Odisha's Coastline",
      description:
        "Enjoy golden sunrises along Puri Beach, serene coastal drives toward Konark and Chandrabhaga, and relaxing ocean breezes along the Bay of Bengal.",
      features: [
        "Puri Golden Beach",
        "Chandrabhaga & Konark Coast",
        "Coastal Sightseeing",
        "Sunrise & Sunset Views",
      ],
    },
    {
      id: 3,
      name: "Chilika Lake",
      icon: <FaWater />,
      image: chilikaImage,
      title: "Explore Chilika Lake Near Puri",
      description:
        "Take a scenic boat ride across Chilika Lake near Puri to spot migratory birds, visit Kalijai Temple, and enjoy peaceful lagoon waters and coastal islands.",
      features: [
        "Chilika Lake Boat Trips",
        "Kalijai & Satapada Routes",
        "Bird Watching",
        "Lagoon & Island Views",
      ],
    },
    {
      id: 4,
      name: "Nature & Wildlife",
      icon: <FaTree />,
      image: wildlifeImage,
      title: "Discover Odisha Forests, Hills & Wildlife",
      description:
        "Pair your Puri getaway with nature and wildlife escapes across Odisha—from mangrove creeks and sanctuaries to lush hills, waterfalls, and eco-friendly trails.",
      features: [
        "Bhitarkanika & Mangroves",
        "Similipal & Highland Trails",
        "Wildlife & Nature Walks",
        "Eco & Hill Getaways",
      ],
    },
    {
      id: 5,
      name: "Culture & Festivals",
      icon: <FaTheaterMasks />,
      image: cultureImage,
      title: "Celebrate Puri & Odisha Culture and Festivals",
      description:
        "Immerse yourself in the living traditions of Puri and Odisha—from Rath Yatra fervor and Odissi dance to Pipili applique crafts and traditional Odia hospitality.",
      features: [
        "Rath Yatra & Temple Festivals",
        "Odissi Dance & Classical Art",
        "Pipili Applique & Crafts",
        "Traditional Odia Cuisine",
      ],
    },
  ];

  const [activeActivity, setActiveActivity] = useState(0);
  const currentActivity = activities[activeActivity];

  const businessSchema = {
    "@context": "https://schema.org",
    "@type": "TravelAgency",
    name: "Jagannath Tour & Hub",
    description:
      "Jagannath Tour & Hub is a Puri-based tour and travel agency offering Puri tour packages, pilgrimage tours, beach stays, car rentals, and customized Odisha travel experiences.",
    telephone: ["+91-9668892441", "+91-9556355446"],
    address: {
      "@type": "PostalAddress",
      addressLocality: "Puri",
      addressRegion: "Odisha",
      addressCountry: "IN",
    },
    areaServed: [
      { "@type": "City", name: "Puri" },
      { "@type": "City", name: "Konark" },
      { "@type": "City", name: "Bhubaneswar" },
      { "@type": "State", name: "Odisha" },
    ],
    knowsAbout: [
      "Puri Tourism",
      "Puri Tour Packages",
      "Odisha Tour Packages",
      "Jagannath Temple Puri",
      "Konark Tours",
      "Chilika Lake Tours",
      "Pilgrimage Tours",
      "Beach Tours",
    ],
  };

  const webPageSchema = {
    "@context": "https://schema.org",
    "@type": "WebPage",
    name: "Puri & Odisha Tour Experiences | Jagannath Tour & Hub",
    description:
      "Explore Puri temples, beaches, Chilika Lake, wildlife, and culture with Jagannath Tour & Hub.",
    about: {
      "@type": "TouristDestination",
      name: "Puri, Odisha",
    },
    publisher: {
      "@type": "TravelAgency",
      name: "Jagannath Tour & Hub",
    },
  };

  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: [
      {
        "@type": "Question",
        name: "What are the best places to visit around Puri and Odisha?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "Top highlights include Shree Jagannath Temple and Puri Beach in Puri, Konark Sun Temple, Chilika Lake, Bhubaneswar heritage temples, Bhitarkanika, and Similipal.",
        },
      },
      {
        "@type": "Question",
        name: "What tour experiences does Jagannath Tour & Hub offer?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "Jagannath Tour & Hub offers Puri pilgrimage packages, coastal and beach tours, Chilika boating trips, cultural tours, hotel stays, and cab rentals.",
        },
      },
    ],
  };

  return (
    <>
      <Helmet>
        <title>
          Puri &amp; Odisha Tour Experiences | Jagannath Tour &amp; Hub
        </title>

        <meta
          name="description"
          content="Explore Puri and Odisha with Jagannath Tour & Hub. Discover Shree Jagannath Temple, Puri Beach, Konark, Chilika Lake, wildlife, culture, and custom tour packages."
        />

        <meta
          name="keywords"
          content="Jagannath Tour & Hub, Puri tour packages, Puri travel agency, Odisha tour packages, Konark tour, Chilika Lake tour, Puri beach tour, Odisha pilgrimage tour"
        />

        <meta name="author" content="Jagannath Tour & Hub" />
        <meta name="robots" content="index, follow, max-image-preview:large" />
        <meta name="googlebot" content="index, follow, max-image-preview:large" />
        <meta httpEquiv="content-language" content="en-IN" />
        <meta name="theme-color" content="#0b2154" />

        <link
          rel="canonical"
          href="https://www.jagannathtourhub.com/what-we-do"
        />

        <meta property="og:type" content="website" />
        <meta
          property="og:title"
          content="Puri &amp; Odisha Tour Experiences | Jagannath Tour &amp; Hub"
        />
        <meta
          property="og:description"
          content="Explore Puri temples, beaches, Chilika Lake, wildlife, and culture with Jagannath Tour &amp; Hub."
        />
        <meta
          property="og:url"
          content="https://www.jagannathtourhub.com/what-we-do"
        />
        <meta property="og:site_name" content="Jagannath Tour &amp; Hub" />
        <meta property="og:locale" content="en_IN" />

        <meta name="twitter:card" content="summary_large_image" />
        <meta
          name="twitter:title"
          content="Explore Puri &amp; Odisha | Jagannath Tour &amp; Hub"
        />
        <meta
          name="twitter:description"
          content="Explore Puri temples, beaches, Chilika Lake, wildlife, and culture with Jagannath Tour &amp; Hub."
        />

        <script type="application/ld+json">
          {JSON.stringify(businessSchema)}
        </script>
        <script type="application/ld+json">
          {JSON.stringify(webPageSchema)}
        </script>
        <script type="application/ld+json">
          {JSON.stringify(faqSchema)}
        </script>
      </Helmet>

      <section className="WhatWeDo" aria-labelledby="what-we-do-heading">
        <div className="WhatWeDo__container">
          {/* IMAGE SIDE */}
          <div className="WhatWeDo__image-side">
            <div className="WhatWeDo__image-wrapper">
              <img
                key={currentActivity.id}
                src={currentActivity.image}
                alt={`${currentActivity.name} in Puri & Odisha - Jagannath Tour & Hub`}
                className="WhatWeDo__main-image"
                width="640"
                height="640"
                sizes="(max-width: 1100px) 100vw, 40vw"
                loading={activeActivity === 0 ? "eager" : "lazy"}
                fetchPriority={activeActivity === 0 ? "high" : "auto"}
                decoding="async"
              />
              <div className="WhatWeDo__image-overlay" aria-hidden="true" />
            </div>
          </div>

          {/* CONTENT SIDE */}
          <div className="WhatWeDo__content">
            <div className="WhatWeDo__content-inner">
              <div className="WhatWeDo__label">
                <span>Jagannath Tour &amp; Hub • Puri Guide</span>
              </div>

              <h2 id="what-we-do-heading" className="WhatWeDo__heading">
                Explore Puri, Travel Odisha &amp; <span>Create Memories</span>
              </h2>

              <p className="WhatWeDo__intro">
                Puri and Odisha bring together sacred temple heritage, golden
                beaches, serene coastal lagoons, lush forests, and timeless
                festivals. From Shree Jagannath Dham in Puri to Konark and
                Chilika Lake, every route holds a distinct story.
              </p>

              <p className="WhatWeDo__intro">
                <strong>Jagannath Tour &amp; Hub</strong> curates seamless
                pilgrimage, coastal, wildlife, and cultural experiences across
                Puri and Odisha with trusted stays and reliable transport.
              </p>

              <div className="WhatWeDo__activity-area">
                <div
                  className="WhatWeDo__categories"
                  role="tablist"
                  aria-label="Puri and Odisha travel experiences"
                >
                  {activities.map((activity, index) => (
                    <button
                      key={activity.id}
                      type="button"
                      role="tab"
                      aria-selected={activeActivity === index}
                      aria-controls={`odisha-activity-${activity.id}`}
                      className={`WhatWeDo__category ${
                        activeActivity === index
                          ? "WhatWeDo__category--active"
                          : ""
                      }`}
                      onClick={() => setActiveActivity(index)}
                    >
                      <span
                        className="WhatWeDo__category-icon"
                        aria-hidden="true"
                      >
                        {activity.icon}
                      </span>

                      <span className="WhatWeDo__category-name">
                        {activity.name}
                      </span>
                    </button>
                  ))}
                </div>

                <div
                  id={`odisha-activity-${currentActivity.id}`}
                  className="WhatWeDo__details"
                  role="tabpanel"
                  aria-label={`${currentActivity.name} details`}
                  key={currentActivity.id}
                >
                  <h3 className="WhatWeDo__details-title">
                    {currentActivity.title}
                  </h3>

                  <p className="WhatWeDo__details-description">
                    {currentActivity.description}
                  </p>

                  <div className="WhatWeDo__features">
                    {currentActivity.features.map((feature, index) => (
                      <div
                        className="WhatWeDo__feature"
                        key={`${currentActivity.id}-${index}`}
                      >
                        <span
                          className="WhatWeDo__feature-dot"
                          aria-hidden="true"
                        />
                        <span className="WhatWeDo__feature-text">
                          {feature}
                        </span>
                      </div>
                    ))}
                  </div>

                  <div className="WhatWeDo__actions">
                    <a href="/tours" className="WhatWeDo__availability-button">
                      <span>Explore Puri &amp; Odisha Tours</span>
                      <FaArrowRight aria-hidden="true" />
                    </a>

                    <a
                      href={YOUTUBE_URL}
                      className="WhatWeDo__watch-button"
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label="Watch Puri and Odisha travel video on YouTube"
                    >
                      <span className="WhatWeDo__play-icon" aria-hidden="true">
                        <FaPlay />
                      </span>
                      <span className="WhatWeDo__watch-text">Watch Video</span>
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
};

export default WhatWeDo;