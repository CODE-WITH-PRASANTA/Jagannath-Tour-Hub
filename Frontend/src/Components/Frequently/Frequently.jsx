import React, { useState } from "react";
import "./Frequently.css";

const BUSINESS = {
  name: "Jagannath Tour & Hub",
  address: "Grand Road, Puri, Odisha - 752001",
  phone1: "9861000000",
  phone2: "9437000000",
  displayPhone1: "+91 98610 00000",
  displayPhone2: "+91 94370 00000",
};

const faqData = [
  {
    id: 1,
    question: "Are family tour packages available from Puri & across Odisha?",
    answer:
      "Yes. Jagannath Tour & Hub offers comfortable travel options for families, couples, and groups. You can choose a suitable car, Force Urbania, tempo traveller, or larger vehicle depending on your group size, destination, and travel plans."
  },
  {
    id: 2,
    question: "Where can I get cab and group travel service in Puri & Odisha?",
    answer:
      "You can book with Jagannath Tour & Hub on Grand Road, Puri for local sightseeing, temple and beach visits, Konark and Chilika excursions, airport/station transfers, and outstation journeys across Odisha."
  },
  {
    id: 3,
    question: "Do you provide outstation travel services from Puri?",
    answer:
      "Yes. We provide one-way and round-trip vehicle services from Puri to popular destinations across Odisha, including Konark, Chilika Lake, Bhubaneswar, Cuttack, and coastal or pilgrimage routes."
  },
  {
    id: 4,
    question: "Is Force Urbania or Tempo Traveller available for full-day booking?",
    answer:
      "Yes. Force Urbania luxury vans and tempo travellers are available for full-day bookings, family yatras, celebrations, group sightseeing, and longer Odisha journeys with multiple seating options."
  },
  {
    id: 5,
    question: "How is the travel and vehicle pricing calculated?",
    answer:
      "Pricing depends on the selected vehicle, travelling hours, kilometres, trip duration, route, and group size. We keep pricing clear and straightforward so you know your estimated trip cost before confirming."
  },
  {
    id: 6,
    question: "How can I book a tempo traveller or Urbania with Jagannath Tour & Hub?",
    answer:
      "Booking is simple. Share your travel date, destination, pickup point in Puri or Odisha, and passenger count with our Puri travel desk, and we will suggest a suitable vehicle and available options."
  },
  {
    id: 7,
    question: "Are experienced local drivers provided?",
    answer:
      "Yes. Our drivers are selected for their driving experience and familiarity with Puri routes, coastal highways, and tourist destinations across Odisha."
  },
  {
    id: 8,
    question: "Is group transport available for family yatras and outings?",
    answer:
      "Yes. Force Urbania vans, tempo travellers, SUVs, and coaches are available for family holidays, temple pilgrimages, sightseeing, and group travel based on passenger count and luggage needs."
  },
  {
    id: 9,
    question: "What makes Jagannath Tour & Hub helpful for Puri & Odisha travellers?",
    answer:
      "We focus on making every journey smooth from booking to drop-off. You can explore Puri, travel Odisha, and create lasting memories with clear vehicle options and responsive local support."
  },
  {
    id: 10,
    question: "Can I book a vehicle for full-day sightseeing around Puri?",
    answer:
      "Yes. Full-day rentals are available for Puri sightseeing, Shree Jagannath Temple and beach visits, Konark Sun Temple, Chilika Lake, and airport or railway station transfers."
  }
];

