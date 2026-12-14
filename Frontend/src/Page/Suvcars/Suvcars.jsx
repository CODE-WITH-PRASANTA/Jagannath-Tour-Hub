import React from "react";
import { Helmet } from "react-helmet-async";

import SuvHome from "../../Components/SuvHome/SuvHome";
import Suvvehcle from "../../Components/Suvvehcle/Suvvehcle";
import SuvRate from "../../Components/SuvRate/SuvRate";
import SuvFaq from "../../Components/SuvFaq/SuvFaq";

const Suvcars = () => {
  const businessName = "Jagannath Tour & Hub";

  const pageTitle =
    "SUV Car Rental in Puri & Odisha | Ertiga & Innova Crysta | Jagannath Tour & Hub";

  const pageDescription =
    "Jagannath Tour & Hub is a trusted tour and travel agency in Puri and Bhubaneswar offering spacious AC SUV rentals (Toyota Innova Crysta, Innova, Ertiga), family pilgrimage tours, airport transfers, and customized Odisha travel packages.";

  const canonicalUrl =
    "https://www.jagannathtourhub.com/suv-cars";

  const keywords = [
    "Jagannath Tour & Hub",
    "SUV car rental Puri",
    "Innova Crysta rental Puri",
    "Ertiga cab rental Puri Odisha",
    "SUV car rental Bhubaneswar",
    "Puri tour packages",
    "Odisha tour packages",
    "family cab rental Puri Konark Chilika",
    "outstation SUV rental Odisha",
    "Bhubaneswar airport to Puri SUV cab",
  ].join(", ");

  const businessAddress = {
    "@type": "PostalAddress",
    streetAddress:
      "Plot No - 001, Mahaveer Nagar, Road No. - 18, Samantarapur",
    addressLocality: "Bhubaneswar",
    addressRegion: "Odisha",
    postalCode: "751002",
    addressCountry: "IN",
  };

  const travelAgencySchema = {
    "@context": "https://schema.org",
    "@type": "TravelAgency",
    name: businessName,
    description: pageDescription,
    url: "https://www.jagannathtourhub.com",
    telephone: ["+91-9668892441", "+91-9556355446"],
    address: businessAddress,
    areaServed: [
      {
        "@type": "City",
        name: "Puri",
      },
      {
        "@type": "City",
        name: "Konark",
      },
      {
        "@type": "City",
        name: "Bhubaneswar",
      },
      {
        "@type": "State",
        name: "Odisha",
      },
    ],
    serviceType: [
      "Tour and Travel Services",
      "SUV Car Rental",
      "Innova Crysta Rental",
      "Ertiga Rental",
      "Puri Darshan & Local Sightseeing",
      "Outstation Travel",
      "Airport & Railway Station Transfer",
      "Odisha Tour Packages",
    ],
  };

  const webpageSchema = {
    "@context": "https://schema.org",
    "@type": "WebPage",
    name: pageTitle,
    description: pageDescription,
    url: canonicalUrl,
    inLanguage: "en-IN",
    isPartOf: {
      "@type": "WebSite",
      name: businessName,
      url: "https://www.jagannathtourhub.com",
    },
    about: {
      "@type": "TravelAgency",
      name: businessName,
    },
  };

  const breadcrumbSchema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      {
        "@type": "ListItem",
        position: 1,
        name: "Home",
        item: "https://www.jagannathtourhub.com/",
      },
      {
        "@type": "ListItem",
        position: 2,
        name: "SUV Cars",
        item: canonicalUrl,
      },
    ],
  };

  return (
    <>
      <Helmet>
        {/* =========================
            BASIC SEO
        ========================== */}

        <title>{pageTitle}</title>

        <meta
          name="description"
          content={pageDescription}
        />

        <meta
          name="keywords"
          content={keywords}
        />

        <meta
          name="author"
          content={businessName}
        />

        <meta
          name="robots"
          content="index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1"
        />

        <meta
          name="googlebot"
          content="index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1"
        />

        <meta
          name="language"
          content="English"
        />

        <meta
          name="revisit-after"
          content="7 days"
        />

        <link
          rel="canonical"
          href={canonicalUrl}
        />

        {/* =========================
            LOCATION SEO
        ========================== */}

        <meta
          name="geo.region"
          content="IN-OR"
        />

        <meta
          name="geo.placename"
          content="Puri & Bhubaneswar, Odisha"
        />

        {/* =========================
            OPEN GRAPH
        ========================== */}

        <meta
          property="og:type"
          content="website"
        />

        <meta
          property="og:title"
          content={pageTitle}
        />

        <meta
          property="og:description"
          content={pageDescription}
        />

        <meta
          property="og:url"
          content={canonicalUrl}
        />

        <meta
          property="og:site_name"
          content={businessName}
        />

        <meta
          property="og:locale"
          content="en_IN"
        />

        <meta
          property="og:image"
          content="https://www.jagannathtourhub.com/images/suv-cars.jpg"
        />

        <meta
          property="og:image:alt"
          content="SUV car rental and tour travel services in Puri and Odisha"
        />

        {/* =========================
            TWITTER / X SEO
        ========================== */}

        <meta
          name="twitter:card"
          content="summary_large_image"
        />

        <meta
          name="twitter:title"
          content={pageTitle}
        />

        <meta
          name="twitter:description"
          content={pageDescription}
        />

        <meta
          name="twitter:image"
          content="https://www.jagannathtourhub.com/images/suv-cars.jpg"
        />

        {/* =========================
            MOBILE / THEME (Royal Navy Brand Primary)
        ========================== */}

        <meta
          name="theme-color"
          content="#0b2154"
        />

        <meta
          name="format-detection"
          content="telephone=yes"
        />

        {/* =========================
            STRUCTURED DATA
        ========================== */}

        <script type="application/ld+json">
          {JSON.stringify(travelAgencySchema)}
        </script>

        <script type="application/ld+json">
          {JSON.stringify(webpageSchema)}
        </script>

        <script type="application/ld+json">
          {JSON.stringify(breadcrumbSchema)}
        </script>
      </Helmet>

      {/* =========================
          PAGE CONTENT
      ========================== */}

      <main className="Suvcars-page">
        <SuvHome />

        <Suvvehcle />

        <SuvRate />

        <SuvFaq />
      </main>
    </>
  );
};

export default Suvcars;