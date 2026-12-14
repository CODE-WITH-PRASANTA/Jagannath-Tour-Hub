import React from "react";
import "./TransportTariff.css";

const BUSINESS = {
  name: "Jagannath Tour & Hub",
  address: "Grand Road, Puri, Odisha - 752001",
  phone1: "9861000000",
  phone2: "9437000000",
  displayPhone1: "+91 98610 00000",
  displayPhone2: "+91 94370 00000",
};

const tariffData = [
  {
    vehicle: "Swift Dzire / Aura / Xcent",
    hrs10: "2,500",
    hrs8: "2,200",
    hrs4: "1,600",
    extraHr: "120",
    extraKm: "13",
  },
  {
    vehicle: "Ertiga",
    hrs10: "3,500",
    hrs8: "3,000",
    hrs4: "2,500",
    extraHr: "150",
    extraKm: "15",
  },
  {
    vehicle: "Toyota Innova",
    hrs10: "4,000",
    hrs8: "3,000",
    hrs4: "2,800",
    extraHr: "180",
    extraKm: "17",
  },
  {
    vehicle: "Toyota Innova Crysta",
    hrs10: "4,500",
    hrs8: "4,000",
    hrs4: "3,500",
    extraHr: "200",
    extraKm: "20",
  },
  {
    vehicle: "Honda City / Verna",
    hrs10: "5,000",
    hrs8: "4,500",
    hrs4: "4,000",
    extraHr: "200",
    extraKm: "18",
  },
  {
    vehicle: "13 Seater Traveller",
    hrs10: "5,000",
    hrs8: "4,500",
    hrs4: "4,000",
    extraHr: "220",
    extraKm: "28",
  },
  {
    vehicle: "17 Seater Traveller",
    hrs10: "5,500",
    hrs8: "5,000",
    hrs4: "4,500",
    extraHr: "250",
    extraKm: "30",
  },
  {
    vehicle: "25 Seater Traveller",
    hrs10: "7,500",
    hrs8: "7,000",
    hrs4: "6,500",
    extraHr: "350",
    extraKm: "45",
  },
  {
    vehicle: "10 Seater Urbania",
    hrs10: "11,000",
    hrs8: "10,000",
    hrs4: "—",
    extraHr: "500",
    extraKm: "50",
  },
  {
    vehicle: "12 Seater Urbania",
    hrs10: "12,000",
    hrs8: "11,000",
    hrs4: "—",
    extraHr: "500",
    extraKm: "60",
  },
  {
    vehicle: "17 Seater Urbania",
    hrs10: "13,000",
    hrs8: "12,000",
    hrs4: "—",
    extraHr: "500",
    extraKm: "65",
  },
  {
    vehicle: "13 SML Coach A/C",
    hrs10: "9,000",
    hrs8: "8,000",
    hrs4: "7,500",
    extraHr: "500",
    extraKm: "45",
  },
  {
    vehicle: "19 SML Coach A/C",
    hrs10: "11,000",
    hrs8: "10,000",
    hrs4: "9,000",
    extraHr: "600",
    extraKm: "55",
  },
  {
    vehicle: "22 SML Coach A/C",
    hrs10: "14,000",
    hrs8: "13,000",
    hrs4: "12,000",
    extraHr: "700",
    extraKm: "55",
  },
  {
    vehicle: "28 SML Coach A/C",
    hrs10: "18,000",
    hrs8: "17,000",
    hrs4: "16,000",
    extraHr: "800",
    extraKm: "60",
  },
  {
    vehicle: "36 SML Coach A/C",
    hrs10: "20,000",
    hrs8: "18,000",
    hrs4: "17,000",
    extraHr: "1,000",
    extraKm: "65",
  },
];

const termsData = [
  "Toll Tax, Interstate Tax and Parking charges are applicable on actual basis.",
  "Kilometres and hours are calculated from Garage to Garage.",
  "Night Halt Charges from 10 PM to 6 AM: Light Vehicle – ₹350, Traveller – ₹500, Coach – ₹1,000.",
  "Driver Allowance for outstation trips: Light Vehicle – ₹350, Tempo – ₹500, Coach – ₹1,000.",
  "A vehicle covering below 300 km in a day will be billed as per the applicable local tariff.",
  "For outstation duty, a minimum of 300 km is charged per day.",
  "Standing AC charges are applicable where required.",
  "If a booking is cancelled within 24 hours of the scheduled time, 20% of the total billing will be charged.",
  "While travelling on Ghat roads, Air-Conditioning may remain switched off for safety and vehicle performance.",
  "All disputes are subject to Puri legal jurisdiction only.",
  <>
    For <strong>Force Urbania &amp; Group Travel in Puri &amp; Odisha</strong>,
    toll tax, interstate tax, and parking charges are billed separately as per
    actual cost.
  </>,
];