const Frequently = () => {
  const [openIds, setOpenIds] = useState([1]);

  const toggleAccordion = (id) => {
    setOpenIds((prev) =>
      prev.includes(id)
        ? prev.filter((item) => item !== id)
        : [...prev, id]
    );
  };

  const leftColumn = faqData.filter((_, index) => index % 2 === 0);
  const rightColumn = faqData.filter((_, index) => index % 2 !== 0);

  const renderFaqItem = (item) => {
    const isOpen = openIds.includes(item.id);

    return (
      <article
        key={item.id}
        className={`faq-card ${isOpen ? "open" : ""}`}
      >
        <button
          type="button"
          className="faq-question-btn"
          onClick={() => toggleAccordion(item.id)}
          aria-expanded={isOpen}
          aria-controls={`faq-answer-${item.id}`}
        >
          <span className="faq-question-text">
            {item.question}
          </span>

          <span className="faq-chevron-icon" aria-hidden="true">
            <svg
              viewBox="0 0 24 24"
              width="18"
              height="18"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.2"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <polyline points="6 9 12 15 18 9" />
            </svg>
          </span>
        </button>

        <div
          id={`faq-answer-${item.id}`}
          className="faq-answer-wrapper"
          aria-hidden={!isOpen}
        >
          <div className="faq-answer-content">
            <p>{item.answer}</p>
          </div>
        </div>
      </article>
    );
  };

  return (
    <section className="faq-section">
      <div className="faq-container">

        {/* FAQ Header */}
        <header className="faq-header">
          <span className="faq-pill-label">
            ✦ {BUSINESS.name} • Puri &amp; Odisha FAQ ✦
          </span>

          <h1 className="faq-main-title">
            Puri &amp; Odisha Travel <span>Frequently Asked Questions</span>
          </h1>

          <p className="faq-subtitle">
            Find answers about cab services, Force Urbania &amp; tempo
            travellers, family tours, outstation trips, and Odisha travel
            bookings with <strong>{BUSINESS.name}</strong>.
          </p>
        </header>

        {/* Intro Content */}
        <div className="faq-intro-content">
          <h2>
            Tour &amp; Travel Hub in <span>Puri, Odisha</span>
          </h2>

          <p>
            Explore Puri, travel Odisha, and create lasting memories when your
            transport is comfortable, dependable, and suited to your group.{" "}
            <strong>{BUSINESS.name}</strong> provides cars, Force Urbania vans,
            tempo travellers, and coaches for sightseeing, family holidays,
            pilgrimages, and outstation journeys.
          </p>

          <p>
            Based on Grand Road in <strong>{BUSINESS.address}</strong>, we help
            travellers select a vehicle according to their destination,
            passenger count, and trip duration across Puri and Odisha.
          </p>

          <p>
            If you are planning <strong>Odisha tourism packages with price</strong>{" "}
            clarity, final costs vary by destination, number of days, vehicle
            choice, and sightseeing plan. Contact our Puri desk with your travel
            details to discuss options.
          </p>
        </div>

        {/* FAQ Grid */}
        <div className="faq-grid">
          <div className="faq-column">
            {leftColumn.map(renderFaqItem)}
          </div>

          <div className="faq-column">
            {rightColumn.map(renderFaqItem)}
          </div>
        </div>

        {/* Bottom Content */}
        <div className="faq-bottom-content">
          <span className="faq-bottom-label">
            Plan Your Puri &amp; Odisha Journey
          </span>

          <h2>
            Travel Comfortably Across <span>Puri &amp; Odisha</span>
          </h2>

          <p>
            From Puri temple and beach visits to multi-day Odisha tours,{" "}
            <strong>{BUSINESS.name}</strong> offers practical vehicle choices for
            families and groups. Plan trips to Puri, Konark, Chilika Lake,
            Bhubaneswar, and other Odisha destinations with a vehicle matched to
            your itinerary.
          </p>

          <p>
            For booking enquiries, vehicle availability, or tour package
            details, speak with our Puri travel team and share your destination,
            travel date, and passenger count.
          </p>

          <div className="faq-contact-buttons">
            <a href={`tel:+91${BUSINESS.phone1}`}>
              Call {BUSINESS.displayPhone1}
            </a>

            <a href={`tel:+91${BUSINESS.phone2}`}>
              Call {BUSINESS.displayPhone2}
            </a>
          </div>
        </div>

      </div>
    </section>
  );
};

export default Frequently;