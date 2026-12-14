import React, { useState } from "react";
import { Helmet } from "react-helmet-async";
import "./Questionluxury.css";

/* =========================================================
   BUSINESS INFORMATION — PURI HUB
========================================================= */

const BUSINESS = {
  name: "Jagannath Tour & Hub",
  address: "Grand Road, Puri, Odisha - 752001",
  phones: ["+91 98610 00000", "+91 94370 00000"],
  telLinks: ["9861000000", "9437000000"],
};

/* =========================================================
   FAQ DATA — PURI & ODISHA LUXURY & WEDDING CARS
========================================================= */

const FAQ_ITEMS = [
  {
    question: "What luxury and wedding car services does Jagannath Tour & Hub provide?",
    answer:
      "Jagannath Tour & Hub provides luxury cars, wedding cars, sedans, SUVs, Tempo Travellers, Urbania vans, airport and railway station transfers, and customized Puri and Odisha travel arrangements for families, groups, and special occasions.",
  },
  {
    question: "Are you a tour and travel agency in Puri, Odisha?",
    answer:
      "Yes. Jagannath Tour & Hub is a tour and travel agency based on Grand Road in Puri, Odisha. We assist travellers with luxury wedding cars, Puri and Konark sightseeing, Chilika Lake trips, outstation travel, and customized Odisha tour plans.",
  },
  {
    question: "Why choose Jagannath Tour & Hub for luxury and wedding travel?",
    answer:
      "We focus on well-presented vehicles, courteous chauffeurs, punctual coordination, and clear communication. Whether you need a luxury car for a grand wedding entry or a comfortable ride across Puri and Odisha, our team helps plan a smooth experience.",
  },
  {
    question: "Do you provide outstation luxury and family travel across Odisha?",
    answer:
      "Yes. We arrange outstation journeys from Puri to Bhubaneswar, Konark, Chilika Lake, Cuttack, and other destinations across Odisha for family holidays, celebrations, and special trips.",
  },
  {
    question: "What luxury and wedding cars can I book?",
    answer:
      "Our luxury and wedding fleet includes Audi A4, Audi A5, Audi A6, BMW, Jaguar, and Mercedes, alongside comfortable sedans, SUVs, and group vehicles subject to availability for your selected date.",
  },
  {
    question: "Can I book a vehicle for a wedding or reception in Puri & Odisha?",
    answer:
      "Yes. We arrange stylish and comfortable vehicles for groom and bride entries, wedding receptions, family functions, and VIP guest transfers in Puri and across Odisha. Share your date, route, and preferences with our team.",
  },
  {
    question: "Do you provide Bhubaneswar Airport and Puri Railway Station pickup?",
    answer:
      "Yes. Pickup and drop transfers from Biju Patnaik International Airport (Bhubaneswar) and Puri Railway Station to Puri hotels and venues are available with advance booking.",
  },
  {
    question: "Can I arrange group vehicles alongside a wedding or family tour?",
    answer:
      "Yes. Alongside luxury and wedding cars, we can coordinate sedans, SUVs, Tempo Travellers, and Urbania vans for family members and guests travelling together in Puri and Odisha.",
  },
  {
    question: "How can I book a luxury car with Jagannath Tour & Hub?",
    answer:
      "You can call or message Jagannath Tour & Hub directly with your event or travel date, pickup location, destination, and preferred car model. Our Puri travel desk will confirm availability and booking details.",
  },
  {
    question: "Where is Jagannath Tour & Hub located?",
    answer:
      "Our office is on Grand Road, Puri, Odisha - 752001. You can call us on +91 98610 00000 or +91 94370 00000 for luxury car, wedding car, and Puri & Odisha tour enquiries.",
  },
];

/* =========================================================
   STRUCTURED DATA
========================================================= */

