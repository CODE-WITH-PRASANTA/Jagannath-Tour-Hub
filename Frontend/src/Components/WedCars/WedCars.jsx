import React, {
  useEffect,
  useRef,
  useState,
  useCallback,
  useMemo,
} from "react";
import "./WedCars.css";
import API from "../../api/axios";

import image1 from "../../assets/Weddingcar1.webp";
import image2 from "../../assets/Weddingcar2.webp";
import image3 from "../../assets/Weddingcar3.webp";
import image4 from "../../assets/Weddingcar4.webp";
import image5 from "../../assets/Weddingcar5.webp";
import image6 from "../../assets/Weddingcar6.webp";

/* =========================================================
   BUSINESS INFORMATION — PURI HUB
   ========================================================= */

const BUSINESS = {
  name: "Jagannath Tour & Hub",
  address: "Grand Road, Puri, Odisha - 752001",
  phone1: "9861000000",
  phone2: "9437000000",
  displayPhone1: "+91 98610 00000",
  displayPhone2: "+91 94370 00000",
};

/* =========================================================
   WEDDING CAR DATA
   ========================================================= */

const WEDDING_CARS = [
  {
    id: "audi-a4",
    name: "Audi A4",
    type: "Luxury Wedding Car",
    accent: "#d97706",
    sunroof: "Electric Sunroof",
    interior: "Premium Leather Interior",
    use: "Luxury Wedding / Groom Entry",
    advantage: "Smooth Ride",
    image: image1,
  },
  {
    id: "audi-a5",
    name: "Audi A5",
    type: "Luxury Wedding Car",
    accent: "#b83b14",
    sunroof: "Electric Sunroof",
    interior: "Premium Leather Interior",
    use: "Bride & Groom Entry",
    advantage: "Elegant Premium Look",
    image: image2,
  },
  {
    id: "audi-a6",
    name: "Audi A6",
    type: "Executive Wedding Car",
    accent: "#0b2154",
    sunroof: "Electric Sunroof",
    interior: "Executive Leather Interior",
    use: "Grand Wedding Entry",
    advantage: "Luxury & Comfort",
    image: image3,
  },
  {
    id: "bmw",
    name: "BMW",
    type: "Luxury Wedding Car",
    accent: "#d97706",
    sunroof: "Panoramic / Convertible",
    interior: "Sporty Luxury Interior",
    use: "Stylish Groom Entry",
    advantage: "High Road Attraction",
    image: image4,
  },
  {
    id: "jaguar",
    name: "Jaguar",
    type: "Royal Wedding Car",
    accent: "#b83b14",
    sunroof: "Panoramic Sunroof",
    interior: "Silent Luxury Cabin",
    use: "Royal Wedding Entry",
    advantage: "Elegant Design",
    image: image5,
  },
  {
    id: "mercedes",
    name: "Mercedes",
    type: "Premium Wedding Car",
    accent: "#0b2154",
    sunroof: "Panoramic Sunroof",
    interior: "Ultra Luxury Interior",
    use: "VIP Wedding Entry",
    advantage: "Top-Class Comfort & Prestige",
    image: image6,
  },
];

/* =========================================================
   ARROW ICON
   ========================================================= */

const ArrowIcon = () => (
  <svg
    width="16"
    height="16"
    viewBox="0 0 18 18"
    fill="none"
    aria-hidden="true"
  >
    <path
      d="M3.5 9h10.5M9.5 4.5L14 9l-4.5 4.5"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);

/* =========================================================
   CHAT ICON
   ========================================================= */

const ChatIcon = () => (
  <svg
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    aria-hidden="true"
  >
    <path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z" />
  </svg>
);

/* =========================================================
   WEDDING CAR IMAGE
   ========================================================= */

const WeddingCarImage = ({ car, onOpenStage }) => {
  return (
    <div
      className="wed-card-image-box"
      onClick={() => onOpenStage(car.id)}
    >
      <div className="wed-card-image-wrap">
        <img
          className="wed-card-image"
          src={car.image}
          alt={`${car.name} luxury wedding car rental in Puri & Odisha`}
          loading="lazy"
        />

        <div className="wed-image-overlay" />

        <div className="wedding-badge">
          <span>✦</span>
          WEDDING HIRE
          <span>✦</span>
        </div>

        <div className="image-shine" />
      </div>

      <div className="image-bottom-fade" />
    </div>
  );
};

