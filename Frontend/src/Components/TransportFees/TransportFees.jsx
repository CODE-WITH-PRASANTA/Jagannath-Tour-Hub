import React from "react";
import { Helmet } from "react-helmet-async";
import "./TransportFees.css";

/* =========================================================
   BUSINESS INFORMATION — PURI HUB
========================================================= */

const BUSINESS = {
  name: "Jagannath Tour & Hub",
  address: "Grand Road, Puri, Odisha - 752001",
  phones: ["9861000000", "9437000000"],
  displayPhones: ["+91 98610 00000", "+91 94370 00000"],
  city: "Puri",
  state: "Odisha",
  pin: "752001",
};

/* =========================================================
   SEO STRUCTURED DATA
========================================================= */

const structuredData = {
  "@context": "https://schema.org",
  "@type": "TravelAgency",
  name: BUSINESS.name,
  url: "https://www.jagannathtourhub.com/transport-fees",
  telephone: ["+919861000000", "+919437000000"],
  address: {
    "@type": "PostalAddress",
    streetAddress: BUSINESS.address,
    addressLocality: BUSINESS.city,
    addressRegion: BUSINESS.state,
    postalCode: BUSINESS.pin,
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
  description:
    "Jagannath Tour & Hub is a trusted tour and travel agency in Puri and across Odisha offering transparent transport tariffs, tour packages, local sightseeing, airport transfers, and comfortable vehicles for families, groups, and special occasions.",
};

/* =========================================================
   TRANSPORT TARIFF DATA
========================================================= */

const TRANSPORT_TARIFFS = [
  {
    vehicle: "Swift Dzire / Aura / Xcent",
    tenHrs: "2,500",
    eightHrs: "2,200",
    fourHrs: "1,600",
    extraHrs: "120",
    extraKm: "13",
  },
  {
    vehicle: "Ertiga",
    tenHrs: "3,500",
    eightHrs: "3,000",
    fourHrs: "2,500",
    extraHrs: "150",
    extraKm: "15",
  },
  {
    vehicle: "Toyota Innova",
    tenHrs: "4,000",
    eightHrs: "3,000",
    fourHrs: "2,800",
    extraHrs: "180",
    extraKm: "17",
  },
  {
    vehicle: "Toyota Innova Crysta",
    tenHrs: "4,500",
    eightHrs: "4,000",
    fourHrs: "3,500",
    extraHrs: "200",
    extraKm: "20",
    featured: true,
  },
  {
    vehicle: "Honda City / Verna",
    tenHrs: "5,000",
    eightHrs: "4,500",
    fourHrs: "4,000",
    extraHrs: "200",
    extraKm: "18",
  },
  {
    vehicle: "13 Seater Traveller",
    tenHrs: "5,000",
    eightHrs: "4,500",
    fourHrs: "4,000",
    extraHrs: "220",
    extraKm: "28",
  },
  {
    vehicle: "17 Seater Traveller",
    tenHrs: "5,500",
    eightHrs: "5,000",
    fourHrs: "4,500",
    extraHrs: "250",
    extraKm: "30",
  },
  {
    vehicle: "25 Seater Traveller",
    tenHrs: "7,500",
    eightHrs: "7,000",
    fourHrs: "6,500",
    extraHrs: "350",
    extraKm: "45",
  },
  {
    vehicle: "10 Seater Urbania",
    tenHrs: "11,000",
    eightHrs: "10,000",
    fourHrs: "—",
    extraHrs: "500",
    extraKm: "50",
  },
  {
    vehicle: "12 Seater Urbania",
    tenHrs: "12,000",
    eightHrs: "11,000",
    fourHrs: "—",
    extraHrs: "500",
    extraKm: "60",
  },
  {
    vehicle: "17 Seater Urbania",
    tenHrs: "13,000",
    eightHrs: "12,000",
    fourHrs: "—",
    extraHrs: "500",
    extraKm: "65",
  },
  {
    vehicle: "13 SML Coach A/C",
    tenHrs: "9,000",
    eightHrs: "8,000",
    fourHrs: "7,500",
    extraHrs: "500",
    extraKm: "45",
  },
  {
    vehicle: "19 SML Coach A/C",
    tenHrs: "11,000",
    eightHrs: "10,000",
    fourHrs: "9,000",
    extraHrs: "600",
    extraKm: "55",
  },
  {
    vehicle: "22 SML Coach A/C",
    tenHrs: "14,000",
    eightHrs: "13,000",
    fourHrs: "12,000",
    extraHrs: "700",
    extraKm: "55",
  },
  {
    vehicle: "28 SML Coach A/C",
    tenHrs: "18,000",
    eightHrs: "17,000",
    fourHrs: "16,000",
    extraHrs: "800",
    extraKm: "60",
  },
  {
    vehicle: "36 SML Coach A/C",
    tenHrs: "20,000",
    eightHrs: "18,000",
    fourHrs: "17,000",
    extraHrs: "1,000",
    extraKm: "65",
  },
];

/* =========================================================
   TERMS & CONDITIONS
========================================================= */

const TERMS_CONDITIONS = [
  "Toll Tax, Interstate Tax and Parking charges are applicable on an actual basis.",
  "Kilometres and hours will be calculated from garage to garage.",
  "Night halt charges from 10 PM to 6 AM: Light Vehicle - ₹350, Traveller - ₹500, Coach - ₹1,000.",
  "Driver allowance is applicable for outstation trips: Light Vehicle - ₹350, Tempo - ₹500, Coach - ₹1,000.",
  "A vehicle covering below 300 km in a day will be billed according to the applicable local tariff.",
  "For outstation duty, a minimum of 300 km will be charged per day.",
  "Standing AC usage is chargeable.",
  "If a booking is cancelled before 24 hours of the scheduled time, 20% of the total billing will be charged.",
  "While travelling on Ghat roads, the air-conditioning may need to remain switched off for vehicle safety and operating conditions.",
  "All disputes are subject to Puri legal jurisdiction only.",
];

/* =========================================================
   TABLE HEADERS
========================================================= */

const tableHeaders = [
  { key: "vehicle", label: "Vehicle A/C" },
  { key: "tenHrs", label: "10 Hrs. / 100 Km (Rs.)" },
  { key: "eightHrs", label: "8 Hrs. / 80 Km (Rs.)" },
  { key: "fourHrs", label: "4 Hrs. / 40 Km (Rs.)" },
  { key: "extraHrs", label: "Extra Hrs. (Rs.)" },
  { key: "extraKm", label: "Extra Km (Rs.)" },
];

/* =========================================================
   COMPONENT
========================================================= */

const TransportFees = () => {
  return (
    <main className="transport-fees-page">
      {/* =====================================================
          SEO
      ===================================================== */}

      <Helmet>
        <title>
          Transport Tariff in Puri &amp; Odisha | Cab, Tempo &amp; Coach Rates | Jagannath Tour &amp; Hub
        </title>

        <meta
          name="description"
          content="Jagannath Tour & Hub is a trusted tour and travel agency in Puri offering transparent transport tariffs, tour packages, local cab rentals, outstation vehicles, tempo travellers, Urbania vans, and coaches across Puri and Odisha."
        />

        <meta
          name="keywords"
          content="Jagannath Tour & Hub, transport tariff Puri, cab rental Puri Odisha, Puri tour packages, tempo traveller Puri, Urbania rental Puri, bus rental Puri, outstation travel Odisha"
        />

        <meta name="author" content="Jagannath Tour & Hub" />
        <meta name="robots" content="index, follow" />
        <meta name="language" content="English" />
        <meta name="geo.region" content="IN-OR" />
        <meta name="geo.placename" content="Puri, Odisha" />
        <meta name="theme-color" content="#0b2154" />

        <link
          rel="canonical"
          href="https://www.jagannathtourhub.com/transport-fees"
        />

        <meta property="og:type" content="website" />
        <meta
          property="og:title"
          content="Transport Tariff in Puri &amp; Odisha | Jagannath Tour &amp; Hub"
        />
        <meta
          property="og:description"
          content="Explore transparent transport tariffs and dependable travel services from Jagannath Tour & Hub in Puri and across Odisha."
        />
        <meta
          property="og:url"
          content="https://www.jagannathtourhub.com/transport-fees"
        />
        <meta property="og:site_name" content="Jagannath Tour & Hub" />
        <meta property="og:locale" content="en_IN" />

        <meta name="twitter:card" content="summary_large_image" />
        <meta
          name="twitter:title"
          content="Transport Tariff in Puri &amp; Odisha | Jagannath Tour &amp; Hub"
        />
        <meta
          name="twitter:description"
          content="Transparent transport tariffs, tour packages, and cab services in Puri and Odisha."
        />

        <script type="application/ld+json">
          {JSON.stringify(structuredData)}
        </script>
      </Helmet>

      {/* =====================================================
          HERO HEADER
      ===================================================== */}

      <section className="transport-fees-header">
        <div className="transport-fees-header-glow" />

        <span className="transport-fees-subtitle">
          ✦ {BUSINESS.name.toUpperCase()} • PURI &amp; ODISHA ✦
        </span>

        <h1 className="transport-fees-title">
          Puri &amp; Odisha <span>Transport Tariff</span>
        </h1>

        <div className="transport-fees-title-line">
          <span />
          <i />
          <span />
        </div>

        <p className="transport-fees-header-description">
          Explore Puri, travel Odisha, and create lasting memories with{" "}
          <strong>{BUSINESS.name}</strong>. We offer comfortable sedans,
          SUVs, Tempo Travellers, Urbania vans, and coaches for temple
          darshan, Puri &amp; Konark sightseeing, Chilika Lake trips,
          airport transfers, family holidays, and outstation journeys.
        </p>

        <div className="transport-fees-business-info">
          <div className="transport-fees-business-item">
            <span>📍</span>
            <p>{BUSINESS.address}</p>
          </div>

          <div className="transport-fees-business-item">
            <span>☎</span>
            <p>
              <a href={`tel:+91${BUSINESS.phones[0]}`}>
                {BUSINESS.displayPhones[0]}
              </a>
              <span className="transport-fees-phone-separator">|</span>
              <a href={`tel:+91${BUSINESS.phones[1]}`}>
                {BUSINESS.displayPhones[1]}
              </a>
            </p>
          </div>
        </div>
      </section>

      {/* =====================================================
          INTRO CONTENT
      ===================================================== */}

      <section className="transport-fees-intro">
        <div className="transport-fees-intro-inner">
          <span className="transport-fees-intro-label">
            TRAVEL SERVICES IN PURI &amp; ODISHA
          </span>

          <h2>
            Tour Packages &amp; Fleet Tariff in <span>Puri</span>
          </h2>

          <p>
            Looking for dependable transportation for your Puri or Odisha trip?{" "}
            <strong>{BUSINESS.name}</strong> provides clear, practical travel
            options for individuals, families, pilgrimage groups, and events.
            From clean AC sedans and spacious SUVs to Tempo Travellers, Urbania
            vans, and coaches, you can select the right vehicle for your group
            size and route.
          </p>

          <p>
            Based on Grand Road in Puri, we understand local temple darshan
            timings, coastal routes toward Konark and Chilika Lake, and
            airport or railway station transfers across Puri and Bhubaneswar.
          </p>

          <p>
            Our tariff table outlines hourly and kilometer rates upfront so you
            can plan your itinerary with confidence, with tolls, parking, and
            outstation allowances clearly explained.
          </p>
        </div>
      </section>

      {/* =====================================================
          TARIFF SECTION
      ===================================================== */}

      <section className="transport-fees-tariff-section">
        <div className="transport-fees-tariff-wrapper">
          <div className="transport-fees-tariff-banner">
            <div className="transport-fees-banner-shine" />

            <span className="transport-fees-banner-text">
              PURI &amp; ODISHA — LOCAL &amp; OUTSTATION
            </span>

            <span className="transport-fees-banner-distance">
              (300 Km Per Day)
            </span>
          </div>

          {/* =================================================
              DESKTOP TABLE
          ================================================= */}

          <div className="transport-fees-table-container">
            <table className="transport-fees-table">
              <thead>
                <tr>
                  {tableHeaders.map((header) => (
                    <th
                      key={header.key}
                      className={`transport-fees-th transport-fees-th-${header.key}`}
                    >
                      {header.label}
                    </th>
                  ))}
                </tr>
              </thead>

              <tbody>
                {TRANSPORT_TARIFFS.map((item, index) => (
                  <tr
                    key={`${item.vehicle}-${index}`}
                    className={
                      item.featured ? "transport-fees-featured-row" : ""
                    }
                  >
                    <td className="transport-fees-vehicle-cell">
                      <span className="transport-fees-vehicle-name">
                        {item.vehicle}
                      </span>

                      {item.featured && (
                        <span className="transport-fees-popular-badge">
                          Popular
                        </span>
                      )}
                    </td>

                    <td>{item.tenHrs}</td>
                    <td>{item.eightHrs}</td>
                    <td
                      className={
                        item.fourHrs === "—" ? "transport-fees-na" : ""
                      }
                    >
                      {item.fourHrs}
                    </td>
                    <td>{item.extraHrs}</td>
                    <td>{item.extraKm}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* =================================================
              MOBILE CARDS
          ================================================= */}

          <div className="transport-fees-mobile-list">
            {TRANSPORT_TARIFFS.map((item, index) => (
              <article
                key={`mobile-${item.vehicle}-${index}`}
                className={`transport-fees-mobile-card ${
                  item.featured
                    ? "transport-fees-mobile-card-featured"
                    : ""
                }`}
              >
                <div className="transport-fees-mobile-card-head">
                  <div className="transport-fees-mobile-vehicle">
                    <span className="transport-fees-mobile-vehicle-label">
                      Vehicle A/C
                    </span>

                    <h3>{item.vehicle}</h3>
                  </div>

                  {item.featured && (
                    <span className="transport-fees-mobile-badge">
                      Popular
                    </span>
                  )}
                </div>

                <div className="transport-fees-mobile-price-grid">
                  <div className="transport-fees-mobile-price">
                    <span>10 Hrs. / 100 Km</span>
                    <strong>₹{item.tenHrs}</strong>
                  </div>

                  <div className="transport-fees-mobile-price">
                    <span>8 Hrs. / 80 Km</span>
                    <strong>₹{item.eightHrs}</strong>
                  </div>

                  <div className="transport-fees-mobile-price">
                    <span>4 Hrs. / 40 Km</span>
                    <strong>
                      {item.fourHrs === "—" ? "—" : `₹${item.fourHrs}`}
                    </strong>
                  </div>

                  <div className="transport-fees-mobile-price">
                    <span>Extra Hours</span>
                    <strong>₹{item.extraHrs}</strong>
                  </div>

                  <div className="transport-fees-mobile-price">
                    <span>Extra Km</span>
                    <strong>₹{item.extraKm}</strong>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* =====================================================
          SERVICE HIGHLIGHTS
      ===================================================== */}

      <section className="transport-fees-service-section">
        <div className="transport-fees-service-wrapper">
          <div className="transport-fees-service-heading">
            <span>✦ TRAVEL WITH CONFIDENCE ✦</span>

            <h2>Travel solutions for every journey</h2>

            <p>
              From Puri temple and beach sightseeing to longer Odisha group
              tours, our vehicles are planned around comfort, punctuality, and
              convenience.
            </p>
          </div>

          <div className="transport-fees-service-grid">
            <article className="transport-fees-service-card">
              <div className="transport-fees-service-icon">01</div>

              <h3>Puri Local &amp; Sightseeing</h3>

              <p>
                Comfortable cars for Puri darshan, beach visits, Konark Sun
                Temple, Chilika Lake, and station or airport transfers.
              </p>
            </article>

            <article className="transport-fees-service-card">
              <div className="transport-fees-service-icon">02</div>

              <h3>Outstation Trips</h3>

              <p>
                Choose from sedans, SUVs, travellers, and coaches for family
                holidays and multi-day tours across Odisha.
              </p>
            </article>

            <article className="transport-fees-service-card">
              <div className="transport-fees-service-icon">03</div>

              <h3>Group Transportation</h3>

              <p>
                Spacious Tempo Travellers, Urbania vans, and SML coaches for
                family yatras, group outings, and special events.
              </p>
            </article>
          </div>
        </div>
      </section>

      {/* =====================================================
          TERMS & CONDITIONS
      ===================================================== */}

      <section className="transport-fees-terms-section">
        <div className="transport-fees-terms-wrapper">
          <div className="transport-fees-terms-heading-area">
            <span className="transport-fees-terms-mini">
              ✦ IMPORTANT INFORMATION ✦
            </span>

            <h2 className="transport-fees-terms-title">Terms &amp; Conditions</h2>

            <div className="transport-fees-terms-line" />
          </div>

          <div className="transport-fees-terms-list">
            {TERMS_CONDITIONS.map((term, index) => (
              <div className="transport-fees-term-item" key={index}>
                <div className="transport-fees-check-icon">
                  <svg viewBox="0 0 24 24" aria-hidden="true">
                    <circle cx="12" cy="12" r="10" />
                    <path d="M7 12.5l3.2 3L17 8.5" />
                  </svg>
                </div>

                <p>{term}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* =====================================================
          CONTACT CTA
      ===================================================== */}

      <section className="transport-fees-contact-section">
        <div className="transport-fees-contact-card">
          <span>PLAN YOUR NEXT JOURNEY</span>

          <h2>Need a vehicle for your Puri or Odisha trip?</h2>

          <p>
            Talk to {BUSINESS.name} on Grand Road, Puri for vehicle
            availability, custom tour quotes, and instant booking assistance.
          </p>

          <div className="transport-fees-contact-buttons">
            <a
              href={`tel:+91${BUSINESS.phones[0]}`}
              className="transport-fees-contact-btn"
            >
              Call {BUSINESS.displayPhones[0]}
            </a>

            <a
              href={`tel:+91${BUSINESS.phones[1]}`}
              className="transport-fees-contact-btn transport-fees-contact-btn-outline"
            >
              Call {BUSINESS.displayPhones[1]}
            </a>
          </div>
        </div>
      </section>

      {/* =====================================================
          BOTTOM DECORATION
      ===================================================== */}

      <div className="transport-fees-bottom-decoration">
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

export default TransportFees;