import React, { useState } from 'react';
import { FaPlus, FaMinus, FaArrowRight } from 'react-icons/fa';
import './General.css';

const generalFaqs = [
  {
    id: 'gen-1',
    number: '01',
    question: 'How Do I Book A Puri Or Odisha Trip With Jagannath Tour & Hub?',
    answer:
      'Browse our Puri pilgrimage packages, coastal tours, hotel stays, or cab rentals, choose your travel dates and group size, and click "Book Now" or connect with our Puri travel desk to confirm your itinerary.'
  },
  {
    id: 'gen-2',
    number: '02',
    question: 'What Payment Methods Do You Accept?',
    answer:
      'We accept UPI, all major credit and debit cards, net banking, digital wallets, and convenient advance booking payments with balance settlement prior to trip start.'
  },
  {
    id: 'gen-3',
    number: '03',
    question: 'Can I Modify My Puri Darshan Or Tour Dates After Booking?',
    answer:
      'Yes, you can reschedule your travel dates, hotel check-in, or sightseeing route up to 24 hours before your scheduled departure through our support team, subject to room and vehicle availability.'
  },
  {
    id: 'gen-4',
    number: '04',
    question: 'What Is Your Cancellation & Refund Policy?',
    answer:
      'Free cancellations are available up to 48 hours before departure. Cancellations requested within 24 to 48 hours are subject to standard hotel and transport partner processing charges.'
  },
  {
    id: 'gen-5',
    number: '05',
    question: 'Do You Offer Family & Group Yatra Discounts?',
    answer:
      'Yes, Jagannath Tour & Hub offers special group pricing for joint families, senior citizen pilgrimage groups, and corporate retreats of 6 or more travellers.'
  }
];

const travelTipsFaqs = [
  {
    id: 'tip-1',
    number: '01',
    question: 'What Is Your Booking Advance & Payment Schedule?',
    answer:
      'You can reserve your Puri hotel stay, cab, or complete Odisha tour package with a small confirmation advance. The remaining balance can be settled smoothly at check-in or before your journey begins, with an instant digital receipt.'
  },
  {
    id: 'tip-2',
    number: '02',
    question: 'Are There Any Hidden Charges Or Extra Surcharges?',
    answer:
      'No hidden fees. All toll taxes, parking charges, driver allowances, and state permits are clearly itemized in your quote before you confirm your booking.'
  },
  {
    id: 'tip-3',
    number: '03',
    question: 'Can I Transfer My Reservation To Another Family Member?',
    answer:
      'Yes, reservations can be transferred to a family member or colleague at no extra service fee by sharing valid government ID details at least 24 hours prior to travel.'
  },
  {
    id: 'tip-4',
    number: '04',
    question: 'Can I Request A Private Chauffeur-Driven Tour From Puri?',
    answer:
      'Absolutely. We arrange private AC sedans, SUVs, and tempo travellers with experienced local drivers for Puri, Konark, Chilika Lake, and Bhubaneswar sightseeing.'
  },
  {
    id: 'tip-5',
    number: '05',
    question: 'Do You Customize Itineraries For Temple Darshan & Sightseeing?',
    answer:
      'Yes, every itinerary can be tailored around Shree Jagannath Temple darshan timings, beach leisure, senior-friendly pacing, and multi-day Odisha circuits.'
  }
];

const General = () => {
  const [activeFaq, setActiveFaq] = useState('tip-1');

  const toggleFaq = (id) => {
    setActiveFaq((prev) => (prev === id ? null : id));
  };

  const handleBookNow = () => {
    alert('Explore Puri & Odisha First-Booking Offer with Jagannath Tour & Hub!');
  };

  const renderAccordion = (list) =>
    list.map((faq) => {
      const isOpen = activeFaq === faq.id;
      return (
        <div
          key={faq.id}
          className={`general-faq__item ${isOpen ? 'general-faq__item--open' : ''}`}
        >
          <button
            type="button"
            className="general-faq__question-bar"
            onClick={() => toggleFaq(faq.id)}
            aria-expanded={isOpen}
          >
            <span className="general-faq__question-text">
              <strong className="general-faq__number">{faq.number}.</strong> {faq.question}
            </span>
            <span className="general-faq__icon">
              {isOpen ? <FaMinus /> : <FaPlus />}
            </span>
          </button>

          {isOpen && (
            <div className="general-faq__answer-box">
              <p className="general-faq__answer-text">{faq.answer}</p>
            </div>
          )}
        </div>
      );
    });

  return (
    <section className="general-faq">
      <div className="general-faq__container">
        <div className="general-faq__layout-grid">
          {/* left - sticky promo card */}
          <aside className="general-faq__sidebar">
            <div className="general-faq__promo-card">
              <img
                src="https://images.unsplash.com/photo-1511895426328-dc8714191300?q=80&w=900&auto=format&fit=crop"
                alt="Puri and Odisha family getaway with Jagannath Tour & Hub"
                className="general-faq__promo-bg"
              />
              <div className="general-faq__promo-overlay" />

              <div className="general-faq__promo-badge-box">
                <span className="general-faq__promo-cursive">Puri &amp; Odisha Yatra</span>
                <div className="general-faq__promo-row">
                  <div className="general-faq__promo-offer">
                    <h2 className="general-faq__promo-discount">Up to 25% Off</h2>
                    <p className="general-faq__promo-sub">On Your First Puri Package</p>
                  </div>
                  <button
                    type="button"
                    className="general-faq__promo-btn"
                    onClick={handleBookNow}
                  >
                    <span>Book Now</span>
                    <FaArrowRight className="general-faq__promo-btn-arrow" />
                  </button>
                </div>
              </div>
            </div>
          </aside>

          {/* right - General + Travel Tips accordions */}
          <main className="general-faq__content">
            <div className="general-faq__block">
              <h2 className="general-faq__title">
                General <span>FAQs</span> <span className="general-faq__star-badge">✦</span>
              </h2>

              <div className="general-faq__accordion-list">
                {renderAccordion(generalFaqs)}
              </div>
            </div>

            <div className="general-faq__block">
              <h2 className="general-faq__title">
                Puri &amp; Odisha <span>Travel Tips</span> <span className="general-faq__star-badge">✦</span>
              </h2>

              <div className="general-faq__accordion-list">
                {renderAccordion(travelTipsFaqs)}
              </div>
            </div>
          </main>
        </div>
      </div>
    </section>
  );
};

export default General;