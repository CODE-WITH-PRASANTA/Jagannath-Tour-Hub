import React, {
  useState,
  useEffect,
  useCallback,
  useMemo,
} from "react";

import {
  FaArrowRight,
  FaArrowLeft,
  FaHeadset,
  FaTimes,
  FaRegUser,
  FaPhoneAlt,
} from "react-icons/fa";

import "./TravellerJourney.css";
import API from "../../api/axios";

// =====================================================
// VEHICLE IMAGES
// =====================================================

import urbania10 from "../../assets/Urbania-Traveller.webp";
import urbania13 from "../../assets/Urbania-Traveller.webp";
import urbania17 from "../../assets/Urbania-Traveller.webp";

// =====================================================
// BUSINESS INFORMATION — PURI HUB
// =====================================================

const BUSINESS = {
  name: "Jagannath Tour & Hub",
  address: "Grand Road, Puri, Odisha - 752001",
  phone1: "9861000000",
  phone2: "9437000000",
  displayPhone1: "+91 98610 00000",
  displayPhone2: "+91 94370 00000",
};

// =====================================================
// VEHICLE DATA
// =====================================================

const VEHICLES = [
  {
    id: 1,
    name: "Force Urbania 10 Seater",
    image: urbania10,
    ac: "Fully AC",
    seating: "Pushback Seats",
    comfort: "Smooth Ride",
    bestFor: "Puri Family / VIP Tours",
    price: "₹11000",
    hours: "8 Hours",
  },
  {
    id: 2,
    name: "Force Urbania 12 Seater",
    image: urbania13,
    ac: "Fully AC",
    seating: "Reclining Seats",
    comfort: "Spacious",
    bestFor: "Family & Konark / Chilika Tours",
    price: "₹12000",
    hours: "8 Hours",
  },
  {
    id: 3,
    name: "Force Urbania 17 Seater",
    image: urbania17,
    ac: "Fully AC",
    seating: "Comfortable Seats",
    comfort: "Extra Spacious",
    bestFor: "Group Yatras & Odisha Tours",
    price: "₹13000",
    hours: "8 Hours",
  },
];

// =====================================================
// COMPONENT
// =====================================================

