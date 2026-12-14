import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import './About.css';

import aboutImg1 from '../../assets/images.webp';
import aboutImg2 from '../../assets/Dhauligiri Shanti Stupa (1) (1).webp';
import aboutImg3 from '../../assets/khandagiri (1).webp';
import aboutImg4 from '../../assets/Maa Tarini Keounjhar (1).webp';

const About = () => {
  const [activeTab, setActiveTab] = useState('mission');
  const navigate = useNavigate();

  const tabContent = {
    mission: `At Jagannath Tour & Hub, we believe every journey should be sacred, comfortable, and unforgettable. Based in Bhubaneswar, we craft thoughtfully planned tours across Puri, Konark, Chilika, and iconic destinations throughout Odisha and India—bringing together reliable transport, handpicked stays, and seamless local guidance.`,

    customer: `Our travellers are at the heart of Jagannath Tour & Hub. We take the time to understand your itinerary, budget, and comfort preferences before designing your trip. Whether you are planning a Puri Jagannath Dham pilgrimage, a family holiday, or a group getaway, our team supports you from your first inquiry until you return home.`
  };

  const handleContactNavigation = () => {
    navigate('/contact');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <section className="about-section">
      <div className="about-container">

        {/* Left Column */}
        <div className="about-left">

          <div className="sub-badge">
            <span className="arrow-dash">➔</span>
            About Jagannath Tour &amp; Hub
            <span className="sparkle">✦</span>
          </div>

          <h1 className="about-heading">
            Explore Puri, Travel Odisha &amp; <span>Create Memories</span> With Us
          </h1>

          {/* Interactive Tabs */}
          <div className="tabs-container">
            <button
              type="button"
              className={`tab-btn ${activeTab === 'mission' ? 'active' : ''}`}
              onClick={() => setActiveTab('mission')}
            >
              <span className="tab-icon">🎯</span>
              <span>Mission &amp; Vision</span>
            </button>

            <button
              type="button"
              className={`tab-btn ${activeTab === 'customer' ? 'active' : ''}`}
              onClick={() => setActiveTab('customer')}
            >
              <span className="tab-icon">👥</span>
              <span>Focus On Customer</span>
            </button>
          </div>

          {/* Dynamic Content */}
          <p className="tab-description">
            {tabContent[activeTab]}
          </p>

          {/* Bottom Actions */}
          <div className="about-bottom">
            <button
              type="button"
              className="cta-btn primary-btn"
              onClick={handleContactNavigation}
            >
              <span>Contact Us</span>
              <svg
                width="16"
                height="16"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.5"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="M5 12h14M12 5l7 7-7 7" />
              </svg>
            </button>
          </div>

        </div>

        {/* Right Column - Image Grid */}
        <div className="about-right">
          <div className="grid-col left-col">
            <div className="img-wrapper tall">
              <img
                src={aboutImg1}
                alt="Puri and Odisha heritage tour experience with Jagannath Tour & Hub"
              />
            </div>
            <div className="img-wrapper medium">
              <img
                src={aboutImg2}
                alt="Dhauligiri Shanti Stupa in Bhubaneswar, Odisha"
              />
            </div>
          </div>

          <div className="grid-col right-col">
            <div className="img-wrapper medium">
              <img
                src={aboutImg3}
                alt="Historic Khandagiri caves in Bhubaneswar, Odisha"
              />
            </div>
            <div className="img-wrapper tall">
              <img
                src={aboutImg4}
                alt="Maa Tarini Temple spiritual tour in Keonjhar, Odisha"
              />
            </div>
          </div>
        </div>

      </div>
    </section>
  );
};

export default About;