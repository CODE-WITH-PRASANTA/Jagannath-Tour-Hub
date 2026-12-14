import React, { useId, useState } from "react";
import "./SuvFaq.css";

/* ---------------------------------------------------------------------------
   Business Information — Puri Hub
--------------------------------------------------------------------------- */

const BUSINESS = {
  name: "Jagannath Tour & Hub",
  address: "Grand Road (Bada Danda), Near Shree Jagannath Temple, Puri, Odisha - 752001",
  phones: ["+91 98610 00000", "+91 94370 00000"],
};

/* ---------------------------------------------------------------------------
   FAQ Data — Puri & Odisha SUV Rentals & Tours
--------------------------------------------------------------------------- */

const FAQS = [
  {
    q: "What types of SUVs and vehicles are available for booking in Puri?",
    a: "Jagannath Tour & Hub offers a spacious fleet of AC SUVs for families, senior citizens, pilgrimage groups, and business travellers. Our options include Maruti Suzuki Ertiga, Toyota Innova, Toyota Innova Crysta, Mahindra Scorpio-N, and Toyota Fortuner for Puri local sightseeing, temple darshan, airport transfers, and outstation journeys.",
  },
  {
    q: "Do you provide customized Puri and Odisha tour packages?",
    a: "Yes. We plan flexible Puri and Odisha tour packages covering Shree Jagannath Temple, Puri Beach, Konark Sun Temple, Chilika Lake (Satapada), Bhubaneswar, and Bhitarkanika based on your travel dates, group size, and preferred vehicle.",
  },
  {
    q: "Why choose Jagannath Tour & Hub for SUV rentals in Puri?",
    a: "We focus on transparent pricing, clean well-maintained AC vehicles, punctual local chauffeurs familiar with Puri and Odisha routes, and responsive travel support from booking to drop-off.",
  },
  {
    q: "Can I book an SUV for local sightseeing in Puri, Konark & Chilika?",
    a: "Absolutely. You can book an Ertiga, Innova, or Innova Crysta for Puri local sightseeing, Konark Sun Temple visits, Chandrabhaga Beach, and Chilika Lake boating excursions with flexible hourly or full-day slabs.",
  },
  {
    q: "Do you provide outstation SUV travel from Puri across Odisha?",
    a: "Yes. We arrange one-way and round-trip outstation SUV journeys from Puri to Bhubaneswar, Cuttack, Gopalpur, Similipal, Daringbadi, and other destinations across Odisha with clear per-day kilometer tariffs.",
  },
  {
    q: "Do you offer Bhubaneswar Airport and Puri Railway Station pickup?",
    a: "Yes. Jagannath Tour & Hub provides 24/7 pickup and drop transfers from Biju Patnaik International Airport (Bhubaneswar) and Puri Railway Station directly to your hotel or destination in Puri.",
  },
  {
    q: "How can I book an SUV with Jagannath Tour & Hub?",
    a: "Booking is quick and simple. Call or WhatsApp us on +91 98610 00000 or +91 94370 00000 with your travel date, pickup location, destination, passenger count, and preferred SUV, and our Puri travel desk will confirm availability and rates right away.",
  },
  {
    q: "Are your SUVs suitable for senior citizens and large family groups?",
    a: "Yes. Models like the Toyota Innova Crysta and Maruti Suzuki Ertiga offer comfortable captain or bench seating, dual/rear AC vents, and generous luggage space, making them ideal for family pilgrimages and multi-day Odisha tours.",
  },
  {
    q: "How are Odisha SUV tour package prices calculated?",
    a: "Pricing depends on your selected SUV model, trip duration, total kilometers covered, toll/parking actuals, and any optional hotel stay inclusions. Share your itinerary with Jagannath Tour & Hub for an itemized quote with zero hidden charges.",
  },
  {
    q: "Can I modify my pickup time or itinerary after booking?",
    a: "Yes. You can adjust your pickup schedule, sightseeing stops, or trip duration by informing our Puri travel desk in advance, subject to vehicle availability.",
  },
];

/* ---------------------------------------------------------------------------
   Chevron Icon
--------------------------------------------------------------------------- */

