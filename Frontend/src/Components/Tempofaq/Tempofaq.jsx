import React, { useState } from "react";
import { Helmet } from "react-helmet-async";
import "./Tempofaq.css";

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
   FAQ DATA (12 Short & Essential Questions)
========================================================= */

const FAQ_ITEMS = [
  {
    question: "What group vehicles and cars are available for rent in Puri?",
    answer:
      "We offer Tempo Travellers (13, 17, and 25 seater), Urbania luxury vans (10, 12, and 17 seater), SML coaches, SUVs like Ertiga and Innova Crysta, and AC sedans based on your group size.",
  },
  {
    question: "Do you offer local and outstation bookings in Puri & Odisha?",
    answer:
      "Yes, we provide dependable vehicles for Puri local sightseeing, temple and beach visits, Konark and Chilika excursions, airport/station transfers, and outstation trips across Odisha.",
  },
  {
    question: "What hourly rental packages do you provide?",
    answer:
      "Our local rental plans include flexible options such as 4 Hrs/40 Km, 8 Hrs/80 Km, and 10 Hrs/100 Km packages, along with daily outstation tariffs.",
  },
  {
    question: "How can I book a Tempo Traveller or tour vehicle?",
    answer:
      "You can book by calling our Puri travel desk directly with your travel dates, pickup location, destination, passenger count, and preferred vehicle.",
  },
  {
    question: "Do you provide Bhubaneswar Airport and Puri Railway Station pickup?",
    answer:
      "Yes, pickup and drop transfers from Bhubaneswar Airport and Puri Railway Station to Puri hotels and destinations are available with advance booking.",
  },
  {
    question: "Do you offer Puri and Odisha tourism packages?",
    answer:
      "Yes, we help plan customized sightseeing and tour itineraries across Puri, Konark, Chilika Lake, Bhubaneswar, and other Odisha destinations with clear pricing.",
  },
  {
    question: "Are experienced local drivers provided?",
    answer:
      "Yes, all our vehicles come with polite, licensed, and experienced drivers familiar with Puri routes, coastal roads, and tourist destinations across Odisha.",
  },
  {
    question: "Can I book a vehicle for family yatras or group tours?",
    answer:
      "Absolutely. We offer spacious Tempo Travellers, Urbania vans, SUVs, and coaches suited for family pilgrimages, group outings, and celebrations.",
  },
  {
    question: "What are the outstation travel guidelines?",
    answer:
      "For outstation trips, a minimum daily kilometer slab applies along with driver allowance, night halt charges where applicable, and actual toll or parking fees.",
  },
  {
    question: "How early should I book my vehicle in Puri?",
    answer:
      "While availability depends on dates, we recommend booking in advance for weekends, temple festivals, holidays, and peak travel seasons.",
  },
  {
    question: "What is your booking cancellation or modification policy?",
    answer:
      "Bookings can be modified or cancelled by contacting our team. Standard terms and notice-period charges may apply depending on the schedule.",
  },
  {
    question: "Why choose Jagannath Tour & Hub?",
    answer:
      "We focus on transparent pricing, well-maintained vehicles, punctual pickups, and helpful support so you can explore Puri and travel Odisha with ease.",
  },
];

/* =========================================================
   FAQ SCHEMA
========================================================= */

const faqSchema = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: FAQ_ITEMS.map((item) => ({
    "@type": "Question",
    name: item.question,
    acceptedAnswer: {
      "@type": "Answer",
      text: item.answer,
    },
  })),
};

/* =========================================================
   COMPONENT
========================================================= */

