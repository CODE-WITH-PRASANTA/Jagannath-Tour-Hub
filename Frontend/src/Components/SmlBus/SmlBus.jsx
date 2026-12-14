import React, { useRef, useState } from "react";
import "./SmlBus.css";
import API from "../../api/axios";

import busImg1 from "../../assets/Bus1.webp";
import busImg2 from "../../assets/Bus2.webp";
import busImg3 from "../../assets/Bus3.webp";
import busImg4 from "../../assets/Bus4.webp";
import busImg5 from "../../assets/Bus5.webp";

const BUSINESS = {
  name: "Jagannath Tour & Hub",
  address: "Grand Road, Puri, Odisha - 752001",
  phone1: "9861000000",
  phone2: "9437000000",
  displayPhone1: "+91 98610 00000",
  displayPhone2: "+91 94370 00000",
};

const SML_BUS_LIST = [
  {
    id: 1,
    title: "SML Coach - 13 Seater",
    ac: "Optional (AC / Non-AC)",
    seatingType: "Fixed / Basic Pushback Seats",
    comfortLevel: "Basic",
    bestFor: "Puri Family Trips / Small Groups",
    price: "8000",
    image: busImg1,
    features: ["Compact Design", "City Friendly", "Reliable Performance"],
  },
  {
    id: 2,
    title: "SML Coach - 19 Seater",
    ac: "Available (Roof-mounted AC)",
    seatingType: "Pushback Seats",
    comfortLevel: "Moderate",
    bestFor: "Group Yatras / Family Tours",
    price: "10000",
    image: busImg2,
    features: ["Spacious Cabin", "Overhead Luggage", "Comfort Ride"],
  },
  {
    id: 3,
    title: "SML Coach - 22 Seater",
    ac: "Available (Full AC Coach)",
    seatingType: "Pushback Seats",
    comfortLevel: "Moderate",
    bestFor: "Odisha Tours / Group Trips",
    price: "13000",
    image: busImg3,
    features: ["Ample Legroom", "Wide Windows", "Smooth Suspension"],
  },
  {
    id: 4,
    title: "SML Coach - 28 Seater",
    ac: "Full AC Coach",
    seatingType: "Recliner / Pushback Seats",
    comfortLevel: "Good",
    bestFor: "Tour Groups / Events",
    price: "17000",
    image: busImg4,
    features: ["Executive Recliners", "Entertainment System", "Deep Luggage Boot"],
  },
  {
    id: 5,
    title: "SML Coach - 36 Seater",
    ac: "Full AC Coach",
    seatingType: "Pushback Seats",
    comfortLevel: "Standard",
    bestFor: "Long Odisha Tours / Large Groups",
    price: "18000",
    image: busImg5,
    features: ["Max Capacity", "High Deck View", "Long Distance Ready"],
  },
];

const ITEMS_PER_DESKTOP_PAGE = 3;

const INITIAL_FORM_DATA = {
  pickupLocation: "",
  dropLocation: "",
  pickupDateTime: "",
  dropDateTime: "",
  fullName: "",
  mobileNumber: "",
  message: "",
  agreedToTerms: false,
};