const ChevronIcon = () => (
  <svg
    className="suv-faq-item__chevron"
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

  const panelId = `suv-faq-panel-${uid}`;
  const buttonId = `suv-faq-button-${uid}`;

  return (
    <article
      className={`suv-faq-item ${
        isOpen ? "suv-faq-item--open" : ""
      }`}
      style={{ "--stagger": index }}
    >
      <h2 className="suv-faq-item__heading">
        <button
          type="button"
          id={buttonId}
          className="suv-faq-item__trigger"
          aria-expanded={isOpen}
          aria-controls={panelId}
          onClick={() => onToggle(index)}
        >
          <span className="suv-faq-item__question">{item.q}</span>

          <span className="suv-faq-item__icon">
            <ChevronIcon />
          </span>
        </button>
      </h2>

      <div
        id={panelId}
        className="suv-faq-item__panel"
        role="region"
        aria-labelledby={buttonId}
      >
        <div className="suv-faq-item__panel-inner">
          <p className="suv-faq-item__answer">{item.a}</p>
        </div>
      </div>
    </article>
  );
};

/* ---------------------------------------------------------------------------
   Main FAQ Component
--------------------------------------------------------------------------- */

const SuvFaq = () => {
  const [openIndex, setOpenIndex] = useState(0);

  const handleToggle = (index) => {
    setOpenIndex((current) => (current === index ? null : index));
  };

  return (
    <section
      className="suv-faq-section"
      aria-labelledby="suv-faq-title"
    >
      <div className="suv-faq-section__bg" aria-hidden="true" />

      {/* Header */}
      <header className="suv-faq-section__header">
        <span className="suv-faq-section__eyebrow">
          Jagannath Tour &amp; Hub • Puri SUV FAQ
        </span>

        <h1 id="suv-faq-title" className="suv-faq-section__title">
          Puri &amp; Odisha SUV Rental <span>FAQs</span>
        </h1>

        <p className="suv-faq-section__subtitle">
          Have questions about SUV rentals, Shree Jagannath Temple darshan
          transfers, Konark &amp; Chilika sightseeing, or outstation Odisha
          trips? Find clear answers below or connect with{" "}
          <strong>{BUSINESS.name}</strong>.
        </p>

        <p className="suv-faq-section__description">
          Explore Puri, travel Odisha, and create lasting memories with{" "}
          <strong>{BUSINESS.name}</strong>. From spacious{" "}
          <strong>7-seater Innova Crysta &amp; Ertiga cabs</strong> to
          customized family pilgrimage packages, our Puri travel desk ensures
          a smooth, transparent journey.
        </p>
      </header>

      {/* Business Details */}
      <div className="suv-faq-business">
        <div className="suv-faq-business__card">
          <span className="suv-faq-business__icon" aria-hidden="true">
            📍
          </span>

          <div>
            <span className="suv-faq-business__label">Puri Office</span>
            <strong>{BUSINESS.name}</strong>
            <p>{BUSINESS.address}</p>
          </div>
        </div>

        <div className="suv-faq-business__card">
          <span className="suv-faq-business__icon" aria-hidden="true">
            📞
          </span>

          <div>
            <span className="suv-faq-business__label">
              Booking &amp; Enquiries
            </span>
            <strong>Call our Puri travel desk</strong>
            <p>
              <a href="tel:+919861000000">{BUSINESS.phones[0]}</a>
              {"  |  "}
              <a href="tel:+919437000000">{BUSINESS.phones[1]}</a>
            </p>
          </div>
        </div>
      </div>

      {/* FAQ List */}
      <div className="suv-faq-grid">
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

      {/* Bottom Content */}
      <div className="suv-faq-bottom">
        <h2>
          Plan Your Next Journey with <span>Jagannath Tour &amp; Hub</span>
        </h2>

        <p>
          Whether you are booking a Puri darshan cab, planning a family trip
          to Konark and Chilika Lake, or arranging a multi-day Odisha SUV tour,
          our Puri team is ready to help with the right vehicle and itinerary.
        </p>

        <div className="suv-faq-bottom__keywords">
          <span>Puri SUV Car Rental</span>
          <span>Innova Crysta &amp; Ertiga in Puri</span>
          <span>Puri Konark Chilika Tour Packages</span>
          <span>Odisha Family &amp; Pilgrimage Tours</span>
        </div>
      </div>
    </section>
  );
};

export default SuvFaq;