/* =========================================================
   SPEC ROW
   ========================================================= */

const SpecRow = ({ label, value }) => (
  <div className="wed-spec-row">
    <span className="wed-spec-label">{label}</span>
    <span className="wed-spec-value">{value}</span>
  </div>
);

/* =========================================================
   CAR CARD
   ========================================================= */

const WedCard = ({
  car,
  index,
  onOpenStage,
  onOpenBooking,
}) => {
  const specs = [
    { label: "Sunroof", value: car.sunroof },
    { label: "Interior", value: car.interior },
    { label: "Use", value: car.use },
    { label: "Advantage", value: car.advantage },
  ];

  return (
    <article
      className="wed-card"
      style={{
        "--accent": car.accent,
        "--delay": `${index * 0.1}s`,
      }}
    >
      <WeddingCarImage car={car} onOpenStage={onOpenStage} />

      <div className="wed-card-content">
        <div className="car-type">
          <span className="type-dot" />
          {car.type}
        </div>

        <h2
          className="wed-card-name"
          onClick={() => onOpenStage(car.id)}
        >
          {car.name}
        </h2>

        <div className="gold-line">
          <span />
          <i>✦</i>
          <span />
        </div>

        <div className="wed-specs">
          {specs.map((item) => (
            <SpecRow
              key={item.label}
              label={item.label}
              value={item.value}
            />
          ))}
        </div>

        <div className="wed-card-footer">
          <a
            href={`tel:+91${BUSINESS.phone1}`}
            className="wed-btn wed-btn-dark"
          >
            Call Now
            <ArrowIcon />
          </a>

          <button
            type="button"
            className="wed-btn wed-btn-gold"
            onClick={() => onOpenBooking(car)}
          >
            Book Now
            <ArrowIcon />
          </button>
        </div>
      </div>
    </article>
  );
};

/* =========================================================
   3D SHOWCASE STAGE
   ========================================================= */

const WedStage = ({ car, onClose, onOpenBooking }) => {
  const [angle, setAngle] = useState(0);

  const angleRef = useRef(0);
  const draggingRef = useRef(false);
  const startXRef = useRef(0);
  const startAngleRef = useRef(0);
  const rafRef = useRef(null);

  useEffect(() => {
    document.body.style.overflow = "hidden";

    const handleKey = (e) => {
      if (e.key === "Escape") {
        onClose();
      }
    };

    window.addEventListener("keydown", handleKey);

    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", handleKey);
    };
  }, [onClose]);

  useEffect(() => {
    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    if (prefersReduced) {
      return;
    }

    let lastTime = performance.now();

    const animate = (time) => {
      const delta = time - lastTime;
      lastTime = time;

      if (!draggingRef.current) {
        angleRef.current = (angleRef.current + delta * 0.035) % 360;
        setAngle(angleRef.current);
      }

      rafRef.current = requestAnimationFrame(animate);
    };

    rafRef.current = requestAnimationFrame(animate);

    return () => {
      cancelAnimationFrame(rafRef.current);
    };
  }, []);

  const handlePointerDown = (e) => {
    draggingRef.current = true;
    startXRef.current = e.clientX;
    startAngleRef.current = angleRef.current;

    e.currentTarget.setPointerCapture(e.pointerId);
  };

  const handlePointerMove = (e) => {
    if (!draggingRef.current) return;

    const delta = (e.clientX - startXRef.current) * 0.5;
    angleRef.current = startAngleRef.current + delta;
    setAngle(angleRef.current);
  };

  const handlePointerUp = () => {
    draggingRef.current = false;
  };

  return (
    <div
      className="wed-stage"
      role="dialog"
      aria-modal="true"
      aria-label={`${car.name} wedding car showcase`}
    >
      <div className="wed-stage-backdrop" onClick={onClose} />

      <div className="wed-stage-panel">
        <button
          className="wed-stage-close"
          onClick={onClose}
          aria-label="Close wedding car showcase"
        >
          ×
        </button>

        <div
          className="wed-stage-visual"
          style={{ "--accent": car.accent }}
        >
          <div className="stage-glow" />
          <div className="stage-ring" />

          <div
            className="stage-turntable"
            onPointerDown={handlePointerDown}
            onPointerMove={handlePointerMove}
            onPointerUp={handlePointerUp}
            onPointerLeave={handlePointerUp}
          >
            <div
              className="stage-car"
              style={{
                transform: `perspective(1000px) rotateY(${angle}deg)`,
              }}
            >
              <img src={car.image} alt={`${car.name} wedding car`} />
            </div>

            <div className="stage-shadow" />
          </div>

          <div className="drag-hint">
            ↔ Drag to rotate · Auto rotating 3D view
          </div>
        </div>

        <div className="wed-stage-info">
          <span className="stage-label">
            Jagannath Tour &amp; Hub • Wedding Fleet
          </span>

          <h2>{car.name}</h2>

          <p className="stage-description">
            Make your wedding day memorable with the elegant {car.name}.{" "}
            {BUSINESS.name} provides premium wedding car arrangements for
            grand entrances, bride and groom transfers, and family
            celebrations in Puri and across Odisha.
          </p>

          <div className="stage-specs">
            <SpecRow label="Sunroof" value={car.sunroof} />
            <SpecRow label="Interior" value={car.interior} />
            <SpecRow label="Use" value={car.use} />
            <SpecRow label="Advantage" value={car.advantage} />
          </div>

          <div className="stage-footer">
            <a
              href={`tel:+91${BUSINESS.phone1}`}
              className="wed-btn wed-btn-dark large"
            >
              Call Now
              <ArrowIcon />
            </a>

            <button
              type="button"
              className="wed-btn wed-btn-gold large"
              onClick={() => onOpenBooking(car)}
            >
              Book Now
              <ArrowIcon />
            </button>
          </div>
        </div>

        <button
          type="button"
          className="wed-enquire-fab"
          onClick={() => onOpenBooking(car)}
          aria-label={`Enquire about ${car.name}`}
        >
          <ChatIcon />
          Enquire Now
        </button>
      </div>
    </div>
  );
};

