import React from "react";
import { Helmet } from "react-helmet-async";

import SedanHome from "../../Components/SedanHome/SedanHome";
import SedanDescri from "../../Components/SedanDescri/SedanDescri";
import RateChanges from "../../Components/RateChanges/RateChanges";
import SedanFaq from "../../Components/SedanFaq/SedanFaq";

const SedanCar = () => {
  return (
    <>
      <Helmet>
        {/* =========================================================
            Basic SEO
        ========================================================= */}

        <title>
          Sedan Car Rental in Puri &amp; Bhubaneswar | Jagannath Tour &amp; Hub
        </title>

        <meta
          name="description"
          content="Jagannath Tour & Hub is a trusted tour and travel agency in Puri and Bhubaneswar offering AC sedan car rentals, local and outstation cabs, Odisha tour packages, airport transfers, and customized sightseeing trips."
        />

        <meta
          name="keywords"
          content="Jagannath Tour & Hub, sedan car rental Puri, sedan car rental Bhubaneswar, best tour and travel agency in Puri, Bhubaneswar travel agency tour packages, outstation cab Puri, Konark Chilika cab service, Odisha tourism packages with price, car rental Bhubaneswar"
        />

        <meta
          name="author"
          content="Jagannath Tour & Hub"
        />

        <meta
          name="robots"
          content="index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1"
        />

        <meta
          name="googlebot"
          content="index, follow"
        />

        <meta
          name="language"
          content="English"
        />

        <meta
          name="revisit-after"
          content="7 days"
        />

        {/* =========================================================
            Canonical URL
        ========================================================= */}

        <link
          rel="canonical"
          href="https://jagannathtourhub.com/sedan-car"
        />

        {/* =========================================================
            Open Graph / Facebook
        ========================================================= */}

        <meta
          property="og:type"
          content="website"
        />

        <meta
          property="og:title"
          content="Sedan Car Rental in Puri &amp; Odisha | Jagannath Tour &amp; Hub"
        />

        <meta
          property="og:description"
          content="Book comfortable AC sedan cars, local and outstation cabs, airport transfers, and customized Puri & Odisha tour packages with Jagannath Tour & Hub."
        />

        <meta
          property="og:url"
          content="https://jagannathtourhub.com/sedan-car"
        />

        <meta
          property="og:site_name"
          content="Jagannath Tour & Hub"
        />

        <meta
          property="og:locale"
          content="en_IN"
        />

        {/* =========================================================
            Twitter Card
        ========================================================= */}

        <meta
          name="twitter:card"
          content="summary_large_image"
        />

        <meta
          name="twitter:title"
          content="Sedan Car Rental in Puri &amp; Odisha | Jagannath Tour &amp; Hub"
        />

        <meta
          name="twitter:description"
          content="Explore Puri, Bhubaneswar, Konark, and Odisha with comfortable AC sedan car rentals, tour packages, airport transfers, and outstation cab services."
        />

        {/* =========================================================
            Local Business Information
        ========================================================= */}

        <meta
          name="geo.region"
          content="IN-OD"
        />

        <meta
          name="geo.placename"
          content="Puri & Bhubaneswar, Odisha"
        />

        {/* =========================================================
            Theme / Mobile (Royal Navy Brand Primary)
        ========================================================= */}

        <meta
          name="theme-color"
          content="#0b2154"
        />

        <meta
          name="format-detection"
          content="telephone=yes"
        />

        {/* =========================================================
            Structured Data - Travel Agency
        ========================================================= */}

        <script type="application/ld+json">
          {JSON.stringify({
            "@context": "https://schema.org",
            "@type": "TravelAgency",

            name: "Jagannath Tour & Hub",

            description:
              "Jagannath Tour & Hub is a tour and travel agency in Puri and Bhubaneswar offering AC sedan car rentals, local and outstation travel, airport transfers, sightseeing, and customized Odisha tour packages.",

            url: "https://jagannathtourhub.com",

            telephone: ["+91-9668892441", "+91-9556355446"],

            address: {
              "@type": "PostalAddress",
              streetAddress:
                "Plot No - 001, Mahaveer Nagar, Road No. - 18, Samantray Pur",
              addressLocality: "Bhubaneswar",
              addressRegion: "Odisha",
              postalCode: "751002",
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
              "Car Rental",
              "Sedan Car Rental",
              "Local Cab Service",
              "Outstation Cab Service",
              "Airport Transfer",
              "Railway Station Transfer",
              "Puri Darshan & Sightseeing",
              "Odisha Tour Packages",
              "Travel Packages",
            ],

            sameAs: [],
          })}
        </script>

        {/* =========================================================
            Breadcrumb Structured Data
        ========================================================= */}

        <script type="application/ld+json">
          {JSON.stringify({
            "@context": "https://schema.org",
            "@type": "BreadcrumbList",

            itemListElement: [
              {
                "@type": "ListItem",
                position: 1,
                name: "Home",
                item: "https://jagannathtourhub.com/",
              },
              {
                "@type": "ListItem",
                position: 2,
                name: "Sedan Car Rental",
                item: "https://jagannathtourhub.com/sedan-car",
              },
            ],
          })}
        </script>
      </Helmet>

      <main className="SedanCar-page">
        <SedanHome/>

        <SedanDescri />

        <RateChanges />

        <SedanFaq />
      </main>
    </>
  );
};

export default SedanCar;