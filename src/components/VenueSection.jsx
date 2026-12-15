import { useEffect, useState, useRef } from "react";

// Minimalist single petal/leaf animation particle generator
function FallingParticle({ id }) {
  const [style, setStyle] = useState({});

  useEffect(() => {
    // Generate organic drifting behavior properties
    const randomLeft = Math.random() * 100; // start position cross-width %
    const randomDelay = Math.random() * 8; // staggered entries
    const randomDuration = 6 + Math.random() * 6; // flight time variance
    const randomScale = 0.4 + Math.random() * 0.7; // size variance

    setStyle({
      left: `${randomLeft}%`,
      animationDelay: `${randomDelay}s`,
      animationDuration: `${randomDuration}s`,
      transform: `scale(${randomScale})`,
    });
  }, []);

  return (
    <svg
      className="wc-petal"
      style={style}
      viewBox="0 0 30 30"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      {/* Delicate floating organic leaf outline path structure */}
      <path
        d="M15 5 C22 12 25 18 15 25 C5 18 8 12 15 5 Z"
        fill="#b8874f"
        fillOpacity="0.25"
      />
    </svg>
  );
}

// Aesthetic geometric separator element mirroring traditional line-drawings
function CornerFlourish({ className }) {
  return (
    <svg
      className={className}
      viewBox="0 0 100 100"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      <path
        d="M5,95 L5,5 L95,5"
        stroke="#b8874f"
        strokeWidth="1"
        strokeLinecap="round"
        strokeDasharray="4 4"
      />
      <circle cx="5" cy="5" r="3" fill="#b8874f" />
    </svg>
  );
}