/* =========================================================
   BOOKING MODAL
   ========================================================= */

const BookingModal = ({ car, onClose }) => {
  const [modalStep, setModalStep] = useState(1);
  const [submitting, setSubmitting] = useState(false);

  const [formData, setFormData] = useState({
    pickupLocation: "",
    dropLocation: "",
    pickupDateTime: "",
    dropDateTime: "",
    fullName: "",
    mobileNumber: "",
    message: "",
    agreedToTerms: false,
  });

  useEffect(() => {
    document.body.style.overflow = "hidden";

    return () => {
      document.body.style.overflow = "";
    };
  }, []);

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
      !formData.pickupLocation ||
      !formData.dropLocation ||
      !formData.pickupDateTime
    ) {
      alert("Please fill in required pickup and drop details.");
      return;
    }

    setModalStep(2);
  };

  const handleFormSubmit = async (e) => {
    e.preventDefault();

    if (!formData.fullName || !formData.mobileNumber) {
      alert("Please enter your Full Name and Mobile Number.");
      return;
    }

    const cleanMobile = formData.mobileNumber.replace(/\D/g, "");
    if (!/^\d{10}$/.test(cleanMobile)) {
      alert("Please enter a valid 10 digit mobile number.");
      return;
    }

    if (!formData.agreedToTerms) {
      alert("You must agree to the Terms & Conditions.");
      return;
    }

    try {
      setSubmitting(true);
      const payload = {
        vehicleName: car?.name || "Luxury / Wedding Car",
        vehicleType: "Luxury Car",
        vehiclePrice: car?.price || "",
        vehicleImage: typeof car?.image === "string" ? car.image : "",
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
          `Booking request received for ${car.name} with ${BUSINESS.name}! Our Puri travel desk will contact you shortly.`
      );

      onClose();
    } catch (error) {
      console.error("Luxury car booking error:", error);
      alert(
        error.response?.data?.message ||
          "Failed to submit booking. Please check your details or call our Puri office."
      );
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="wed-booking-overlay" onClick={onClose}>
      <div
        className="wed-booking-content"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          className="wed-booking-close"
          onClick={onClose}
          aria-label="Close booking form"
        >
          ✕
        </button>

        {modalStep === 1 ? (
          <form onSubmit={handleNextStep}>
            <h2 className="wed-booking-title">Book Your Wedding Car</h2>

            <p className="wed-booking-intro">
              Share your event details and {BUSINESS.name} will help arrange
              your {car.name} in Puri and across Odisha.
            </p>

            <div className="wed-selected-car-banner">
              <img src={car.image} alt={car.name} />
              <span>{car.name}</span>
            </div>

            <div className="wed-form-grid">
              <div className="wed-form-group">
                <label>Pick Up Location</label>
                <input
                  type="text"
                  name="pickupLocation"
                  placeholder="e.g., Grand Road, Puri"
                  value={formData.pickupLocation}
                  onChange={handleInputChange}
                  required
                />
              </div>

              <div className="wed-form-group">
                <label>Drop Off Location</label>
                <input
                  type="text"
                  name="dropLocation"
                  placeholder="e.g., Wedding Venue / Resort"
                  value={formData.dropLocation}
                  onChange={handleInputChange}
                  required
                />
              </div>

              <div className="wed-form-group">
                <label>Pick Up Date &amp; Time</label>
                <input
                  type="datetime-local"
                  name="pickupDateTime"
                  value={formData.pickupDateTime}
                  onChange={handleInputChange}
                  required
                />
              </div>

              <div className="wed-form-group">
                <label>Drop Date &amp; Time</label>
                <input
                  type="datetime-local"
                  name="dropDateTime"
                  value={formData.dropDateTime}
                  onChange={handleInputChange}
                />
              </div>
            </div>

            <div className="wed-booking-actions">
              <button type="submit" className="wed-booking-next-btn">
                Next →
              </button>
            </div>
          </form>
        ) : (
          <form onSubmit={handleFormSubmit}>
            <h2 className="wed-booking-title">Confirm Your Booking Details</h2>

            <div className="wed-form-group">
              <div className="wed-input-icon-box">
                <input
                  type="text"
                  name="fullName"
                  placeholder="* Enter Your Full Name"
                  value={formData.fullName}
                  onChange={handleInputChange}
                  required
                />
                <span className="wed-field-icon">👤</span>
              </div>
            </div>

            <div className="wed-form-group">
              <div className="wed-input-icon-box">
                <input
                  type="tel"
                  name="mobileNumber"
                  placeholder="* Enter 10 Digit Mobile Number"
                  maxLength="10"
                  pattern="[0-9]{10}"
                  value={formData.mobileNumber}
                  onChange={handleInputChange}
                  required
                />
                <span className="wed-field-icon">📞</span>
              </div>
            </div>

            <div className="wed-form-group">
              <textarea
                name="message"
                rows="3"
                maxLength="150"
                placeholder="Your Message (max 150 characters)"
                value={formData.message}
                onChange={handleInputChange}
              />
            </div>

            <div className="wed-checkbox-row">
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
                  <span className="wed-link-text">Terms &amp; Conditions</span>{" "}
                  from <strong>{BUSINESS.name}</strong>.
                </span>
              </label>
            </div>

            <div className="wed-booking-actions wed-step2-footer">
              <button
                type="button"
                className="wed-booking-prev-btn"
                onClick={() => setModalStep(1)}
              >
                ← Previous
              </button>

              <button
                type="submit"
                className="wed-booking-submit-btn"
                disabled={submitting}
              >
                {submitting ? "Submitting..." : "Submit →"}
              </button>
            </div>
          </form>
        )}
      </div>
    </div>
  );
};

