import React from "react";
import { Helmet } from "react-helmet-async";

import LuxuryHome from "../../Components/LuxuryHome/LuxuryHome";
import WedCars from "../../Components/WedCars/WedCars";
import TransportFees from "../../Components/TransportFees/TransportFees";
import Questionluxury from "../../Components/Questionluxury/Questionluxury";

const LuxuryCars = () => {
  const structuredData = {
    "@context": "https://schema.org",
    "@type": "TravelAgency",
    name: "Jagannath Tour & Hub",
    url: "https://www.jagannathtourhub.com/luxury-cars",
    telephone: ["+919861000000", "+919437000000"],
    description:
      "Jagannath Tour & Hub is a trusted tour and travel agency in Puri and across Odisha offering luxury car rentals, wedding cars, Puri and coastal sightseeing, airport transfers, and customized travel services.",
    address: {
      "@type": "PostalAddress",
      streetAddress: "Grand Road",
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
    serviceType: [
      "Luxury Car Rental",
      "Wedding Car Rental",
      "Puri & Odisha Tour Services",
      "Outstation Cab Service",
      "Airport & Railway Transfer",
      "Local Car Rental",
    ],
  };

  return (
    <>
      {/* =========================================================
          SEO META TAGS — JAGANNATH TOUR & HUB
      ========================================================= */}
      <Helmet>
        {/* Primary SEO Title */}
        <title>
          Luxury Car Rental &amp; Wedding Cars in Puri &amp; Odisha | Jagannath Tour &amp; Hub
        </title>

        {/* Meta Description */}
        <meta
          name="description"
          content="Book luxury cars, wedding cars, and premium travel services in Puri and across Odisha with Jagannath Tour & Hub. Available for weddings, Puri sightseeing, airport transfers, and outstation trips."
        />

        {/* SEO Keywords */}
        <meta
          name="keywords"
          content="Jagannath Tour & Hub, luxury car rental in Puri, luxury cars Puri Odisha, wedding car rental Puri, wedding cars Odisha, premium car rental Puri, luxury vehicle rental Odisha, outstation car rental Puri, tour and travel agency Puri"
        />

        {/* Author */}
        <meta name="author" content="Jagannath Tour & Hub" />

        {/* Search Engine Instructions */}
        <meta
          name="robots"
          content="index, follow, max-image-preview:large"
        />

        {/* Language */}
        <meta name="language" content="English" />

        {/* Geographic SEO */}
        <meta name="geo.region" content="IN-OR" />
        <meta name="geo.placename" content="Puri, Odisha" />

        {/* Theme (Royal Navy Brand Primary) */}
        <meta name="theme-color" content="#0b2154" />

        {/* =========================================================
            CANONICAL URL
        ========================================================= */}
        <link
          rel="canonical"
          href="https://www.jagannathtourhub.com/luxury-cars"
        />

        {/* =========================================================
            OPEN GRAPH - FACEBOOK / WHATSAPP / SOCIAL SHARING
        ========================================================= */}
        <meta property="og:type" content="website" />

        <meta
          property="og:title"
          content="Luxury Car Rental &amp; Wedding Cars in Puri | Jagannath Tour &amp; Hub"
        />

        <meta
          property="og:description"
          content="Explore luxury cars, wedding cars, and premium travel services in Puri and Odisha with Jagannath Tour & Hub."
        />

        <meta
          property="og:url"
          content="https://www.jagannathtourhub.com/luxury-cars"
        />

        <meta property="og:site_name" content="Jagannath Tour & Hub" />

        <meta property="og:locale" content="en_IN" />

        <meta
          property="og:image"
          content="https://www.jagannathtourhub.com/assets/luxury-cars-og.jpg"
        />

        <meta
          property="og:image:alt"
          content="Luxury car rental and wedding cars in Puri and Odisha - Jagannath Tour & Hub"
        />

        {/* =========================================================
            TWITTER / X CARD
        ========================================================= */}
        <meta name="twitter:card" content="summary_large_image" />

        <meta
          name="twitter:title"
          content="Luxury Car Rental &amp; Wedding Cars in Puri | Jagannath Tour &amp; Hub"
        />

        <meta
          name="twitter:description"
          content="Book luxury cars, wedding cars, and premium transportation services in Puri, Odisha with Jagannath Tour & Hub."
        />

        <meta
          name="twitter:image"
          content="https://www.jagannathtourhub.com/assets/luxury-cars-og.jpg"
        />

        {/* =========================================================
            BUSINESS INFORMATION
        ========================================================= */}
        <meta
          property="business:contact_data:street_address"
          content="Grand Road"
        />

        <meta
          property="business:contact_data:locality"
          content="Puri"
        />

        <meta
          property="business:contact_data:region"
          content="Odisha"
        />

        <meta
          property="business:contact_data:postal_code"
          content="752001"
        />

        <meta
          property="business:contact_data:country_name"
          content="India"
        />

        {/* =========================================================
            STRUCTURED DATA / JSON-LD
        ========================================================= */}
        <script type="application/ld+json">
          {JSON.stringify(structuredData)}
        </script>
      </Helmet>

      {/* =========================================================
          PAGE CONTENT
      ========================================================= */}
      <main className="LuxuryCars-page">
        <LuxuryHome />
        <WedCars />
        <TransportFees />
        <Questionluxury />
      </main>
    </>
  );
};

export default LuxuryCars;