const Tempofaq = () => {
  const [openIndices, setOpenIndices] = useState([0]);

  const toggleAccordion = (index) => {
    setOpenIndices((current) =>
      current.includes(index)
        ? current.filter((item) => item !== index)
        : [...current, index]
    );
  };

  return (
    <main className="tempofaq-page">
      <Helmet>
        <html lang="en" />
        <title>
          Tempo Traveller &amp; Group Tour FAQs in Puri &amp; Odisha | Jagannath Tour &amp; Hub
        </title>
        <meta
          name="description"
          content="Jagannath Tour & Hub on Grand Road, Puri offers Tempo Travellers, Urbania vans, local and outstation cab rentals, and Puri & Odisha tourism packages."
        />
        <meta
          name="keywords"
          content="Jagannath Tour & Hub, Tempo Traveller FAQ Puri, Urbania rental Puri, Puri tour packages, Odisha tourism packages"
        />
        <script type="application/ld+json">
          {JSON.stringify(faqSchema)}
        </script>
      </Helmet>

      {/* HEADER */}
      <section className="tempofaq-header">
        <div className="tempofaq-header-inner">
          <span className="tempofaq-subtitle">
            ✦ {BUSINESS.name} • Puri &amp; Odisha ✦
          </span>
          <h1 className="tempofaq-title">
            Group Tour &amp; Tempo Traveller <span>FAQs in Puri</span>
          </h1>
          <p className="tempofaq-description">
            Explore Puri, travel Odisha, and create lasting memories with quick
            answers about group vehicles, sightseeing, and outstation trips.
          </p>
        </div>
      </section>

      {/* INTRO SECTION */}
      <section className="tempofaq-intro-section">
        <div className="tempofaq-container">
          <div className="tempofaq-intro-card">
            <div className="tempofaq-intro-content">
              <span className="tempofaq-section-label">Puri Travel Desk</span>
              <h2>Your Trusted Travel Hub in Puri &amp; Odisha</h2>
              <p>
                Planning a group or family trip? <strong>{BUSINESS.name}</strong>{" "}
                provides clean, well-maintained Tempo Travellers, Urbania vans,
                SUVs, and coaches with experienced drivers for Puri and Odisha
                journeys.
              </p>
            </div>

            <div className="tempofaq-business-box">
              <span className="tempofaq-business-label">Puri Office</span>
              <address>
                <div className="tempofaq-business-row">
                  <span className="tempofaq-business-icon">📍</span>
                  <span>{BUSINESS.address}</span>
                </div>
                <div className="tempofaq-business-row">
                  <span className="tempofaq-business-icon">📞</span>
                  <div className="tempofaq-phone-links">
                    <a href={`tel:+91${BUSINESS.phone1}`}>
                      {BUSINESS.displayPhone1}
                    </a>
                    <a href={`tel:+91${BUSINESS.phone2}`}>
                      {BUSINESS.displayPhone2}
                    </a>
                  </div>
                </div>
              </address>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ SECTION */}
      <section className="tempofaq-content-section">
        <div className="tempofaq-container">
          <div className="tempofaq-section-heading">
            <span className="tempofaq-section-label">FAQ</span>
            <h2>Frequently Asked Questions</h2>
          </div>

          <div className="tempofaq-grid">
            {FAQ_ITEMS.map((item, index) => {
              const isOpen = openIndices.includes(index);

              return (
                <article
                  key={`tempofaq-${index}`}
                  className={`tempofaq-card ${
                    isOpen ? "tempofaq-card-active" : ""
                  }`}
                >
                  <button
                    type="button"
                    className="tempofaq-card-question"
                    onClick={() => toggleAccordion(index)}
                    aria-expanded={isOpen}
                    aria-controls={`tempofaq-answer-${index}`}
                  >
                    <span>{item.question}</span>
                    <span className="tempofaq-icon-wrapper">▼</span>
                  </button>

                  <div
                    id={`tempofaq-answer-${index}`}
                    className="tempofaq-card-answer-wrapper"
                    style={{ maxHeight: isOpen ? "300px" : "0px" }}
                  >
                    <div className="tempofaq-card-answer">
                      <p>{item.answer}</p>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* CTA SECTION */}
      <section className="tempofaq-cta-section">
        <div className="tempofaq-container">
          <div className="tempofaq-cta">
            <div className="tempofaq-cta-content">
              <span className="tempofaq-section-label">Book Now</span>
              <h2>Ready for your next Puri or Odisha trip?</h2>
              <p>
                Call our Puri travel team today to check vehicle availability or
                plan your custom itinerary.
              </p>
            </div>
            <div className="tempofaq-cta-actions">
              <a
                href={`tel:+91${BUSINESS.phone1}`}
                className="tempofaq-call-button"
              >
                Call {BUSINESS.displayPhone1}
              </a>
              <a
                href={`tel:+91${BUSINESS.phone2}`}
                className="tempofaq-call-button tempofaq-call-button-light"
              >
                Call {BUSINESS.displayPhone2}
              </a>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
};

export default Tempofaq;