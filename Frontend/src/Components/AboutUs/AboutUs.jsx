import React from "react";
import {
  FaBriefcaseMedical,
  FaUserTie,
  FaUsers,
  FaGlobeAmericas,
  FaPlay,
  FaArrowRight,
  FaStar,
} from "react-icons/fa";

import "./AboutUs.css";

import mainImg from "../../assets/About.webp";
import brushImg from "../../assets/img-1.webp";
import planeVector from "../../assets/plane-vector.webp";

const features = [
  {
    id: 1,
    title: (
      <>
        Safety First
        <br />
        Always
      </>
    ),
    icon: <FaBriefcaseMedical />,
    type: "navy",
  },
  {
    id: 2,
    title: (
      <>
        Trusted Puri
        <br />
        Travel Guide
      </>
    ),
    icon: <FaUserTie />,
    type: "gold",
  },
  {
    id: 3,
    title: (
      <>
        Local Temple &amp;
        <br />
        Tour Expertise
      </>
    ),
    icon: <FaUsers />,
    type: "gold",
  },
  {
    id: 4,
    title: (
      <>
        Puri &amp; Odisha
        <br />
        Circuits
      </>
    ),
    icon: <FaGlobeAmericas />,
    type: "navy",
  },
];

const AboutUs = () => {
  return (
    <section className="AboutUs">
      <div className="AboutUs__background-shape AboutUs__background-shape--one" />
      <div className="AboutUs__background-shape AboutUs__background-shape--two" />
      <div className="AboutUs__grain" />

      <div className="AboutUs__container">
        {/* left side - text content */}
        <div className="AboutUs__content">
          <div className="AboutUs__label">
            <span className="AboutUs__label-dot" />
            <span>About Jagannath Tour &amp; Hub</span>
          </div>

          <h1 className="AboutUs__heading">
            Trusted Tour &amp; Travel Agency in <span>Puri, Odisha</span>
          </h1>

          <p className="AboutUs__description">
            <strong>Jagannath Tour &amp; Hub</strong> is a trusted{" "}
            <strong>Puri tour and travel agency</strong> offering handpicked
            pilgrimage and coastal packages for families, couples, and group
            travellers. From Shree Jagannath Temple darshan and Puri Golden
            Beach stays to Konark, Chilika, and custom Odisha circuits, our team
            plans every detail with care so you can explore Puri, travel Odisha,
            and create lasting memories.
          </p>

          <div className="AboutUs__features">
            {features.map((feature) => (
              <div
                key={feature.id}
                className={`AboutUs__feature-card AboutUs__feature-card--${feature.type}`}
              >
                <div className="AboutUs__feature-icon">{feature.icon}</div>
                <div className="AboutUs__feature-text">{feature.title}</div>
              </div>
            ))}
          </div>

          <div className="AboutUs__actions">
            <button type="button" className="AboutUs__find-button">
              <span>Explore Packages</span>
              <FaArrowRight className="AboutUs__find-arrow" />
            </button>

            <button type="button" className="AboutUs__watch-button">
              <span className="AboutUs__play-circle">
                <span className="AboutUs__play-pulse" />
                <FaPlay />
              </span>
              <span className="AboutUs__watch-text">Watch Puri Tour</span>
            </button>
          </div>
        </div>

        {/* right side - image + floating cards */}
        <div className="AboutUs__visual">
          <img src={planeVector} alt="" className="AboutUs__plane" />

          <div className="AboutUs__orbit AboutUs__orbit--one" />
          <div className="AboutUs__orbit AboutUs__orbit--two" />

          <div className="AboutUs__image-wrapper">
            <div className="AboutUs__image-glow" />

            <div
              className="AboutUs__image-mask"
              style={{
                WebkitMaskImage: `url(${brushImg})`,
                maskImage: `url(${brushImg})`,
              }}
            >
              <img
                src={mainImg}
                alt="Travellers exploring Puri and Odisha with Jagannath Tour & Hub"
                className="AboutUs__main-image"
              />
              <div className="AboutUs__image-shine" />
              <div className="AboutUs__image-tint" />
            </div>
          </div>

          <div className="AboutUs__rating">
            <div className="AboutUs__rating-stars">
              <FaStar />
              <FaStar />
              <FaStar />
              <FaStar />
              <FaStar />
            </div>
            <div className="AboutUs__rating-text">
              <strong>4.9</strong> / 5.0 Rated
            </div>
          </div>

          <div className="AboutUs__experience">
            <div className="AboutUs__experience-number">
              05<span className="AboutUs__experience-plus">+</span>
            </div>
            <div className="AboutUs__experience-content">
              <span>Years in</span>
              <strong>Puri &amp; Odisha</strong>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutUs;