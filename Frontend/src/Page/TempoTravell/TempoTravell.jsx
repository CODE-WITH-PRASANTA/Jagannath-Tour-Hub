import React from "react";
import { Helmet } from "react-helmet-async";

import TempoHome from "../../Components/TempoHome/TempoHome";
import Tempovehicle from "../../Components/Tempovehicle/Tempovehicle";
import Tempotransport from "../../Components/Tempotransport/Tempotransport";
import Tempofaq from "../../Components/Tempofaq/Tempofaq";

const TempoTravell = () => {
  const businessName = "Jagannath Tour & Hub";
  const canonicalUrl = "https://www.jagannathtourhub.com/tempo-traveller";
  const ogImageUrl = "https://www.jagannathtourhub.com/assets/tempo-traveller.jpg";

  const businessSchema = {
    "@context": "https://schema.org",
    "@type": "TravelAgency",
    name: businessName,
    description:
      "Jagannath Tour & Hub is a trusted tour and travel agency in Puri and Odisha offering Tempo Travellers, Urbania vans, SML coaches, cars, local sightseeing, and outstation group travel services.",
    url: "https://www.jagannathtourhub.com/",
    telephone: ["+91-9861000000", "+91-9437000000"],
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
      "Tour and Travel Services",
      "Tempo Traveller Rental",
      "Urbania Rental",
      "SML Coach Rental",
      "Car Rental",
      "Puri & Odisha Sightseeing",
      "Outstation Group Travel",
      "Odisha Tourism Packages",
    ],
  };

  return (
    <>
      {/* =====================================================
          SEO META TAGS — JAGANNATH TOUR & HUB
      ===================================================== */}

      <Helmet>
        {/* Basic SEO */}
        <html lang="en" />

        <title>
          Tempo Traveller &amp; Group Tour Rentals in Puri &amp; Odisha | Jagannath Tour &amp; Hub
        </title>

        <meta
          name="description"
          content="Book Tempo Travellers, Urbania vans, SML coaches, and group tour packages in Puri and across Odisha with Jagannath Tour & Hub on Grand Road, Puri."
        />

        <meta
          name="keywords"
          content="Jagannath Tour & Hub, Tempo Traveller rental Puri, Tempo Traveller Odisha, Urbania rental Puri, SML Coach rental Puri, Puri tour packages, Odisha group tour packages, outstation group cab Puri"
        />

        <meta name="author" content={businessName} />

        <meta
          name="robots"
          content="index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1"
        />

        <meta
          name="googlebot"
          content="index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1"
        />

        {/* Royal Navy Brand Primary */}
        <meta name="theme-color" content="#0b2154" />

        {/* Geographic SEO */}
        <meta name="geo.region" content="IN-OR" />

        <meta name="geo.placename" content="Puri, Odisha" />

        <meta name="language" content="English" />

        {/* Canonical */}
        <link rel="canonical" href={canonicalUrl} />

        {/* =================================================
            OPEN GRAPH
        ================================================= */}

        <meta property="og:type" content="website" />

        <meta property="og:locale" content="en_IN" />

        <meta property="og:site_name" content={businessName} />

        <meta
          property="og:title"
          content="Tempo Traveller &amp; Group Tour Rentals in Puri | Jagannath Tour &amp; Hub"
        />

        <meta
          property="og:description"
          content="Explore Puri, travel Odisha, and create lasting memories with Tempo Travellers, Urbania vans, and SML coaches from Jagannath Tour & Hub."
        />

        <meta property="og:url" content={canonicalUrl} />

        <meta property="og:image" content={ogImageUrl} />

        <meta
          property="og:image:alt"
          content="Tempo Traveller and group tour rental services in Puri and Odisha - Jagannath Tour & Hub"
        />

        {/* =================================================
            TWITTER / X
        ================================================= */}

        <meta name="twitter:card" content="summary_large_image" />

        <meta
          name="twitter:title"
          content="Tempo Traveller &amp; Group Tour Rentals in Puri | Jagannath Tour &amp; Hub"
        />

        <meta
          name="twitter:description"
          content="Tempo Traveller, Urbania, SML Coach, and Puri & Odisha group tour services from Jagannath Tour & Hub."
        />

        <meta name="twitter:image" content={ogImageUrl} />

        {/* =================================================
            STRUCTURED DATA
        ================================================= */}

        <script type="application/ld+json">
          {JSON.stringify(businessSchema)}
        </script>
      </Helmet>

      {/* =====================================================
          PAGE CONTENT
      ===================================================== */}

      <main className="tempo-travell-page">
        <TempoHome />

        <Tempovehicle />

        <Tempotransport />

        <Tempofaq />
      </main>
    </>
  );
};

export default TempoTravell;