import React, { useState } from "react";
import "./Smlfaq.css";

const BUSINESS = {
  name: "Jagannath Tour & Hub",
  address: "Grand Road, Puri, Odisha - 752001",
  phones: ["+91 98610 00000", "+91 94370 00000"],
};

/* =========================================================
   FAQ DATA — PURI & ODISHA SML COACH & GROUP TRAVEL
========================================================= */

const SML_FAQS = [
  {
    id: 1,
    question: "What travel and tour services do you provide in Puri & Odisha?",
    answer:
      "Jagannath Tour & Hub provides local sightseeing, temple and beach visits, Konark and Chilika excursions, airport and railway transfers, family yatras, and outstation group travel across Puri and Odisha. Our fleet includes sedans, SUVs, Tempo Travellers, Urbania vans, and SML A/C coaches.",
  },
  {
    id: 2,
    question: "Why choose Jagannath Tour & Hub for group & coach travel in Puri?",
    answer:
      "We focus on making every journey simple and comfortable, from selecting the right seating capacity to planning your route from Grand Road, Puri. Our services suit families, yatris, and tour groups travelling around Puri and across Odisha.",
  },
  {
    id: 3,
    question: "Do you provide Odisha tour & travel services from Puri?",
    answer:
      "Yes. We arrange travel from Puri to popular destinations across Odisha, including Konark Sun Temple, Chilika Lake, Bhubaneswar, Cuttack, and other places based on your itinerary and group size.",
  },
  {
    id: 4,
    question: "Do you offer Odisha tourism packages with price details?",
    answer:
      "Yes, we can help you plan Puri and Odisha tourism packages based on destinations, number of travellers, vehicle choice, and trip duration. Final quotes are prepared around your itinerary rather than a single rigid rate.",
  },
  {
    id: 5,
    question: "Can I book an outstation coach or cab from Puri?",
    answer:
      "Absolutely. Outstation bookings are available for single-day and multi-day trips. A minimum of 300 km per day applies for outstation duty as per tariff terms, with sedans, SUVs, Tempo Travellers, Urbania vans, and SML coaches available.",
  },
  {
    id: 6,
    question: "Which vehicles are available for sightseeing and group tours?",
    answer:
      "Our fleet includes Swift Dzire, Aura, Xcent, Ertiga, Toyota Innova, Innova Crysta, Honda City, Verna, 13/17/25-seater Tempo Travellers, 10/12/17-seater Urbania vans, and 13/19/22/28/36-seater SML A/C coaches.",
  },
  {
    id: 7,
    question: "Can you arrange Puri, Konark & Chilika sightseeing?",
    answer:
      "Yes. Puri, Konark, and Chilika are among the most popular routes for travellers visiting Odisha. We arrange comfortable transport for temple darshan, coastal sightseeing, and family trips on your schedule.",
  },
  {
    id: 8,
    question: "Do you provide airport and railway station pickup for Puri trips?",
    answer:
      "Yes. Pickup and drop transfers from Bhubaneswar Airport and Puri Railway Station to Puri hotels and venues are available with advance booking for individuals, families, and larger groups.",
  },
  {
    id: 9,
    question: "Are your vehicles suitable for family yatras and group outings?",
    answer:
      "Yes. Sedans and SUVs suit smaller families, while Tempo Travellers, Urbania vans, and SML A/C coaches are convenient for family pilgrimages, wedding guest movement, and larger tour groups.",
  },
  {
    id: 10,
    question: "How can I book a tour or SML coach with Jagannath Tour & Hub?",
    answer:
      "You can call our Puri travel desk directly on +91 98610 00000 or +91 94370 00000. Share your travel date, pickup location, destination, passenger count, and preferred vehicle for availability and booking assistance.",
  },
];

/* =========================================================
   COMPONENT
========================================================= */