const TravellerJourney = () => {
  const [isBookingOpen, setIsBookingOpen] = useState(false);
  const [bookingStep, setBookingStep] = useState(1);
  const [selectedVehicle, setSelectedVehicle] = useState(null);
  const [currentPage, setCurrentPage] = useState(1);
  const [isMobile, setIsMobile] = useState(false);
  const [submitting, setSubmitting] = useState(false);

  const [formData, setFormData] = useState({
    pickupLocation: "",
    dropoffLocation: "",
    pickupDateTime: "",
    dropDateTime: "",
    fullName: "",
    mobileNumber: "",
    message: "",
    agreeTerms: false,
  });

  useEffect(() => {
    const checkMobile = () => {
      setIsMobile(window.innerWidth <= 768);
    };

    checkMobile();

    window.addEventListener("resize", checkMobile);

    return () => {
      window.removeEventListener("resize", checkMobile);
    };
  }, []);

  const itemsPerPage = isMobile ? 1 : 3;

  const totalPages = Math.ceil(VEHICLES.length / itemsPerPage);

  const displayedVehicles = useMemo(() => {
    const start = (currentPage - 1) * itemsPerPage;
    return VEHICLES.slice(start, start + itemsPerPage);
  }, [currentPage, itemsPerPage]);

  const handleBookNow = useCallback((vehicle) => {
    setSelectedVehicle(vehicle);
    setBookingStep(1);
    setIsBookingOpen(true);
    document.body.style.overflow = "hidden";
  }, []);

  const handleCloseBooking = useCallback(() => {
    setIsBookingOpen(false);
    setSelectedVehicle(null);
    setBookingStep(1);
    document.body.style.overflow = "";
  }, []);

  useEffect(() => {
    return () => {
      document.body.style.overflow = "";
    };
  }, []);

  const handleInputChange = (event) => {
    const { name, value, type, checked } = event.target;

    setFormData((previousData) => ({
      ...previousData,
      [name]: type === "checkbox" ? checked : value,
    }));
  };

  const handleNext = (event) => {
    event.preventDefault();
    setBookingStep(2);
  };

  const handleFinalSubmit = async (event) => {
    event.preventDefault();

    if (!formData.fullName || !formData.mobileNumber) {
      alert("Please enter your Full Name and Mobile Number.");
      return;
    }

    const cleanMobile = formData.mobileNumber.replace(/\D/g, "");
    if (!/^\d{10}$/.test(cleanMobile)) {
      alert("Please enter a valid 10 digit mobile number.");
      return;
    }

    if (!formData.agreeTerms) {
      alert("Please accept the Terms & Conditions to proceed.");
      return;
    }

    try {
      setSubmitting(true);
      const payload = {
        vehicleName: selectedVehicle?.name || "Urbania Traveller",
        vehicleType: "Urbania Traveller",
        vehiclePrice: selectedVehicle?.price
          ? `${selectedVehicle.price} / ${selectedVehicle.hours || "8 Hours"}`
          : "",
        vehicleImage:
          typeof selectedVehicle?.image === "string" ? selectedVehicle.image : "",
        pickupLocation: formData.pickupLocation,
        dropLocation: formData.dropoffLocation,
        pickupDateTime: formData.pickupDateTime,
        dropDateTime: formData.dropDateTime,
        fullName: formData.fullName,
        mobileNumber: cleanMobile,
        message: formData.message,
        agreedToTerms: formData.agreeTerms,
      };

      const res = await API.post("/car-bookings", payload);

      alert(
        res.data?.message ||
          `Booking request for ${
            selectedVehicle?.name || "Urbania"
          } received with ${BUSINESS.name}!`
      );

      handleCloseBooking();
    } catch (error) {
      console.error("Urbania booking error:", error);
      alert(
        error.response?.data?.message ||
          "Failed to submit booking. Please verify your details or contact our Puri office."
      );
    } finally {
      setSubmitting(false);
    }
  };

  const changePage = (page) => {
    setCurrentPage(page);
    window.scrollTo({
      top: 300,
      behavior: "smooth",
    });
  };

  return (
    <section
      className="TravellerJourney"
      aria-labelledby="traveller-journey-title"
    >
      <div className="TravellerJourney__container">
        {/* =================================================
            HEADER
        ================================================= */}

        <header className="TravellerJourney__header">
          <div className="TravellerJourney__eyebrow">
            ✦ {BUSINESS.name} • PURI &amp; ODISHA ✦
          </div>

          <h1 id="traveller-journey-title" className="TravellerJourney__heading">
            Force Urbania Rentals in <span>Puri &amp; Odisha</span>
          </h1>

          <p className="TravellerJourney__description">
            Explore Puri, travel Odisha, and create lasting memories with{" "}
            <strong>{BUSINESS.name}</strong>. We provide Force Urbania luxury
            group vans in Puri for family yatras, group sightseeing, Konark
            &amp; Chilika excursions, airport/station transfers, and outstation
            trips across Odisha.
          </p>

          <p className="TravellerJourney__description TravellerJourney__description--secondary">
            Based on Grand Road in <strong>Puri, Odisha</strong>,{" "}
            <strong>{BUSINESS.name}</strong> offers spacious seating options
            for comfortable group journeys. Share your travel date, route, and
            passenger count with our Puri team to plan your trip.
          </p>

          <div className="TravellerJourney__titleLine" aria-hidden="true">
            <span />
            <i />
            <span />
          </div>
        </header>

        {/* =================================================
            BUSINESS CONTACT STRIP
        ================================================= */}

        <div className="TravellerJourney__contactStrip">
          <div className="TravellerJourney__contactInfo">
            <span className="TravellerJourney__contactLabel">
              {BUSINESS.name} • Puri Hub
            </span>

            <span className="TravellerJourney__contactAddress">
              {BUSINESS.address}
            </span>
          </div>

          <div className="TravellerJourney__contactPhones">
            <a
              href={`tel:+91${BUSINESS.phone1}`}
              aria-label={`Call ${BUSINESS.displayPhone1}`}
            >
              <FaPhoneAlt />
              {BUSINESS.displayPhone1}
            </a>

            <a
              href={`tel:+91${BUSINESS.phone2}`}
              aria-label={`Call ${BUSINESS.displayPhone2}`}
            >
              <FaPhoneAlt />
              {BUSINESS.displayPhone2}
            </a>
          </div>
        </div>

        {/* =================================================
            VEHICLE SECTION
        ================================================= */}

        <div className="TravellerJourney__sectionIntro">
          <span className="TravellerJourney__sectionLabel">
            Force Urbania Luxury Fleet
          </span>

          <h2>Comfortable group travel from Puri &amp; across Odisha</h2>

          <p>
            Choose an Urbania van matched to your group size and route. Ideal
            for family holidays, temple and beach circuits, sightseeing, and
            multi-day Odisha journeys.
          </p>
        </div>

        {/* =================================================
            VEHICLE GRID
        ================================================= */}

        <div className="TravellerJourney__grid">
          {displayedVehicles.map((vehicle) => (
            <article className="TravellerJourney__card" key={vehicle.id}>
              <div className="TravellerJourney__imageWrapper">
                <img
                  src={vehicle.image}
                  alt={`${vehicle.name} rental in Puri & Odisha - ${BUSINESS.name}`}
                  className="TravellerJourney__image"
                  loading="lazy"
                />
              </div>

              <div className="TravellerJourney__content">
                <h3 className="TravellerJourney__vehicleName">
                  {vehicle.name}
                </h3>

                <div className="TravellerJourney__details">
                  <div className="TravellerJourney__detailRow">
                    <span>A/C</span>
                    <span className="TravellerJourney__detailValue">
                      {vehicle.ac}
                    </span>
                  </div>

                  <div className="TravellerJourney__detailRow">
                    <span>Seating</span>
                    <span className="TravellerJourney__detailValue">
                      {vehicle.seating}
                    </span>
                  </div>

                  <div className="TravellerJourney__detailRow">
                    <span>Comfort</span>
                    <span className="TravellerJourney__detailValue">
                      {vehicle.comfort}
                    </span>
                  </div>

                  <div className="TravellerJourney__detailRow">
                    <span>Best For</span>
                    <span className="TravellerJourney__detailValue">
                      {vehicle.bestFor}
                    </span>
                  </div>
                </div>

                <div className="TravellerJourney__bottom">
                  <div className="TravellerJourney__price">
                    <span className="TravellerJourney__priceAmount">
                      {vehicle.price}
                    </span>

                    <span className="TravellerJourney__priceHours">
                      / {vehicle.hours}
                    </span>
                  </div>

                  <button
                    type="button"
                    className="TravellerJourney__bookButton"
                    onClick={() => handleBookNow(vehicle)}
                    aria-label={`Book ${vehicle.name}`}
                  >
                    <span>Book Now</span>
                    <FaArrowRight />
                  </button>
                </div>
              </div>
            </article>
          ))}
        </div>

        {/* =================================================
            PAGINATION
        ================================================= */}

        {totalPages > 1 && (
          <nav
            className="TravellerJourney__pagination"
            aria-label="Vehicle pagination"
          >
            <button
              type="button"
              disabled={currentPage === 1}
              onClick={() => changePage(Math.max(currentPage - 1, 1))}
            >
              <FaArrowLeft />
              <span>Previous</span>
            </button>

            <div className="TravellerJourney__pageNumbers">
              {Array.from({ length: totalPages }, (_, index) => index + 1).map(
                (page) => (
                  <button
                    type="button"
                    key={page}
                    className={currentPage === page ? "active" : ""}
                    onClick={() => changePage(page)}
                    aria-label={`Go to page ${page}`}
                    aria-current={currentPage === page ? "page" : undefined}
                  >
                    {page}
                  </button>
                )
              )}
            </div>

            <button
              type="button"
              disabled={currentPage === totalPages}
              onClick={() =>
                changePage(Math.min(currentPage + 1, totalPages))
              }
            >
              <span>Next</span>
              <FaArrowRight />
            </button>
          </nav>
        )}

        {/* =================================================
            TRAVEL CONTENT
        ================================================= */}

        <div className="TravellerJourney__seoContent">
          <span className="TravellerJourney__sectionLabel">
            Group Travel in Puri &amp; Odisha
          </span>

          <h2>Force Urbania &amp; Group Travel Services</h2>

          <p>
            <strong>{BUSINESS.name}</strong> helps families and groups arrange
            comfortable Force Urbania transport from Puri for local and
            outstation journeys. Whether you are travelling with family,
            yatris, or friends, choose a layout that suits your group size and
            itinerary.
          </p>

          <p>
            Our Urbania vans are well suited for Puri sightseeing, Konark Sun
            Temple, Chilika Lake trips, weekend escapes, pilgrimage circuits,
            and multi-day tours across Odisha.
          </p>

          <p>
            Planning a group trip in <strong>Puri or across Odisha</strong>?
            Reach out to <strong>{BUSINESS.name}</strong> to discuss your route,
            travel dates, passenger count, and vehicle preference.
          </p>
        </div>
      </div>

      {/* =====================================================
          SUPPORT BUTTON
      ===================================================== */}

      <a
        href={`tel:+91${BUSINESS.phone1}`}
        className="TravellerJourney__support"
        aria-label={`Call ${BUSINESS.name}`}
      >
        <FaHeadset />
      </a>

      {/* =====================================================
          BOOKING MODAL
      ===================================================== */}

      {isBookingOpen && selectedVehicle && (
        <div
          className="TravellerJourney__modalOverlay"
          onMouseDown={(event) => {
            if (event.target === event.currentTarget) {
              handleCloseBooking();
            }
          }}
          role="dialog"
          aria-modal="true"
          aria-labelledby="booking-modal-title"
        >
          <div className="TravellerJourney__modal">
            <button
              type="button"
              className="TravellerJourney__modalClose"
              onClick={handleCloseBooking}
              aria-label="Close booking form"
            >
              <FaTimes />
            </button>

            <div className="TravellerJourney__modalInner">
              {bookingStep === 1 && (
                <>
                  <h2 id="booking-modal-title" className="TravellerJourney__modalTitle">
                    Start Your Puri &amp; Odisha Booking
                  </h2>

                  <div className="TravellerJourney__selectedVehicle">
                    <div className="TravellerJourney__selectedImage">
                      <img
                        src={selectedVehicle.image}
                        alt={selectedVehicle.name}
                      />
                    </div>

                    <div className="TravellerJourney__selectedName">
                      {selectedVehicle.name}
                    </div>
                  </div>

                  <form
                    className="TravellerJourney__form"
                    onSubmit={handleNext}
                  >
                    <div className="TravellerJourney__formGrid">
                      <div className="TravellerJourney__field">
                        <label htmlFor="pickupLocation">Pick Up Location</label>

                        <input
                          id="pickupLocation"
                          type="text"
                          name="pickupLocation"
                          value={formData.pickupLocation}
                          onChange={handleInputChange}
                          placeholder="e.g., Grand Road, Puri / Airport"
                          autoComplete="street-address"
                          required
                        />
                      </div>

                      <div className="TravellerJourney__field">
                        <label htmlFor="dropoffLocation">
                          Drop Off Location
                        </label>

                        <input
                          id="dropoffLocation"
                          type="text"
                          name="dropoffLocation"
                          value={formData.dropoffLocation}
                          onChange={handleInputChange}
                          placeholder="e.g., Konark / Chilika / Puri"
                          required
                        />
                      </div>
                    </div>

                    <div className="TravellerJourney__formGrid">
                      <div className="TravellerJourney__field">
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

                      <div className="TravellerJourney__field">
                        <label htmlFor="dropDateTime">
                          Drop Date &amp; Time
                        </label>

                        <input
                          id="dropDateTime"
                          type="datetime-local"
                          name="dropDateTime"
                          value={formData.dropDateTime}
                          onChange={handleInputChange}
                          required
                        />
                      </div>
                    </div>

                    <div className="TravellerJourney__nextWrapper">
                      <button
                        type="submit"
                        className="TravellerJourney__nextButton"
                      >
                        <span>Next</span>
                        <FaArrowRight />
                      </button>
                    </div>
                  </form>
                </>
              )}

              {bookingStep === 2 && (
                <>
                  <h2 className="TravellerJourney__modalTitle">
                    Confirm Your Booking Details
                  </h2>

                  <form
                    className="TravellerJourney__form"
                    onSubmit={handleFinalSubmit}
                  >
                    <div className="TravellerJourney__field">
                      <div className="TravellerJourney__inputWrapperWithIcon">
                        <input
                          type="text"
                          name="fullName"
                          placeholder="Enter Your Full Name"
                          value={formData.fullName}
                          onChange={handleInputChange}
                          autoComplete="name"
                          required
                        />

                        <FaRegUser className="TravellerJourney__inputIcon" />
                      </div>
                    </div>

                    <div className="TravellerJourney__field">
                      <div className="TravellerJourney__inputWrapperWithIcon">
                        <input
                          type="tel"
                          name="mobileNumber"
                          inputMode="numeric"
                          pattern="[0-9]{10}"
                          maxLength={10}
                          placeholder="Enter 10 Digit Mobile Number"
                          value={formData.mobileNumber}
                          onChange={handleInputChange}
                          autoComplete="tel"
                          required
                        />

                        <FaPhoneAlt className="TravellerJourney__inputIcon" />
                      </div>
                    </div>

                    <div className="TravellerJourney__field">
                      <textarea
                        name="message"
                        maxLength={150}
                        rows={3}
                        placeholder="Your Message or Puri/Odisha Trip Note (max 150 characters)"
                        value={formData.message}
                        onChange={handleInputChange}
                        className="TravellerJourney__textarea"
                      />
                    </div>

                    <div className="TravellerJourney__termsWrapper">
                      <input
                        type="checkbox"
                        id="agreeTerms"
                        name="agreeTerms"
                        checked={formData.agreeTerms}
                        onChange={handleInputChange}
                        required
                      />

                      <label htmlFor="agreeTerms">
                        I agree to the{" "}
                        <a
                          href="#terms"
                          className="TravellerJourney__termsLink"
                        >
                          Terms &amp; Conditions
                        </a>{" "}
                        of <strong>{BUSINESS.name}</strong>.
                      </label>
                    </div>

                    <div className="TravellerJourney__actionsRow">
                      <button
                        type="button"
                        className="TravellerJourney__prevButton"
                        onClick={() => setBookingStep(1)}
                      >
                        <FaArrowLeft />
                        <span>Previous</span>
                      </button>

                      <button
                        type="submit"
                        className="TravellerJourney__submitButton"
                        disabled={submitting}
                      >
                        <span>{submitting ? "Submitting..." : "Submit"}</span>
                        <FaArrowRight />
                      </button>
                    </div>
                  </form>
                </>
              )}
            </div>
          </div>
        </div>
      )}
    </section>
  );
};

export default TravellerJourney;