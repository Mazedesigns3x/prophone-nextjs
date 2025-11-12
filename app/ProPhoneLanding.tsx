"use client";

import { useEffect, useState } from "react";

const HERO_VIDEO_SRC = "/assets/robotic-hand.mp4";
const HERO_POSTER_SRC =
  "/assets/Generated-Image-November-11-2025-10_06PM.jpg";

const schemaOrg = {
  "@context": "https://schema.org",
  "@type": "LocalBusiness",
  name: "ProPhone",
  description:
    "Premium-Mobilfunkberatung für Shops und O2-Partner. Proaktive Betreuung, Tarifoptimierung und 24/7 Service.",
  url: "https://prophone.de",
  telephone: "+49-30-123456",
  address: {
    "@type": "PostalAddress",
    streetAddress: "Torstraße 123",
    addressLocality: "Berlin",
    postalCode: "10119",
    addressCountry: "DE",
  },
  openingHoursSpecification: [
    {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"],
      opens: "09:00",
      closes: "18:00",
    },
  ],
  sameAs: [
    "https://www.linkedin.com/company/prophone",
    "https://www.instagram.com/prophone",
  ],
};

export default function ProPhoneLanding() {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => setIsVisible(true), 50);
    return () => clearTimeout(timer);
  }, []);

  return (
    <>
      {/* Hero Section */}
      <section
        className={`hero-shell ${isVisible ? "hero-shell--visible" : ""}`}
        aria-labelledby="hero-heading"
      >
        <div className="media-layer" aria-hidden="true">
          <video
            className="hero-video"
            autoPlay
            muted
            loop
            playsInline
            preload="metadata"
            poster={HERO_POSTER_SRC}
          >
            <source src={HERO_VIDEO_SRC} type="video/mp4" />
          </video>
          <div
            className="hero-poster"
            style={{ backgroundImage: `url(${HERO_POSTER_SRC})` }}
          />
        </div>
        <div className="hero-overlay" />

        {/* Foreground Content */}
        <div className="hero-content">
          <p className="eyebrow">Premium Mobilfunk · O2 & Telekom Partner</p>
          <h1 id="hero-heading">
            Proaktive Tarifstrategien, die Mobilfunkläden sichtbar wachsen lassen.
          </h1>
          <p className="hero-copy">
            Wir verbinden Carrier-Insiderwissen mit Conversion-getriebenen
            Vertriebsprozessen. So gewinnen Ihre Shops planbar Geschäftskunden,
            senken Kosten um Ø 47&nbsp;% und bleiben 24/7 erreichbar.
          </p>

          <div className="cta-row">
            <a className="cta-button" href="#contact">
              Jetzt Beratung sichern
            </a>
            <div className="assurance">
              <span className="assurance-dot" />
              TÜV-zertifizierte Sicherheit
            </div>
          </div>

          <dl className="proof-grid" aria-label="Vertrauenskennzahlen">
            <div>
              <dt>500+</dt>
              <dd>aktive Shop-Partner</dd>
            </div>
            <div>
              <dt>24/7</dt>
              <dd>Incident Response</dd>
            </div>
            <div>
              <dt>47&nbsp;%</dt>
              <dd>durchschnittliche Einsparung</dd>
            </div>
          </dl>
        </div>
      </section>

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(schemaOrg) }}
      />

      <style jsx>{`
        :global(body) {
          margin: 0;
          font-family: "Inter", "Outfit", -apple-system, BlinkMacSystemFont,
            "Segoe UI", sans-serif;
          background-color: #000914;
          color: #f5f7ff;
        }

        .hero-shell {
          position: relative;
          min-height: 100vh;
          display: flex;
          align-items: center;
          justify-content: center;
          padding: 5rem 1.5rem;
          overflow: hidden;
          background-color: #00142f;
          opacity: 0;
          transform: translateY(24px);
          transition: opacity 900ms ease, transform 900ms ease;
        }

        .hero-shell--visible {
          opacity: 1;
          transform: translateY(0);
        }

        .media-layer {
          position: absolute;
          inset: 0;
        }

        .hero-video {
          position: absolute;
          inset: 0;
          width: 100%;
          height: 100%;
          object-fit: cover;
          display: block;
        }

        .hero-poster {
          position: absolute;
          inset: 0;
          background-size: cover;
          background-position: center;
          display: none;
        }

        @media (max-width: 768px) {
          .hero-video {
            display: none;
          }

          .hero-poster {
            display: block;
          }
        }

        .hero-overlay {
          position: absolute;
          inset: 0;
          background: rgba(0, 0, 0, 0.35);
        }

        .hero-content {
          position: relative;
          z-index: 1;
          width: min(960px, 100%);
          display: flex;
          flex-direction: column;
          gap: 1.5rem;
          text-align: left;
        }

        .eyebrow {
          letter-spacing: 0.3em;
          text-transform: uppercase;
          font-size: 0.75rem;
          color: #ffd700;
        }

        h1 {
          font-size: clamp(2.5rem, 4vw, 3.8rem);
          line-height: 1.1;
          color: #ffffff;
          margin: 0;
        }

        .hero-copy {
          font-size: 1.1rem;
          max-width: 640px;
          color: #e2e8ff;
          line-height: 1.7;
        }

        .cta-row {
          display: flex;
          flex-wrap: wrap;
          gap: 1rem;
          align-items: center;
        }

        .cta-button {
          background-color: #ffd700;
          color: #003366;
          text-decoration: none;
          font-weight: 600;
          padding: 0 2rem;
          min-height: 48px;
          display: inline-flex;
          align-items: center;
          justify-content: center;
          border-radius: 999px;
          transition: transform 200ms ease, box-shadow 200ms ease;
          box-shadow: 0 10px 40px rgba(255, 215, 0, 0.35);
        }

        .cta-button:hover {
          transform: translateY(-2px);
          box-shadow: 0 15px 45px rgba(255, 215, 0, 0.45);
        }

        .assurance {
          display: inline-flex;
          align-items: center;
          gap: 0.4rem;
          font-size: 0.95rem;
          color: #cbd5ff;
        }

        .assurance-dot {
          width: 10px;
          height: 10px;
          border-radius: 50%;
          background: linear-gradient(135deg, #4ade80, #10b981);
          display: inline-block;
        }

        .proof-grid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(160px, 1fr));
          gap: 1rem;
          margin-top: 1rem;
        }

        .proof-grid div {
          padding: 1rem 1.25rem;
          border-radius: 16px;
          background: rgba(0, 25, 61, 0.65);
          backdrop-filter: blur(8px);
          border: 1px solid rgba(255, 255, 255, 0.1);
        }

        .proof-grid dt {
          font-size: 2rem;
          font-weight: 700;
          color: #ffd700;
        }

        .proof-grid dd {
          margin: 0;
          font-size: 0.95rem;
          color: #dbe4ff;
        }

        @media (max-width: 640px) {
          .hero-shell {
            padding: 4rem 1.25rem 3rem;
          }

          .hero-content {
            text-align: center;
            align-items: center;
          }

          .hero-copy {
            font-size: 1rem;
          }

          .cta-row {
            flex-direction: column;
          }
        }
      `}</style>
    </>
  );
}
