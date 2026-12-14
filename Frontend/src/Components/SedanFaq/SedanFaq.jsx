import React, { useId, useState } from "react";
import "./SedanFaq.css";

/* ---------------------------------------------------------------------------
   FAQ Data
--------------------------------------------------------------------------- */

const FAQS = [
  {
    q: "Why choose Jagannath Tour & Hub as a tour and travel agency in Puri?",
    a: "Jagannath Tour & Hub provides comfortable AC cars, experienced local drivers, Shree Jagannath Temple darshan assistance, airport and railway transfers, and customized travel plans from Puri and Bhubaneswar. We focus on transparent pricing and smooth journeys across Odisha.",
  },
  {
    q: "What Puri and Odisha tour packages do you offer?",
    a: "We offer flexible tour packages covering Puri, Konark, Chilika Lake, Bhubaneswar, Cuttack, and other popular destinations in Odisha. Packages can be customized according to your travel dates, group size, sightseeing plans, and vehicle requirements.",
  },
  {
    q: "Do you provide Odisha tourism packages with clear price options?",
    a: "Yes. We provide Odisha tourism packages with transparent price options based on your destination, number of travelers, trip duration, vehicle type, hotel category, and sightseeing plan. Contact our team with your travel details for a tailored quote.",
  },
  {
    q: "Are your Puri sedan and tour services suitable for family trips?",
    a: "Yes. Our travel services are ideal for families, senior citizens, couples, friends, and corporate groups. We arrange clean, comfortable vehicles and well-paced sightseeing itineraries so you can enjoy your Puri and Odisha trip stress-free.",
  },
  {
    q: "What cab and travel services does Jagannath Tour & Hub provide?",
    a: "Our services include local sedan car rental, outstation cab booking, Bhubaneswar airport pickup and drop, Puri railway station transfers, Odisha sightseeing, family pilgrimage tours, one-way drops, round trips, and customized holiday packages.",
  },
  {
    q: "Can I book a complete Puri, Konark & Chilika sightseeing tour?",
    a: "Absolutely. We help travelers plan complete Puri and Odisha circuits. Depending on your itinerary, we arrange transportation, sightseeing routes, verified stays, and customized travel plans for single-day excursions as well as multi-day tours.",
  },
  {
    q: "What vehicles are available for Puri & Odisha cab bookings?",
    a: "Our fleet includes comfortable AC sedans such as Swift Dzire, Hyundai Aura, Xcent, Honda City, and Verna, along with SUVs and larger group vehicles such as Ertiga, Toyota Innova Crysta, Urbania vans, and Tempo Travellers.",
  },
  {
    q: "How can I contact Jagannath Tour & Hub for a customized package?",
    a: "You can call or message Jagannath Tour & Hub with your destination, travel dates, passenger count, pickup point in Puri or Bhubaneswar, and preferred vehicle. Our travel desk will prepare a practical itinerary for you.",
  },
  {
    q: "What makes a car rental service in Puri and Odisha reliable?",
    a: "Clear hourly and kilometer slabs, well-maintained AC vehicles, punctual local chauffeurs, flexible itinerary changes, and responsive support make all the difference—standards Jagannath Tour & Hub maintains on every booking.",
  },
  {
    q: "Do you offer pickup from Bhubaneswar Airport or Puri Railway Station?",
    a: "Yes. We provide timely 24/7 pickup and drop services from Biju Patnaik International Airport (Bhubaneswar), Puri Railway Station, and hotels across Puri and Bhubaneswar.",
  },
];

/* ---------------------------------------------------------------------------
   Chevron Icon
--------------------------------------------------------------------------- */

const ChevronIcon = () => (
  <svg
    className="faq-item__chevron"
    width="18"
    height="18"
    viewBox="0 0 20 20"
    fill="none"
    aria-hidden="true"
  >
    <path
      d="M5 7.5l5 5 5-5"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);

/* ---------------------------------------------------------------------------
   FAQ Item
--------------------------------------------------------------------------- */

const FaqItem = ({ item, index, isOpen, onToggle }) => {
  const uid = useId();

  const panelId = `faq-panel-${uid}`;
  const buttonId = `faq-button-${uid}`;

  return (
    <div
      className={`faq-item${isOpen ? " faq-item--open" : ""}`}
      style={{ "--stagger": index }}
    >
      <h2 className="faq-item__heading">
        <button
          type="button"
          id={buttonId}
          className="faq-item__trigger"
          aria-expanded={isOpen}
          aria-controls={panelId}
          onClick={() => onToggle(index)}
        >
          <span className="faq-item__question">{item.q}</span>

          <span className="faq-item__icon">
            <ChevronIcon />
          </span>
        </button>
      </h2>

      <div
        className="faq-item__panel"
        id={panelId}
        role="region"
        aria-labelledby={buttonId}
      >
        <div className="faq-item__panel-inner">
          <p className="faq-item__answer">{item.a}</p>
        </div>
      </div>
    </div>
  );
};

/* ---------------------------------------------------------------------------
   SedanFaq
--------------------------------------------------------------------------- */

const SedanFaq = () => {
  const [openIndex, setOpenIndex] = useState(0);

  const handleToggle = (index) => {
    setOpenIndex((current) => (current === index ? null : index));
  };

  return (
    <section
      className="sedan-faq"
      aria-labelledby="travel-faq-title"
    >
      <div className="sedan-faq__bg" aria-hidden="true" />

      <header className="sedan-faq__header">
        <span className="sedan-faq__eyebrow">
          Jagannath Tour &amp; Hub • Puri &amp; Odisha
        </span>

        <h1
          id="travel-faq-title"
          className="sedan-faq__title"
        >
          Frequently Asked Questions — <span>Puri &amp; Odisha Tours</span>
        </h1>

        <p className="sedan-faq__subtitle">
          Planning a trip in Puri or across Odisha? Explore answers about our
          tour packages, AC sedan rentals, sightseeing circuits, outstation
          travel, and airport or station transfers.
        </p>

        <div className="sedan-faq__business">
          <strong>Jagannath Tour &amp; Hub</strong>
          <span>
            Grand Road (Bada Danda), Near Shree Jagannath Temple, Puri, Odisha - 752001
          </span>

          <div className="sedan-faq__phones">
            <a href="tel:+919861000000">+91 98610 00000</a>
            <span>|</span>
            <a href="tel:+919437000000">+91 94370 00000</a>
          </div>
        </div>
      </header>

      <div className="faq-grid">
        {FAQS.map((item, index) => (
          <FaqItem
            key={item.q}
            item={item}
            index={index}
            isOpen={openIndex === index}
            onToggle={handleToggle}
          />
        ))}
      </div>

      <div className="sedan-faq__bottom">
        <p>Planning a Puri darshan or Odisha tour?</p>

        <a
          href="tel:+919861000000"
          className="sedan-faq__cta"
        >
          Talk to Our Puri Travel Desk
        </a>
      </div>
    </section>
  );
};

export default SedanFaq;