const Smlfaq = () => {
  const [openIds, setOpenIds] = useState({ 2: true });

  const toggleFaq = (id) => {
    setOpenIds((prev) => ({
      ...prev,
      [id]: !prev[id],
    }));
  };

  return (
    <section className="smlfaq-section">
      <div className="smlfaq-container">
        {/* =================================================
            HEADER
        ================================================= */}

        <div className="smlfaq-header">
          <span className="smlfaq-subtitle">
            ✦ {BUSINESS.name} • Puri &amp; Odisha Travel Help ✦
          </span>

          <h1 className="smlfaq-title">
            Puri &amp; Odisha Tour &amp; Coach <span>FAQs</span>
          </h1>

          <div className="smlfaq-title-line">
            <span />
            <i />
            <span />
          </div>

          <p className="smlfaq-description">
            Explore Puri, travel Odisha, and create lasting memories with clear
            answers about SML coaches, group vehicles, sightseeing, and
            outstation trips from <strong>{BUSINESS.name}</strong>.
          </p>
        </div>

        {/* =================================================
            INTRO CONTENT
        ================================================= */}

        <div className="smlfaq-intro">
          <p>
            Planning a trip in Puri or across Odisha becomes smoother when your
            transport and route are well coordinated. As a tour and travel hub on{" "}
            <strong>{BUSINESS.address}</strong>, <strong>{BUSINESS.name}</strong>{" "}
            supports local sightseeing, family yatras, group outings, and
            outstation journeys.
          </p>

          <p>
            Whether you need a comfortable cab for a short sightseeing trip or a
            spacious SML coach for a larger group, we offer flexible options
            around Puri, Konark, Chilika Lake, Bhubaneswar, and across Odisha.
          </p>
        </div>

        {/* =================================================
            FAQ GRID
        ================================================= */}

        <div className="smlfaq-grid">
          {SML_FAQS.map((faq) => {
            const isOpen = !!openIds[faq.id];

            return (
              <div
                key={faq.id}
                className={`smlfaq-item ${
                  isOpen ? "smlfaq-item-active" : ""
                }`}
              >
                <button
                  type="button"
                  className="smlfaq-question-btn"
                  onClick={() => toggleFaq(faq.id)}
                  aria-expanded={isOpen}
                  aria-controls={`smlfaq-answer-${faq.id}`}
                >
                  <span className="smlfaq-question-text">
                    {faq.question}
                  </span>

                  <span className="smlfaq-icon-wrapper">
                    <svg
                      className="smlfaq-icon"
                      viewBox="0 0 24 24"
                      fill="none"
                      aria-hidden="true"
                    >
                      <path
                        d="M6 9l6 6 6-6"
                        stroke="currentColor"
                        strokeWidth="2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                    </svg>
                  </span>
                </button>

                <div
                  id={`smlfaq-answer-${faq.id}`}
                  className="smlfaq-answer-wrapper"
                >
                  <div className="smlfaq-answer-inner">
                    <p className="smlfaq-answer-text">{faq.answer}</p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* =================================================
            BOTTOM CONTENT
        ================================================= */}

        <div className="smlfaq-bottom-content">
          <div className="smlfaq-bottom-heading">
            <span className="smlfaq-bottom-label">
              Plan Your Puri &amp; Odisha Journey
            </span>

            <h2>
              Explore Odisha Your Way with <span>{BUSINESS.name}</span>
            </h2>
          </div>

          <p>
            From a Puri temple and beach tour to a multi-day Odisha circuit,
            choosing the right vehicle makes group travel far more comfortable.
            We offer flexible options for families and groups travelling from
            Puri.
          </p>

          <p>
            Looking for <strong>Odisha tourism packages with price</strong>{" "}
            guidance? Share your destinations, travel dates, and passenger count
            with <strong>{BUSINESS.name}</strong> ({BUSINESS.address} •{" "}
            {BUSINESS.phones[0]} / {BUSINESS.phones[1]}) for availability and
            tailored quotes.
          </p>

          <div className="smlfaq-destination-list">
            <span>Puri</span>
            <span>Konark</span>
            <span>Chilika Lake</span>
            <span>Bhubaneswar</span>
            <span>Cuttack</span>
            <span>Odisha Tours</span>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Smlfaq;