const TransportTariff = () => {
  return (
    <main className="TransportTariff">
      <div className="TransportTariff-container">
        {/* =====================================================
            HEADER
        ===================================================== */}
        <header className="TransportTariff-header">
          <span className="TransportTariff-tagline">
            ✦ {BUSINESS.name} • Puri &amp; Odisha ✦
          </span>

          <h1 className="TransportTariff-title">
            Puri &amp; Odisha <span>Transport Tariff</span>
          </h1>

          <p className="TransportTariff-intro">
            Explore Puri, travel Odisha, and create lasting memories with{" "}
            <strong>{BUSINESS.name}</strong>. We provide practical vehicle options
            and transparent transport tariffs for individuals, families, and
            groups travelling across Puri, Konark, Chilika Lake, Bhubaneswar,
            and Odisha.
          </p>

          <p className="TransportTariff-intro TransportTariff-introSecondary">
            If you are planning <strong>Odisha tourism packages with price</strong>{" "}
            clarity, final trip costs depend on the selected vehicle, number of
            travelling days, route, and group size. The tariff slabs below help
            you plan your journey from Puri.
          </p>

          <div className="TransportTariff-titleLine">
            <span />
            <i />
            <span />
          </div>
        </header>

        {/* =====================================================
            BUSINESS INFORMATION
        ===================================================== */}
        <section
          className="TransportTariff-businessInfo"
          aria-label="Jagannath Tour & Hub contact information"
        >
          <div className="TransportTariff-businessContent">
            <span className="TransportTariff-businessLabel">
              Tour &amp; Travel Agency in Puri, Odisha
            </span>

            <h2>{BUSINESS.name}</h2>

            <p>
              Comfortable cars, Force Urbania vans, Tempo Travellers, and
              coaches for local sightseeing and outstation travel from Puri.
            </p>

            <address>{BUSINESS.address}</address>
          </div>

          <div className="TransportTariff-contact">
            <span>For Booking &amp; Enquiry</span>

            <div className="TransportTariff-phoneList">
              <a
                href={`tel:+91${BUSINESS.phone1}`}
                aria-label={`Call ${BUSINESS.displayPhone1}`}
              >
                {BUSINESS.displayPhone1}
              </a>

              <a
                href={`tel:+91${BUSINESS.phone2}`}
                aria-label={`Call ${BUSINESS.displayPhone2}`}
              >
                {BUSINESS.displayPhone2}
              </a>
            </div>
          </div>
        </section>

        {/* =====================================================
            CONTENT INTRO
        ===================================================== */}
        <section className="TransportTariff-contentIntro">
          <div className="TransportTariff-contentIntroBadge">
            Travel Made Simple in Puri &amp; Odisha
          </div>

          <p>
            <strong>{BUSINESS.name}</strong> supports local sightseeing, temple
            and beach visits, Konark and Chilika excursions, airport and
            railway transfers, family holidays, and outstation Odisha trips.
            Contact our Puri travel desk for current vehicle availability and
            tailored estimates.
          </p>
        </section>

        {/* =====================================================
            TARIFF CARD
        ===================================================== */}
        <section
          className="TransportTariff-card"
          aria-labelledby="transport-tariff-heading"
        >
          <div className="TransportTariff-cardHeader">
            <div>
              <span>Vehicle Rental Rates</span>
              <h2 id="transport-tariff-heading">
                Puri &amp; Odisha Transport Tariff
              </h2>
            </div>

            <div className="TransportTariff-cardNote">300 Km Per Day</div>
          </div>

          <div className="TransportTariff-banner">
            PURI &amp; ODISHA • LOCAL &amp; OUTSTATION (300 Km Per Day)
          </div>

          {/* Desktop / Tablet Table */}
          <div className="TransportTariff-tableResponsive">
            <table className="TransportTariff-table">
              <caption>
                Vehicle rental tariff for local and outstation travel from Puri
                and across Odisha
              </caption>

              <thead>
                <tr>
                  <th className="TransportTariff-colVehicle">Vehicle A/C</th>
                  <th>10 Hrs./100 Km (Rs.)</th>
                  <th>8 Hrs./80 Km (Rs.)</th>
                  <th>4 Hrs./40 Km (Rs.)</th>
                  <th>Extra Hrs. (Rs.)</th>
                  <th>Extra Km (Rs.)</th>
                </tr>
              </thead>

              <tbody>
                {tariffData.map((row, index) => (
                  <tr
                    key={`${row.vehicle}-${index}`}
                    className="TransportTariff-row"
                  >
                    <td className="TransportTariff-cellVehicle">
                      {row.vehicle}
                    </td>

                    <td className="TransportTariff-cell">₹{row.hrs10}</td>

                    <td className="TransportTariff-cell">₹{row.hrs8}</td>

                    <td
                      className={`TransportTariff-cell ${
                        row.hrs4 === "—" ? "TransportTariff-notAvailable" : ""
                      }`}
                    >
                      {row.hrs4 === "—" ? "—" : `₹${row.hrs4}`}
                    </td>

                    <td className="TransportTariff-cell">₹{row.extraHr}</td>

                    <td className="TransportTariff-cell">₹{row.extraKm}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* Mobile Cards */}
          <div className="TransportTariff-mobileList">
            {tariffData.map((row, index) => (
              <article
                className="TransportTariff-mobileCard"
                key={`mobile-${row.vehicle}-${index}`}
              >
                <div className="TransportTariff-mobileHeader">
                  <span>Vehicle A/C</span>
                  <h3>{row.vehicle}</h3>
                </div>

                <div className="TransportTariff-mobilePrices">
                  <div>
                    <span>10 Hrs / 100 Km</span>
                    <strong>₹{row.hrs10}</strong>
                  </div>

                  <div>
                    <span>8 Hrs / 80 Km</span>
                    <strong>₹{row.hrs8}</strong>
                  </div>

                  <div>
                    <span>4 Hrs / 40 Km</span>
                    <strong>
                      {row.hrs4 === "—" ? "—" : `₹${row.hrs4}`}
                    </strong>
                  </div>

                  <div>
                    <span>Extra Hours</span>
                    <strong>₹{row.extraHr}</strong>
                  </div>

                  <div>
                    <span>Extra Km</span>
                    <strong>₹{row.extraKm}</strong>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </section>

        {/* =====================================================
            TOUR PACKAGE CONTENT
        ===================================================== */}
        <section className="TransportTariff-packageSection">
          <div className="TransportTariff-packageBadge">
            Odisha Travel Planning
          </div>

          <h2>
            Odisha Tourism Packages with <span>Price</span>
          </h2>

          <p>
            Looking for <strong>Odisha tourism packages with price</strong>?{" "}
            <strong>{BUSINESS.name}</strong> helps you plan trips around your
            preferred destinations, travel dates, and group size. Total costs
            depend on vehicle choice, number of days, travel distance,
            sightseeing route, and applicable charges.
          </p>

          <p>
            From Puri and Konark to Chilika Lake, Bhubaneswar, Cuttack, and
            other destinations across Odisha, share your itinerary with our Puri
            desk to select a vehicle suited to your trip.
          </p>

          <div className="TransportTariff-packageActions">
            <a href={`tel:+91${BUSINESS.phone1}`}>
              Call {BUSINESS.displayPhone1}
            </a>

            <a href={`tel:+91${BUSINESS.phone2}`}>
              Call {BUSINESS.displayPhone2}
            </a>
          </div>
        </section>

        {/* =====================================================
            TERMS & CONDITIONS
        ===================================================== */}
        <section className="TransportTariff-termsSection">
          <div className="TransportTariff-termsHeader">
            <span>Before You Book</span>
            <h2>Terms &amp; Conditions</h2>
            <p>
              Please review the following conditions before confirming your Puri or
              Odisha vehicle booking.
            </p>
          </div>

          <ul className="TransportTariff-termsList">
            {termsData.map((term, index) => (
              <li key={`term-${index}`} className="TransportTariff-termsItem">
                <span className="TransportTariff-checkIcon" aria-hidden="true">
                  <svg
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2.2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14" />
                    <polyline points="22 4 12 14.01 9 11.01" />
                  </svg>
                </span>

                <span className="TransportTariff-termsText">{term}</span>
              </li>
            ))}
          </ul>
        </section>

        {/* =====================================================
            FINAL CTA
        ===================================================== */}
        <section className="TransportTariff-cta">
          <div>
            <span>Plan Your Next Journey</span>

            <h2>Need a Vehicle for Your Puri or Odisha Trip?</h2>

            <p>
              Tell us your destination, travel dates, and group size. Our team at{" "}
              <strong>{BUSINESS.name}</strong> will help you choose a suitable
              car, Force Urbania, Tempo Traveller, or coach.
            </p>
          </div>

          <div className="TransportTariff-ctaButtons">
            <a href={`tel:+91${BUSINESS.phone1}`}>
              {BUSINESS.displayPhone1}
            </a>

            <a href={`tel:+91${BUSINESS.phone2}`}>
              {BUSINESS.displayPhone2}
            </a>
          </div>
        </section>
      </div>
    </main>
  );
};

export default TransportTariff;