const SmlBus = () => {
  const [flippedCards, setFlippedCards] = useState({});
  const [desktopPage, setDesktopPage] = useState(0);
  const [mobileIndex, setMobileIndex] = useState(0);

  const [isModalOpen, setIsModalOpen] = useState(false);
  const [modalStep, setModalStep] = useState(1);
  const [selectedBus, setSelectedBus] = useState(null);

  const [formData, setFormData] = useState(INITIAL_FORM_DATA);
  const [submitting, setSubmitting] = useState(false);

  const touchStartX = useRef(0);
  const touchEndX = useRef(0);

  const handleFlip = (id) => {
    setFlippedCards((prev) => ({
      ...prev,
      [id]: !prev[id],
    }));
  };

  const handleOpenModal = (bus) => {
    setSelectedBus(bus);
    setModalStep(1);
    setIsModalOpen(true);
  };

  const handleCloseModal = () => {
    setIsModalOpen(false);
    setSelectedBus(null);
    setModalStep(1);
    setFormData(INITIAL_FORM_DATA);
  };

  const handleInputChange = (e) => {
    const { name, value, type, checked } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: type === "checkbox" ? checked : value,
    }));
  };

  const handleNextStep = (e) => {
    e.preventDefault();

    if (
      !formData.pickupLocation.trim() ||
      !formData.dropLocation.trim() ||
      !formData.pickupDateTime
    ) {
      alert("Please fill in the required pickup, drop and pickup date details.");
      return;
    }

    setModalStep(2);
  };

  const handleFormSubmit = async (e) => {
    e.preventDefault();

    if (!formData.fullName.trim() || !formData.mobileNumber.trim()) {
      alert("Please enter your Full Name and Mobile Number.");
      return;
    }

    const cleanMobile = formData.mobileNumber.replace(/\D/g, "");
    if (!/^\d{10}$/.test(cleanMobile)) {
      alert("Please enter a valid 10 digit mobile number.");
      return;
    }

    if (!formData.agreedToTerms) {
      alert("Please agree to the Terms & Conditions.");
      return;
    }

    try {
      setSubmitting(true);
      const payload = {
        vehicleName: selectedBus?.title || "SML Coach Bus",
        vehicleType: "SML Coach",
        vehiclePrice: selectedBus?.price || "",
        vehicleImage:
          typeof selectedBus?.image === "string" ? selectedBus.image : "",
        pickupLocation: formData.pickupLocation,
        dropLocation: formData.dropLocation,
        pickupDateTime: formData.pickupDateTime,
        dropDateTime: formData.dropDateTime,
        fullName: formData.fullName,
        mobileNumber: cleanMobile,
        message: formData.message,
        agreedToTerms: formData.agreedToTerms,
      };

      const res = await API.post("/car-bookings", payload);

      alert(
        res.data?.message ||
          `Booking request received for ${selectedBus?.title} with ${BUSINESS.name}. Our Puri travel desk will contact you shortly.`
      );

      handleCloseModal();
    } catch (error) {
      console.error("SML Bus booking error:", error);
      alert(
        error.response?.data?.message ||
          "Failed to submit booking. Please verify your details or call our Puri office directly."
      );
    } finally {
      setSubmitting(false);
    }
  };

  const totalDesktopPages = Math.ceil(
    SML_BUS_LIST.length / ITEMS_PER_DESKTOP_PAGE
  );

  const currentDesktopBuses = SML_BUS_LIST.slice(
    desktopPage * ITEMS_PER_DESKTOP_PAGE,
    (desktopPage + 1) * ITEMS_PER_DESKTOP_PAGE
  );

  const handleTouchStart = (e) => {
    touchStartX.current = e.touches[0].clientX;
  };

  const handleTouchMove = (e) => {
    touchEndX.current = e.touches[0].clientX;
  };

  const handleTouchEnd = () => {
    const distance = touchStartX.current - touchEndX.current;
    const SWIPE_THRESHOLD = 45;

    if (distance > SWIPE_THRESHOLD) {
      setMobileIndex((prev) => Math.min(prev + 1, SML_BUS_LIST.length - 1));
    } else if (distance < -SWIPE_THRESHOLD) {
      setMobileIndex((prev) => Math.max(prev - 1, 0));
    }

    touchStartX.current = 0;
    touchEndX.current = 0;
  };

  const renderBusCard = (bus) => {
    const isFlipped = !!flippedCards[bus.id];

    return (
      <div key={bus.id} className="smlbus-card-wrapper">
        <div
          className={`smlbus-card-inner ${isFlipped ? "is-flipped" : ""}`}
        >
          {/* FRONT */}
          <div className="smlbus-card-face smlbus-card-front">
            <div className="smlbus-image-wrapper">
              <img
                src={bus.image}
                alt={`${bus.title} rental service in Puri & Odisha - ${BUSINESS.name}`}
                className="smlbus-img"
                loading="lazy"
              />

              <div className="smlbus-badge-tag">Verified Fleet</div>
            </div>

            <div className="smlbus-front-content">
              <h3 className="smlbus-card-title">{bus.title}</h3>

              <div className="smlbus-specs-preview">
                <div className="smlbus-spec-row">
                  <span>A/C</span>
                  <strong>{bus.ac}</strong>
                </div>

                <div className="smlbus-spec-row">
                  <span>Best For</span>
                  <strong>{bus.bestFor}</strong>
                </div>
              </div>

              <div className="smlbus-card-footer">
                <div className="smlbus-price-box">
                  <strong>₹{bus.price}</strong>
                  <span>/ 8 Hours</span>
                </div>

                <button
                  type="button"
                  className="smlbus-action-btn"
                  onClick={() => handleFlip(bus.id)}
                >
                  View Specs ↺
                </button>
              </div>
            </div>
          </div>

          {/* BACK */}
          <div className="smlbus-card-face smlbus-card-back">
            <div className="smlbus-back-header">
              <h3 className="smlbus-card-title">{bus.title}</h3>

              <button
                type="button"
                className="smlbus-close-btn"
                onClick={() => handleFlip(bus.id)}
              >
                ✕ Back
              </button>
            </div>

            <div className="smlbus-specs-list">
              <div className="smlbus-spec-row">
                <span>A/C</span>
                <strong>{bus.ac}</strong>
              </div>

              <div className="smlbus-spec-row">
                <span>Seating Type</span>
                <strong>{bus.seatingType}</strong>
              </div>

              <div className="smlbus-spec-row">
                <span>Comfort Level</span>
                <strong>{bus.comfortLevel}</strong>
              </div>

              <div className="smlbus-spec-row">
                <span>Best For</span>
                <strong>{bus.bestFor}</strong>
              </div>
            </div>

            <div className="smlbus-features-tags">
              {bus.features.map((feature) => (
                <span key={feature} className="smlbus-feat-chip">
                  ✓ {feature}
                </span>
              ))}
            </div>

            <div className="smlbus-card-footer">
              <div className="smlbus-price-box">
                <strong>₹{bus.price}</strong>
                <span>/ 8 Hours</span>
              </div>

              <button
                type="button"
                className="smlbus-book-now-btn"
                onClick={() => handleOpenModal(bus)}
              >
                Book Now →
              </button>
            </div>
          </div>
        </div>
      </div>
    );
  };

  return (
    <section className="smlbus-section">
      <div className="smlbus-container">
        {/* =========================
            HEADER
        ========================= */}

        <header className="smlbus-header-area">
          <span className="smlbus-subtitle">
            ✦ {BUSINESS.name.toUpperCase()} • SML COACH FLEET ✦
          </span>

          <h1 className="smlbus-main-title">
            SML Coach Rentals in <span>Puri &amp; Odisha</span>
          </h1>

          <div className="smlbus-title-divider">
            <span />
            <i />
            <span />
          </div>

          <p className="smlbus-description">
            Explore Puri, travel Odisha, and create lasting memories with{" "}
            <strong>{BUSINESS.name}</strong>. We provide SML coaches in
            multiple seating capacities from Puri for family yatras, group
            sightseeing, Konark &amp; Chilika excursions, events, and
            outstation tours across Odisha.
          </p>
        </header>

        {/* =========================
            INTRO CONTENT
        ========================= */}

        <div className="smlbus-seo-content">
          <span className="smlbus-seo-label">
            Group Travel Made Simple in Puri &amp; Odisha
          </span>

          <h2>
            Spacious SML Coaches with <span>{BUSINESS.name}</span>
          </h2>

          <p>
            <strong>{BUSINESS.name}</strong> offers practical group transport
            solutions for families, pilgrimage groups, tour parties, and
            celebrations. Choose from 13, 19, 22, 28, and 36 seater SML coaches
            based on your group size and travel route.
          </p>

          <p>
            Operating from Grand Road in <strong>{BUSINESS.address}</strong>, we
            arrange vehicles for Puri sightseeing, temple and beach visits,
            station or airport transfers, and multi-day trips across Odisha.
          </p>

          <p>
            If you are planning <strong>Odisha tourism packages with price</strong>{" "}
            clarity, final trip costs depend on destination, travel days,
            vehicle choice, and group size. Contact our Puri desk with your trip
            details for availability and estimates.
          </p>
        </div>

        {/* =========================
            DESKTOP BUS GRID
        ========================= */}

        <div className="smlbus-desktop-grid-wrapper">
          <div className="smlbus-grid smlbus-desktop-grid">
            {currentDesktopBuses.map(renderBusCard)}
          </div>

          <div className="smlbus-pagination smlbus-desktop-pagination">
            <button
              type="button"
              className={`smlbus-page-btn ${
                desktopPage === 0 ? "smlbus-page-disabled" : ""
              }`}
              onClick={() => setDesktopPage((prev) => Math.max(prev - 1, 0))}
              disabled={desktopPage === 0}
            >
              Prev
            </button>

            <span className="smlbus-page-indicator">
              Page {desktopPage + 1} of {totalDesktopPages}
            </span>

            <button
              type="button"
              className={`smlbus-page-btn ${
                desktopPage === totalDesktopPages - 1
                  ? "smlbus-page-disabled"
                  : ""
              }`}
              onClick={() =>
                setDesktopPage((prev) =>
                  Math.min(prev + 1, totalDesktopPages - 1)
                )
              }
              disabled={desktopPage === totalDesktopPages - 1}
            >
              Next
            </button>
          </div>
        </div>

        {/* =========================
            MOBILE SLIDER
        ========================= */}

        <div className="smlbus-mobile-slider-wrapper">
          <div
            className="smlbus-mobile-slider"
            onTouchStart={handleTouchStart}
            onTouchMove={handleTouchMove}
            onTouchEnd={handleTouchEnd}
          >
            {renderBusCard(SML_BUS_LIST[mobileIndex])}
          </div>

          <div className="smlbus-mobile-pagination-premium">
            <button
              type="button"
              className={`smlbus-arrow-btn ${
                mobileIndex === 0 ? "smlbus-arrow-disabled" : ""
              }`}
              onClick={() => setMobileIndex((prev) => Math.max(prev - 1, 0))}
              disabled={mobileIndex === 0}
              aria-label="Previous SML coach"
            >
              ‹
            </button>

            <div className="smlbus-dots-row">
              {SML_BUS_LIST.map((bus, index) => (
                <button
                  type="button"
                  key={bus.id}
                  className={`smlbus-dot ${
                    index === mobileIndex ? "smlbus-dot-active" : ""
                  }`}
                  onClick={() => setMobileIndex(index)}
                  aria-label={`View ${bus.title}`}
                />
              ))}
            </div>

            <button
              type="button"
              className={`smlbus-arrow-btn ${
                mobileIndex === SML_BUS_LIST.length - 1
                  ? "smlbus-arrow-disabled"
                  : ""
              }`}
              onClick={() =>
                setMobileIndex((prev) =>
                  Math.min(prev + 1, SML_BUS_LIST.length - 1)
                )
              }
              disabled={mobileIndex === SML_BUS_LIST.length - 1}
              aria-label="Next SML coach"
            >
              ›
            </button>
          </div>

          <span className="smlbus-mobile-counter">
            {mobileIndex + 1} / {SML_BUS_LIST.length}
          </span>
        </div>

        {/* =========================
            BOTTOM CONTENT
        ========================= */}

        <div className="smlbus-bottom-content">
          <span className="smlbus-bottom-label">
            Explore Puri &amp; Odisha Comfortably
          </span>

          <h2>
            SML Coach Rental for Tours &amp; Group Travel in{" "}
            <span>Puri &amp; Odisha</span>
          </h2>

          <p>
            Planning a group trip from Puri? An SML coach offers practical
            seating when families or yatris travel together for sightseeing,
            events, or multi-day Odisha tours.
          </p>

          <p>
            Popular routes include Puri, Konark Sun Temple, Chilika Lake,
            Bhubaneswar, Cuttack, and other destinations across Odisha. Call{" "}
            <strong>{BUSINESS.name}</strong> ({BUSINESS.address}) with your route,
            date, and passenger count.
          </p>

          <div className="smlbus-contact-buttons">
            <a href={`tel:+91${BUSINESS.phone1}`}>
              Call {BUSINESS.displayPhone1}
            </a>

            <a href={`tel:+91${BUSINESS.phone2}`}>
              Call {BUSINESS.displayPhone2}
            </a>
          </div>
        </div>
      </div>

      {/* =========================
          BOOKING MODAL
      ========================= */}

      {isModalOpen && selectedBus && (
        <div
          className="smlbus-modal-overlay"
          onClick={handleCloseModal}
          role="presentation"
        >
          <div
            className="smlbus-modal-content"
            onClick={(e) => e.stopPropagation()}
            role="dialog"
            aria-modal="true"
            aria-labelledby="smlbus-modal-title"
          >
            <button
              type="button"
              className="smlbus-modal-close"
              onClick={handleCloseModal}
              aria-label="Close booking form"
            >
              ✕
            </button>

            {modalStep === 1 ? (
              <form onSubmit={handleNextStep}>
                <h2 id="smlbus-modal-title" className="smlbus-modal-heading">
                  Start Your Puri &amp; Odisha Booking
                </h2>

                <div className="smlbus-selected-vehicle-banner">
                  <img src={selectedBus.image} alt={selectedBus.title} />
                  <span>{selectedBus.title}</span>
                </div>

                <div className="smlbus-form-grid">
                  <div className="smlbus-form-group">
                    <label htmlFor="pickupLocation">Pick Up Location</label>
                    <input
                      id="pickupLocation"
                      type="text"
                      name="pickupLocation"
                      placeholder="e.g., Grand Road, Puri / Station"
                      value={formData.pickupLocation}
                      onChange={handleInputChange}
                      required
                    />
                  </div>

                  <div className="smlbus-form-group">
                    <label htmlFor="dropLocation">Drop Off Location</label>
                    <input
                      id="dropLocation"
                      type="text"
                      name="dropLocation"
                      placeholder="e.g., Konark / Chilika / Puri"
                      value={formData.dropLocation}
                      onChange={handleInputChange}
                      required
                    />
                  </div>

                  <div className="smlbus-form-group">
                    <label htmlFor="pickupDateTime">
                      Pick Up Date &amp; Time
                    </label>
                    <input
                      id="pickupDateTime"
                      type="datetime-local"
                      name="pickupDateTime"
                      value={formData.pickupDateTime}
                      onChange={handleInputChange}
                      required
                    />
                  </div>

                  <div className="smlbus-form-group">
                    <label htmlFor="dropDateTime">Drop Date &amp; Time</label>
                    <input
                      id="dropDateTime"
                      type="datetime-local"
                      name="dropDateTime"
                      value={formData.dropDateTime}
                      onChange={handleInputChange}
                    />
                  </div>
                </div>

                <div className="smlbus-modal-actions">
                  <button type="submit" className="smlbus-action-submit-btn">
                    Next <span>→</span>
                  </button>
                </div>
              </form>
            ) : (
              <form onSubmit={handleFormSubmit}>
                <h2 id="smlbus-modal-title" className="smlbus-modal-heading">
                  Confirm Your Booking Details
                </h2>

                <div className="smlbus-form-group">
                  <div className="smlbus-input-icon-box">
                    <input
                      type="text"
                      name="fullName"
                      placeholder="* Enter Your Full Name"
                      value={formData.fullName}
                      onChange={handleInputChange}
                      required
                    />
                    <span className="smlbus-field-icon">👤</span>
                  </div>
                </div>

                <div className="smlbus-form-group">
                  <div className="smlbus-input-icon-box">
                    <input
                      type="tel"
                      name="mobileNumber"
                      placeholder="* Enter 10 Digit Mobile Number"
                      maxLength={10}
                      inputMode="numeric"
                      value={formData.mobileNumber}
                      onChange={handleInputChange}
                      required
                    />
                    <span className="smlbus-field-icon">📞</span>
                  </div>
                </div>

                <div className="smlbus-form-group">
                  <textarea
                    name="message"
                    rows="4"
                    maxLength="150"
                    placeholder="Your Message or Puri/Odisha Route Note (max 150 characters)"
                    value={formData.message}
                    onChange={handleInputChange}
                  />
                </div>

                <div className="smlbus-checkbox-row">
                  <label>
                    <input
                      type="checkbox"
                      name="agreedToTerms"
                      checked={formData.agreedToTerms}
                      onChange={handleInputChange}
                      required
                    />
                    <span>
                      I agree to the{" "}
                      <span className="smlbus-link-text">
                        Terms &amp; Conditions
                      </span>{" "}
                      from <strong>{BUSINESS.name}</strong>.
                    </span>
                  </label>
                </div>

                <div className="smlbus-modal-actions smlbus-step2-btns">
                  <button
                    type="button"
                    className="smlbus-prev-btn"
                    onClick={() => setModalStep(1)}
                  >
                    ← Previous
                  </button>

                  <button
                    type="submit"
                    className="smlbus-submit-btn"
                    disabled={submitting}
                  >
                    {submitting ? "Submitting..." : "Submit →"}
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>
      )}
    </section>
  );
};

export default SmlBus;