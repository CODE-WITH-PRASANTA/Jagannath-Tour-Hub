import React, { useState } from 'react';
import { FaArrowLeft, FaArrowRight } from 'react-icons/fa';
import { SiTripadvisor } from 'react-icons/si';
import './Facility.css';

// =====================================================
// Local Assets
// =====================================================
import facilityImg1 from '../../assets/ShriJaganath.webp';
import facilityImg2 from '../../assets/Konar.webp';

const facilitySlides = [
  {
    id: 1,
    title: 'Safe & Seamless Puri Pilgrimage Support',
    description:
      'At Jagannath Tour & Hub, every Puri and Odisha journey is backed by careful planning, verified drivers, and local temple-town expertise. From smooth Shree Jagannath Temple darshan guidance to punctual airport and station pickups, we keep families, senior citizens, and group travellers comfortable at every step.',
    features: [
      'Guided Temple Darshan Assistance',
      'GPS-Enabled & Sanitized Vehicles',
      '24/7 On-Trip Travel Support',
      'Transparent Pricing & Easy Billing',
      'Senior-Citizen Friendly Itineraries',
      'Experienced Local Odisha Drivers',
    ],
    image: facilityImg1,
    alt: 'Shree Jagannath Temple Puri pilgrimage tour support by Jagannath Tour & Hub',
  },
  {
    id: 2,
    title: 'Handpicked Stays & Coastal Tour Comfort',
    description:
      'Whether you are watching sunrise along Puri Golden Beach, exploring the architectural marvels of Konark Sun Temple, or boating across Chilika Lake, Jagannath Tour & Hub coordinates clean beachside hotels, flexible custom routes, and reliable transport so you can focus purely on making memories.',
    features: [
      'Verified Puri Beach & Heritage Hotels',
      'Custom Puri–Konark–Chilika Circuits',
      'Airport & Railway Station Transfers',
      'Group, Family & Corporate Fleet',
      'Flexible Pickup & Drop Timings',
      'Local Sightseeing & Cultural Guides',
    ],
    image: facilityImg2,
    alt: 'Konark Sun Temple and Odisha coastal tour services by Jagannath Tour & Hub',
  },
];

const Facility = () => {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [isAnimating, setIsAnimating] = useState(false);

  const handleSlideChange = (newIndex) => {
    if (newIndex === currentSlide || isAnimating) return;

    setIsAnimating(true);
    setCurrentSlide(newIndex);

    setTimeout(() => {
      setIsAnimating(false);
    }, 450);
  };

  const handlePrev = () => {
    const prev =
      currentSlide === 0
        ? facilitySlides.length - 1
        : currentSlide - 1;

    handleSlideChange(prev);
  };

  const handleNext = () => {
    const next =
      currentSlide === facilitySlides.length - 1
        ? 0
        : currentSlide + 1;

    handleSlideChange(next);
  };

  const current = facilitySlides[currentSlide];

  return (
    <section className="facility-section">
      <div className="facility-container">

        {/* =====================================================
            LEFT CONTENT COLUMN
        ===================================================== */}
        <div
          className="facility-left-col"
          style={{
            '--bg-image': `url(${facilityImg1})`,
          }}
        >
          {/* Badge */}
          <div className="facility-badge">
            <span className="badge-arrow">➔</span>
            <span className="badge-text">Why Jagannath Tour &amp; Hub</span>
            <span className="badge-wave">✦</span>
          </div>

          {/* Slide Content */}
          <div
            className={`slide-content-wrapper ${
              isAnimating
                ? 'slide-fade-out'
                : 'slide-fade-in'
            }`}
          >
            <h2 className="facility-title">
              {current.title}
            </h2>

            <p className="facility-desc">
              {current.description}
            </p>

            {/* Features */}
            <div className="facility-features-grid">
              {current.features.map((feat, idx) => (
                <div
                  key={idx}
                  className="feature-item"
                >
                  <span className="bullet-dot"></span>

                  <span className="feature-name">
                    {feat}
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* =====================================================
              PAGINATION CONTROLS
          ===================================================== */}
          <div className="facility-pagination">

            {/* Previous */}
            <button
              type="button"
              className="page-arrow"
              onClick={handlePrev}
              aria-label="Previous Facility Slide"
            >
              <FaArrowLeft />
            </button>

            {/* Page Numbers */}
            <div className="page-numbers">
              {facilitySlides.map((slide, idx) => (
                <React.Fragment key={slide.id}>
                  {idx > 0 && <span className="num-slash">/</span>}
                  <button
                    type="button"
                    className={`num-btn ${
                      currentSlide === idx ? 'active' : ''
                    }`}
                    onClick={() => handleSlideChange(idx)}
                  >
                    {idx + 1}
                  </button>
                </React.Fragment>
              ))}
            </div>

            {/* Next */}
            <button
              type="button"
              className="page-arrow"
              onClick={handleNext}
              aria-label="Next Facility Slide"
            >
              <FaArrowRight />
            </button>

          </div>
        </div>

        {/* =====================================================
            RIGHT IMAGE COLUMN
        ===================================================== */}
        <div className="facility-right-col">

          <div className="facility-img-wrapper">

            {/* Images */}
            {facilitySlides.map((slide, idx) => (
              <img
                key={slide.id}
                src={slide.image}
                alt={slide.alt}
                className={`facility-main-img ${
                  idx === currentSlide ? 'active' : ''
                }`}
              />
            ))}

            {/* =====================================================
                Tripadvisor Badge
            ===================================================== */}
            <div className="tripadvisor-badge">
              <div className="ta-inner">

                <span className="ta-label-top">
                  Travellers'
                </span>

                <span className="ta-label-mid">
                  Choice
                </span>

                <SiTripadvisor className="ta-icon" />

                <span className="ta-label-bot">
                  Puri &amp; Odisha
                </span>

              </div>
            </div>

          </div>

        </div>

      </div>
    </section>
  );
};

export default Facility;