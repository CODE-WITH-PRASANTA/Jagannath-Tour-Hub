import React from "react";
import { Helmet } from "react-helmet-async";
import {
  FaArrowUpRightFromSquare,
  FaFire,
} from "react-icons/fa6";

import "./Article.css";

// =====================================================
// IMPORT ARTICLE IMAGES
// =====================================================

import articleImage1 from "../../assets/wedo.webp";
import articleImage2 from "../../assets/odisha23.webp";

// =====================================================
// ARTICLE COMPONENT
// =====================================================

const Article = () => {
  const articles = [
    {
      id: 1,
      image: articleImage1,
      day: "20",
      month: "August",
      author: "Jagannath Tour & Hub",
      category: "Puri & Odisha Tourism",
      title:
        "Top Places to Visit Around Puri & Odisha: A Complete Travel Guide",
      readTime: "5 Min Read",
      slug: "/blog/top-places-to-visit-in-odisha",
    },

    {
      id: 2,
      image: articleImage2,
      day: "15",
      month: "June",
      author: "Jagannath Tour & Hub",
      category: "Travel Guide",
      title:
        "Best Puri & Odisha Tour Packages for an Unforgettable Holiday",
      readTime: "5 Min Read",
      slug: "/blog/best-odisha-tour-packages",
    },
  ];

  // =====================================================
  // SEO STRUCTURED DATA
  // =====================================================

  const blogSchema = {
    "@context": "https://schema.org",
    "@type": "Blog",
    name: "Jagannath Tour & Hub Travel Blog",
    description:
      "Puri and Odisha travel guides, tourism highlights, tour packages, and travel tips from Jagannath Tour & Hub.",
    publisher: {
      "@type": "TravelAgency",
      name: "Jagannath Tour & Hub",
      telephone: ["+91-9668892441", "+91-9556355446"],
      address: {
        "@type": "PostalAddress",
        addressLocality: "Puri",
        addressRegion: "Odisha",
        addressCountry: "IN",
      },
    },
  };

  return (
    <>
      <Helmet>
        <title>
          Puri &amp; Odisha Travel Blog | Tour Packages &amp; Guide | Jagannath Tour &amp; Hub
        </title>

        <meta
          name="description"
          content="Explore Puri and Odisha travel guides, Shree Jagannath Temple and beach highlights, tour packages, and travel tips from Jagannath Tour & Hub."
        />

        <meta
          name="keywords"
          content="Jagannath Tour & Hub, Puri travel blog, Puri tour packages, Odisha tourism, Konark tour, Chilika Lake tour, Odisha travel guide"
        />

        <meta name="author" content="Jagannath Tour & Hub" />
        <meta name="robots" content="index, follow, max-image-preview:large" />
        <meta name="googlebot" content="index, follow, max-image-preview:large" />
        <meta name="language" content="English" />
        <meta name="theme-color" content="#0b2154" />

        <link
          rel="canonical"
          href="https://www.jagannathtourhub.com/blog"
        />

        <meta property="og:type" content="website" />
        <meta
          property="og:title"
          content="Puri &amp; Odisha Travel Blog | Jagannath Tour &amp; Hub"
        />
        <meta
          property="og:description"
          content="Discover Puri and Odisha travel guides, destinations, tour packages, and travel tips from Jagannath Tour & Hub."
        />
        <meta
          property="og:url"
          content="https://www.jagannathtourhub.com/blog"
        />
        <meta property="og:site_name" content="Jagannath Tour & Hub" />
        <meta property="og:locale" content="en_IN" />

        <meta name="twitter:card" content="summary_large_image" />
        <meta
          name="twitter:title"
          content="Puri &amp; Odisha Travel Blog | Jagannath Tour &amp; Hub"
        />
        <meta
          name="twitter:description"
          content="Read Puri and Odisha travel guides, discover destinations, and explore tour packages with Jagannath Tour & Hub."
        />

        <script type="application/ld+json">
          {JSON.stringify(blogSchema)}
        </script>
      </Helmet>

      {/* =====================================================
          ARTICLE SECTION
      ===================================================== */}

      <section className="Article" aria-labelledby="article-heading">
        <div className="Article__header">
          <div className="Article__label">
            <span>Jagannath Tour &amp; Hub • Journal</span>
          </div>

          <h2 id="article-heading" className="Article__heading">
            Puri &amp; Odisha Travel Guides &amp; <span>Articles</span>
          </h2>

          <p className="Article__intro">
            Explore Puri, travel Odisha, and create lasting memories with
            helpful travel guides, destination ideas, and tour planning tips
            from <strong>Jagannath Tour &amp; Hub</strong>.
          </p>
        </div>

        <div className="Article__grid">
          {articles.map((article) => (
            <article className="Article__card" key={article.id}>
              <div className="Article__image-wrapper">
                <img
                  src={article.image}
                  alt={`${article.title} - Jagannath Tour & Hub`}
                  className="Article__image"
                  loading="lazy"
                  decoding="async"
                />

                <div
                  className="Article__date"
                  aria-label={`Published ${article.day} ${article.month}`}
                >
                  <span className="Article__date-day">{article.day}</span>
                  <span className="Article__date-month">{article.month}</span>
                </div>
              </div>

              <div className="Article__content">
                <div className="Article__meta">
                  <span className="Article__author">
                    By <span>{article.author}</span>
                  </span>

                  <span className="Article__meta-dot" aria-hidden="true">
                    •
                  </span>

                  <span className="Article__category">{article.category}</span>
                </div>

                <h3 className="Article__title">{article.title}</h3>

                <div className="Article__bottom">
                  <a
                    href={article.slug}
                    className="Article__view"
                    aria-label={`Read ${article.title}`}
                  >
                    <span>Read Article</span>

                    <span className="Article__view-icon" aria-hidden="true">
                      <FaArrowUpRightFromSquare />
                    </span>
                  </a>

                  <div className="Article__read">
                    <FaFire aria-hidden="true" />
                    <span>{article.readTime}</span>
                  </div>
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>
    </>
  );
};

export default Article;