const FAQ_SCHEMA = {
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

const BUSINESS_SCHEMA = {
  "@context": "https://schema.org",
  "@type": "TravelAgency",
  name: BUSINESS.name,
  description:
    "Jagannath Tour & Hub is a tour and travel agency in Puri, Odisha providing luxury car rentals, wedding cars, Puri and Odisha tour packages, airport transfers, and customized travel services.",
  telephone: BUSINESS.telLinks.map((phone) => `+91${phone}`),
  address: {
    "@type": "PostalAddress",
    streetAddress: BUSINESS.address,
    addressLocality: "Puri",
    addressRegion: "Odisha",
    postalCode: "752001",
    addressCountry: "IN",
  },
  areaServed: [
    {
      "@type": "City",
      name: "Puri",
    },
    {
      "@type": "City",
      name: "Bhubaneswar",
    },
    {
      "@type": "City",
      name: "Konark",
    },
    {
      "@type": "State",
      name: "Odisha",
    },
  ],
};

/* =========================================================
   COMPONENT
========================================================= */

const Questionluxury = () => {
  const [openIndices, setOpenIndices] = useState([0]);

  const toggleAccordion = (index) => {
    setOpenIndices((current) =>
      current.includes(index)
        ? current.filter((item) => item !== index)
        : [...current, index]
    );
  };

  return (
    <main className="question-luxury-page">
      {/* =====================================================
         SEO
      ===================================================== */}

      <Helmet>
        <title>
          Luxury &amp; Wedding Car FAQs in Puri &amp; Odisha | Jagannath Tour &amp; Hub
        </title>

        <meta
          name="description"
          content="Find answers to common questions about luxury cars, wedding cars, and Puri & Odisha travel services from Jagannath Tour & Hub on Grand Road, Puri."
        />

        <meta
          name="keywords"
          content="Jagannath Tour & Hub, luxury car FAQ Puri, wedding car rental Puri Odisha, Puri travel agency, Grand Road Puri tour hub, Audi BMW Jaguar Mercedes Puri"
        />

        <meta name="author" content={BUSINESS.name} />
        <meta name="robots" content="index, follow" />
        <meta name="geo.region" content="IN-OR" />
        <meta name="geo.placename" content="Puri, Odisha" />

        <meta property="og:type" content="website" />
        <meta
          property="og:title"
          content="Luxury &amp; Wedding Car FAQs in Puri | Jagannath Tour &amp; Hub"
        />
        <meta
          property="og:description"
          content="Explore frequently asked questions about Jagannath Tour & Hub in Puri, Odisha for luxury cars, wedding cars, and tour packages."
        />
        <meta property="og:site_name" content={BUSINESS.name} />
        <meta property="og:locale" content="en_IN" />

        <meta name="twitter:card" content="summary_large_image" />
        <meta
          name="twitter:title"
          content="Luxury &amp; Wedding Car FAQs in Puri | Jagannath Tour &amp; Hub"
        />
        <meta
          name="twitter:description"
          content="Frequently asked questions about luxury cars, wedding cars, and Puri & Odisha travel services."
        />

        <script type="application/ld+json">
          {JSON.stringify(FAQ_SCHEMA)}
        </script>

        <script type="application/ld+json">
          {JSON.stringify(BUSINESS_SCHEMA)}
        </script>
      </Helmet>

      {/* =====================================================
         HEADER SECTION
      ===================================================== */}

      <section className="question-luxury-header">
        <div className="question-luxury-header-glow" />

        <span className="question-luxury-subtitle">
          ✦ {BUSINESS.name.toUpperCase()} • PURI &amp; ODISHA ✦
        </span>

        <h1 className="question-luxury-title">
          Luxury &amp; Wedding Cars in <span>Puri &amp; Odisha</span>
          <br />
          <span>Frequently Asked Questions</span>
        </h1>

        <div className="question-luxury-title-line">
          <span />
          <i />
          <span />
        </div>

        <p className="question-luxury-description">
          Explore Puri, travel Odisha, and create lasting memories with{" "}
          <strong>{BUSINESS.name}</strong>. Find helpful answers about our
          luxury cars, wedding car bookings, Puri &amp; Odisha tour plans, and
          guest transportation services.
        </p>

        {/* BUSINESS INFO */}

        <div className="question-luxury-business-info">
          <div className="question-luxury-business-item">
            <span className="question-luxury-business-label">TRAVEL HUB</span>
            <strong>{BUSINESS.name}</strong>
          </div>

          <div className="question-luxury-business-item">
            <span className="question-luxury-business-label">LOCATION</span>
            <strong>{BUSINESS.address}</strong>
          </div>

          <div className="question-luxury-business-item">
            <span className="question-luxury-business-label">CALL US</span>
            <strong>
              {BUSINESS.phones[0]} | {BUSINESS.phones[1]}
            </strong>
          </div>
        </div>
      </section>

      {/* =====================================================
         INTRO SECTION
      ===================================================== */}

      <section className="question-luxury-intro-section">
        <div className="question-luxury-container">
          <div className="question-luxury-intro-card">
            <span className="question-luxury-intro-label">
              ✦ PLAN YOUR CELEBRATION &amp; JOURNEY ✦
            </span>

            <h2>
              Luxury &amp; Wedding Car Support in <span>Puri</span>
            </h2>

            <p>
              <strong>{BUSINESS.name}</strong> helps make weddings, family
              celebrations, and Puri &amp; Odisha journeys smooth and memorable.
              From executive sedans and grand wedding cars to guest transport
              vehicles, our team coordinates each booking around your schedule.
            </p>

            <p>
              Operating from Grand Road in Puri, Odisha, we understand local
              venues, temple and coastal routes, and airport or railway
              station transfers so you can focus on your occasion.
            </p>

            <p>
              Reach out to <strong>{BUSINESS.name}</strong> with your event or
              travel date to check vehicle availability and plan your trip.
            </p>
          </div>
        </div>
      </section>

      {/* =====================================================
         FAQ GRID SECTION
      ===================================================== */}

      <section className="question-luxury-content-section">
        <div className="question-luxury-container">
          <div className="question-luxury-section-heading">
            <span>✦ COMMON TRAVEL QUESTIONS ✦</span>
            <h2>Everything You Need to Know</h2>
            <p>
              Quick answers to common questions about our luxury cars, wedding
              bookings, and Puri &amp; Odisha services.
            </p>
          </div>

          <div className="question-luxury-grid">
            {FAQ_ITEMS.map((item, index) => {
              const isOpen = openIndices.includes(index);

              return (
                <div
                  key={`faq-${index}`}
                  className={`question-luxury-card ${
                    isOpen ? "question-luxury-card-active" : ""
                  }`}
                >
                  <button
                    type="button"
                    className="question-luxury-card-question"
                    onClick={() => toggleAccordion(index)}
                    aria-expanded={isOpen}
                    aria-controls={`faq-answer-${index}`}
                  >
                    <span>{item.question}</span>

                    <div className="question-luxury-icon-wrapper">
                      <svg
                        className="question-luxury-chevron"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2.5"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        aria-hidden="true"
                      >
                        <polyline points="6 9 12 15 18 9" />
                      </svg>
                    </div>
                  </button>

                  <div
                    id={`faq-answer-${index}`}
                    className="question-luxury-card-answer-wrapper"
                    style={{
                      maxHeight: isOpen ? "320px" : "0px",
                    }}
                  >
                    <div className="question-luxury-card-answer">
                      <p>{item.answer}</p>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* =====================================================
         CONTACT CTA
      ===================================================== */}

      <section className="question-luxury-contact-section">
        <div className="question-luxury-contact-card">
          <span>✦ READY TO TRAVEL? ✦</span>

          <h2>Let&apos;s Plan Your Journey in Puri &amp; Odisha</h2>

          <p>
            Share your event or travel date, pickup location, destination, and
            preferred vehicle. Our Puri team will help arrange your ride.
          </p>

          <div className="question-luxury-contact-details">
            <a href={`tel:+91${BUSINESS.telLinks[0]}`}>
              <span>Call</span>
              {BUSINESS.phones[0]}
            </a>

            <a href={`tel:+91${BUSINESS.telLinks[1]}`}>
              <span>Call</span>
              {BUSINESS.phones[1]}
            </a>
          </div>

          <p className="question-luxury-address">{BUSINESS.address}</p>
        </div>
      </section>

      {/* =====================================================
         BOTTOM DECORATION
      ===================================================== */}

      <div className="question-luxury-bottom-decoration">
        <span />
        <div>
          <i />
          <i />
          <i />
        </div>
        <span />
      </div>
    </main>
  );
};

export default Questionluxury;