export default function VenueSection() {
  const sectionRef = useRef(null);
  const [isVisible, setIsVisible] = useState(false);

  // Creates an array of 20 elements for falling particles
  const particles = Array.from({ length: 20 }, (_, i) => i);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
        }
      },
      { threshold: 0.1 },
    );

    if (sectionRef.current) observer.observe(sectionRef.current);
    return () => observer.disconnect();
  }, []);

  const handleMapRedirect = () => {
    window.open(
      "https://www.google.com/maps/search/?api=1&query=St.+Joseph%27s+Major+Archiepiscopal+Pilgrim+Church,+Peravoor,+Thondiyil",
      "_blank",
      "noopener,noreferrer",
    );
  };

  const handleMapRedirect2 = () => {
    window.open(
      "https://www.google.com/maps/search/?api=1&query=St.+Joseph%27s+Parish+Hall,+Thondiyil,+Peravoor",
      "_blank",
      "noopener,noreferrer",
    );
  };

  return (
    <section className="wc-venue-redesign" ref={sectionRef}>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Great+Vibes&display=swap');

        .wc-venue-redesign {
          position: relative;
          width: 100%;
          min-height: 100vh;
          min-height: 100svh;
          background-color: #dad4c7;
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: center;
          padding: 80px 24px;
          overflow: hidden;
        }

        /* Ambient organic falling leaves graphics adjustments */
        .wc-petal-container {
          position: absolute;
          inset: 0;
          pointer-events: none;
          z-index: 1;
        }
        .wc-petal {
          position: absolute;
          top: -30px;
          width: 18px;
          height: 18px;
          opacity: 0;
          animation: wc-fall-drift linear infinite;
        }
        @keyframes wc-fall-drift {
          0% { top: -5%; opacity: 0; transform: translateX(0) rotate(0deg); }
          10% { opacity: 0.7; }
          90% { opacity: 0.7; }
          100% { top: 105%; opacity: 0; transform: translateX(60px) rotate(360deg); }
        }

        /* Corner line layouts */
        .wc-corner {
          position: absolute;
          width: 60px;
          height: 60px;
          z-index: 2;
          pointer-events: none;
          opacity: 0.6;
        }
        .wc-corner-tl { top: 30px; left: 30px; }
        .wc-corner-tr { top: 30px; right: 30px; transform: rotate(90deg); }
        .wc-corner-bl { bottom: 30px; left: 30px; transform: rotate(-90deg); }
        .wc-corner-br { bottom: 30px; right: 30px; transform: rotate(180deg); }

        /* Main Content Grid */
        .wc-venue-card {
          position: relative;
          z-index: 3;
          width: 100%;
          max-width: 580px;
          text-align: center;
          display: flex;
          flex-direction: column;
          align-items: center;
          opacity: ${isVisible ? 1 : 0};
          transform: translateY(${isVisible ? 0 : "30px"});
          transition: opacity 1.2s cubic-bezier(0.25, 1, 0.5, 1), transform 1.2s cubic-bezier(0.25, 1, 0.5, 1);
        }

        .wc-venue-media {
          display: flex;
          justify-content: center;
          width: 100%;
        }

        .wc-venue-text {
          display: flex;
          flex-direction: column;
          align-items: center;
          width: 100%;
        }

        .wc-venue__eyebrow {
          font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif;
          font-size: 0.75rem;
          letter-spacing: 0.3em;
          text-transform: uppercase;
          color: #5c5545;
          margin-bottom: 8px;
        }

        .wc-venue__title {
          font-family: 'Great Vibes', cursive;
          font-size: 2.2rem;
          color: #4a3f2c;
          line-height: 1.2;
          margin-bottom: 24px;
        }

        /* Framed Church Miniature Layout Frame */
        .wc-church-frame {
          position: relative;
          width: 100%;
          max-width: 400px;
          height: auto;
          margin-bottom: 28px;
          padding: 8px;
          border: 1px solid rgba(184, 135, 79, 0.01);
          background: rgba(255, 255, 255, 0);
          box-shadow: 0 8px 24px rgba(0, 0, 0, 0);
          transition: transform 0.4s ease;
        }
        .wc-church-frame:hover {
          transform: scale(1.03);
        }
        .wc-church-frame__img {
          width: 100%;
          height: auto;
          display: block;
        }

        .wc-venue__quote {
          font-family: 'Great Vibes', cursive;
          font-size: 1.45rem;
          color: #70634e;
          max-width: 440px;
          line-height: 1.4;
          margin-bottom: 32px;
          font-style: italic;
        }

        .wc-venue__time-block {
          font-family: -apple-system, BlinkMacSystemFont, sans-serif;
          font-size: 0.95rem;
          letter-spacing: 0.1em;
          text-transform: uppercase;
          color: #4a3f2c;
          font-weight: 500;
          margin-bottom: 24px;
          border-top: 1px solid rgba(184, 135, 79, 0.3);
          border-bottom: 1px solid rgba(184, 135, 79, 0.3);
          padding: 12px 24px;
        }

        .wc-venue__reception-text {
          font-family: -apple-system, BlinkMacSystemFont, sans-serif;
          font-size: 0.95rem;
          letter-spacing: 0.05em;
          color: #4a3f2c;
          font-weight: 500;
          margin-bottom: 24px;
          text-align: center;
        }

        /* Map Box Call To Action Container */
        .wc-map-anchor-box {
          cursor: pointer;
          width: 100%;
          max-width: 400px;
          padding: 20px;
          background: #fdfbf7;
          border: 1px solid rgba(184, 135, 79, 0.35);
          box-shadow: 0 4px 16px rgba(0, 0, 0, 0.04);
          display: flex;
          align-items: center;
          gap: 16px;
          text-align: left;
          transition: all 0.3s ease;
        }
        .wc-map-anchor-box:hover {
          background: #f7f3e8;
          border-color: #b8874f;
          transform: translateY(-2px);
          box-shadow: 0 6px 20px rgba(184, 135, 79, 0.15);
        }

        .wc-map-icon-wrapper {
          width: 44px;
          height: 44px;
          border-radius: 50%;
          background: rgba(184, 135, 79, 0.12);
          display: flex;
          align-items: center;
          justify-content: center;
          flex-shrink: 0;
        }
        .wc-map-details h4 {
          font-family: -apple-system, BlinkMacSystemFont, sans-serif;
          font-size: 0.85rem;
          font-weight: 600;
          color: #4a3f2c;
          letter-spacing: 0.02em;
          margin-bottom: 2px;
        }
        .wc-map-details p {
          font-family: -apple-system, BlinkMacSystemFont, sans-serif;
          font-size: 0.75rem;
          color: #7c725e;
        }
      `}</style>

      {/* Falling Leaf Elements Layer */}
      <div className="wc-petal-container">
        {particles.map((id) => (
          <FallingParticle key={id} id={id} />
        ))}
      </div>

      {/* Linear Border Elements Framework */}
      <CornerFlourish className="wc-corner wc-corner-tl" />
      <CornerFlourish className="wc-corner wc-corner-tr" />
      <CornerFlourish className="wc-corner wc-corner-bl" />
      <CornerFlourish className="wc-corner wc-corner-br" />

      {/* Main Structural Typography Grid Frame */}
      <div className="wc-venue-card">
        <div className="wc-venue-media">
          <div className="wc-church-frame">
            <img
              className="wc-church-frame__img"
              src="/church1.webp"
              alt="St. Joseph's Major Archiepiscopal Pilgrim Church, Peravoor"
            />
          </div>
        </div>

        <div className="wc-venue-text">
          <p className="wc-venue__eyebrow">Venue</p>
          <h3 className="wc-venue__title">
            St. Joseph&apos;s Major Archiepiscopal Pilgrim Church, Peravoor
          </h3>

          <p className="wc-venue__quote">
            "Two paths crossing in silence, bound forever by love, built upon
            grace, and blessed under the eye of Heaven."
          </p>

          <div className="wc-venue__time-block">
            Solemn Ceremony at 11:00 AM &bull; All Are Welcome
          </div>

          {/* Mapbox Trigger Interface Container */}
          <div
            className="wc-map-anchor-box"
            onClick={handleMapRedirect}
            role="button"
            tabIndex={0}
            style={{ marginBottom: "20px" }}
          >
            <div className="wc-map-icon-wrapper">
              <svg
                width="20"
                height="20"
                viewBox="0 0 24 24"
                fill="none"
                stroke="#b8874f"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" />
                <circle cx="12" cy="10" r="3" />
              </svg>
            </div>
            <div className="wc-map-details">
              <h4>View Church Location on Maps</h4>
              <p>Thondiyil P.O., Peravoor, Kannur, Kerala 670673</p>
            </div>
          </div>

          <p className="wc-venue__reception-text">
            Reception will be held at &ldquo;ST. JOSEPH&apos;S PARISH HALL&rdquo; Thondiyil
          </p>

          {/* Mapbox Trigger Interface Container 2 */}
          <div
            className="wc-map-anchor-box"
            onClick={handleMapRedirect2}
            role="button"
            tabIndex={0}
          >
            <div className="wc-map-icon-wrapper">
              <svg
                width="20"
                height="20"
                viewBox="0 0 24 24"
                fill="none"
                stroke="#b8874f"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" />
                <circle cx="12" cy="10" r="3" />
              </svg>
            </div>
            <div className="wc-map-details">
              <h4>View Parish Hall Location on Maps</h4>
              <p>Thondiyil, Peravoor, Kannur, Kerala 670673</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