/* =========================================================
   MAIN COMPONENT
   ========================================================= */

const WedCars = () => {
  const [stageCarId, setStageCarId] = useState(null);
  const [bookingCar, setBookingCar] = useState(null);
  const [currentPage, setCurrentPage] = useState(1);
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const checkMobile = () => {
      setIsMobile(window.innerWidth <= 768);
    };

    checkMobile();

    window.addEventListener("resize", checkMobile);

    return () => window.removeEventListener("resize", checkMobile);
  }, []);

  const handleOpenStage = useCallback((id) => {
    setStageCarId(id);
  }, []);

  const handleCloseStage = useCallback(() => {
    setStageCarId(null);
  }, []);

  const handleOpenBooking = useCallback((car) => {
    setStageCarId(null);
    setBookingCar(car);
  }, []);

  const handleCloseBooking = useCallback(() => {
    setBookingCar(null);
  }, []);

  const itemsPerPage = isMobile ? 1 : 3;

  const totalPages = Math.ceil(WEDDING_CARS.length / itemsPerPage);

  const displayedCars = useMemo(() => {
    const start = (currentPage - 1) * itemsPerPage;
    return WEDDING_CARS.slice(start, start + itemsPerPage);
  }, [currentPage, itemsPerPage]);

  const activeStageCar =
    WEDDING_CARS.find((car) => car.id === stageCarId) || null;

  return (
    <section
      className="wed-catalog"
      aria-labelledby="wedding-car-title"
    >
      <div className="catalog-glow glow-one" aria-hidden="true" />
      <div className="catalog-glow glow-two" aria-hidden="true" />

      {/* =====================================================
          HEADER
          ===================================================== */}

      <header className="wed-header">
        <span className="header-small">
          ✦ {BUSINESS.name.toUpperCase()} • PURI &amp; ODISHA ✦
        </span>

        <h1 id="wedding-car-title">
          Luxury Wedding Cars in <span>Puri &amp; Odisha</span>
        </h1>

        <div className="header-divider">
          <span />
          ✦
          <span />
        </div>

        <p>
          Explore Puri, travel Odisha, and create lasting memories with{" "}
          <strong>{BUSINESS.name}</strong>. We arrange luxury wedding cars for
          grand groom entries, bride and groom transfers, family celebrations,
          and special occasions across Puri and Odisha. Choose from Audi, BMW,
          Jaguar, and Mercedes with courteous chauffeurs and dependable service.
        </p>

        <p className="wed-header-location">
          Based in <strong>Puri, Odisha</strong> — {BUSINESS.name} provides
          wedding car rentals, local sightseeing, and customized travel support.
        </p>
      </header>

      {/* =====================================================
          BUSINESS INFORMATION
          ===================================================== */}

      <div className="wed-business-info">
        <div className="wed-business-card">
          <span className="wed-business-icon">📍</span>

          <div>
            <small>PURI OFFICE</small>
            <strong>{BUSINESS.name}</strong>
            <p>{BUSINESS.address}</p>
          </div>
        </div>

        <div className="wed-business-card">
          <span className="wed-business-icon">📞</span>

          <div>
            <small>BOOKING &amp; ENQUIRIES</small>
            <strong>Wedding Car Booking</strong>
            <p>
              <a href={`tel:+91${BUSINESS.phone1}`}>{BUSINESS.displayPhone1}</a>
              {" | "}
              <a href={`tel:+91${BUSINESS.phone2}`}>{BUSINESS.displayPhone2}</a>
            </p>
          </div>
        </div>
      </div>

      {/* =====================================================
          WEDDING CARS
          ===================================================== */}

      <div className="wed-grid">
        {displayedCars.map((car, index) => (
          <WedCard
            key={car.id}
            car={car}
            index={index}
            onOpenStage={handleOpenStage}
            onOpenBooking={handleOpenBooking}
          />
        ))}
      </div>

      {/* =====================================================
          PAGINATION
          ===================================================== */}

      {totalPages > 1 && (
        <div className="wed-pagination">
          <button
            type="button"
            disabled={currentPage === 1}
            onClick={() => {
              setCurrentPage((prev) => Math.max(prev - 1, 1));
              window.scrollTo({ top: 300, behavior: "smooth" });
            }}
          >
            ← Previous
          </button>

          <div className="page-numbers">
            {Array.from({ length: totalPages }, (_, index) => index + 1).map(
              (page) => (
                <button
                  type="button"
                  key={page}
                  className={currentPage === page ? "active" : ""}
                  onClick={() => {
                    setCurrentPage(page);
                    window.scrollTo({ top: 300, behavior: "smooth" });
                  }}
                >
                  {page}
                </button>
              )
            )}
          </div>

          <button
            type="button"
            disabled={currentPage === totalPages}
            onClick={() => {
              setCurrentPage((prev) => Math.min(prev + 1, totalPages));
              window.scrollTo({ top: 300, behavior: "smooth" });
            }}
          >
            Next →
          </button>
        </div>
      )}

      {/* =====================================================
          3D SHOWCASE
          ===================================================== */}

      {activeStageCar && (
        <WedStage
          car={activeStageCar}
          onClose={handleCloseStage}
          onOpenBooking={handleOpenBooking}
        />
      )}

      {/* =====================================================
          BOOKING MODAL
          ===================================================== */}

      {bookingCar && (
        <BookingModal car={bookingCar} onClose={handleCloseBooking} />
      )}
    </section>
  );
};

export default WedCars;