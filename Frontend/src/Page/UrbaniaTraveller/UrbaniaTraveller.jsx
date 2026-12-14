import React from "react";
import { Helmet } from "react-helmet-async";

import TravellerJourney from "../../Components/TravellerJourney/TravellerJourney";
import TransportTariff from "../../Components/TransportTariff/TransportTariff";
import Frequently from "../../Components/Frequently/Frequently";
import UrbaniaTravellerBreadcrumb from "../../Components/UrbaniaTravellerBreadcrumb/UrbaniaTravellerBreadcrumb";

const UrbaniaTraveller = () => {
  const businessName = "Jagannath Tour & Hub";
  const canonicalUrl = "https://www.jagannathtourhub.com/urbania-traveller";
  const ogImageUrl =
    "https://www.jagannathtourhub.com/images/urbania-traveller.webp";

  const pageTitle =
    "Force Urbania & Group Tour Rentals in Puri & Odisha | Jagannath Tour & Hub";

  const pageDescription =
    "Book Force Urbania luxury vans, Tempo Travellers, and group tour packages in Puri and across Odisha with Jagannath Tour & Hub on Grand Road, Puri.";

  const keywords = [
    "Jagannath Tour & Hub",
    "Urbania rental Puri",
    "Force Urbania Puri Odisha",
    "Tempo Traveller rental Puri",
    "Puri tour packages",
    "Odisha group tour packages",
    "Konark Chilika group cab Puri",
    "outstation group travel Odisha",
  ].join(", ");

  const structuredData = {
    "@context": "https://schema.org",
    "@type": "TravelAgency",
    name: businessName,
    description: pageDescription,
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
      "Urbania Luxury Van Rental",
      "Tempo Traveller Rental",
      "Cab Service",
      "Car Rental",
      "Puri & Odisha Sightseeing",
      "Outstation Group Travel",
      "Odisha Tourism Packages",
    ],
  };

  return (
    <>
      <Helmet>
        {/* =========================
            BASIC SEO — JAGANNATH TOUR & HUB
        ========================= */}

        <html lang="en" />

        <title>{pageTitle}</title>

        <meta name="description" content={pageDescription} />

        <meta name="keywords" content={keywords} />

        <meta name="robots" content="index, follow" />

        <meta
          name="googlebot"
          content="index, follow, max-image-preview:large"
        />

        <meta name="viewport" content="width=device-width, initial-scale=1" />

        <meta name="author" content={businessName} />

        <meta name="publisher" content={businessName} />

        {/* =========================
            LOCAL SEO
        ========================= */}

        <meta name="geo.region" content="IN-OR" />

        <meta name="geo.placename" content="Puri, Odisha" />

        <meta
          name="business:contact_data:street_address"
          content="Grand Road"
        />

        <meta name="business:contact_data:locality" content="Puri" />

        <meta name="business:contact_data:region" content="Odisha" />

        <meta name="business:contact_data:postal_code" content="752001" />

        <meta name="business:contact_data:country_name" content="India" />

        {/* =========================
            CANONICAL
        ========================= */}

        <link rel="canonical" href={canonicalUrl} />

        {/* =========================
            OPEN GRAPH
        ========================= */}

        <meta property="og:type" content="website" />

        <meta property="og:title" content={pageTitle} />

        <meta property="og:description" content={pageDescription} />

        <meta property="og:url" content={canonicalUrl} />

        <meta property="og:site_name" content={businessName} />

        <meta property="og:locale" content="en_IN" />

        <meta property="og:image" content={ogImageUrl} />

        <meta
          property="og:image:alt"
          content="Force Urbania and group tour rental services in Puri and Odisha - Jagannath Tour & Hub"
        />

        {/* =========================
            TWITTER / SOCIAL
        ========================= */}

        <meta name="twitter:card" content="summary_large_image" />

        <meta name="twitter:title" content={pageTitle} />

        <meta name="twitter:description" content={pageDescription} />

        <meta name="twitter:image" content={ogImageUrl} />

        {/* =========================
            THEME (Royal Navy Brand Primary)
        ========================= */}

        <meta name="theme-color" content="#0b2154" />

        {/* =========================
            STRUCTURED DATA
        ========================= */}

        <script type="application/ld+json">
          {JSON.stringify(structuredData)}
        </script>
      </Helmet>

      <main className="UrbaniaTraveller-page">
        <UrbaniaTravellerBreadcrumb />

        <TravellerJourney />

        <TransportTariff />

        <Frequently />
      </main>
    </>
  );
};

export default UrbaniaTraveller;