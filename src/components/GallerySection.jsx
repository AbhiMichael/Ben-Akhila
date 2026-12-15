import { useEffect, useMemo, useRef, useState } from "react";

export const GALLERY_IMAGES = [
  "/gallery/photo_2_2026-12-15_11-53-56.jpg",
  "/gallery/photo_3_2026-12-15_11-53-56.jpg",
  "/gallery/photo_4_2026-12-15_11-53-56.jpg",
  "/gallery/photo_5_2026-12-15_11-53-56.jpg",
  "/gallery/photo_6_2026-12-15_11-53-56.jpg",
  "/gallery/photo_7_2026-12-15_11-53-56.jpg",
  "/gallery/photo_8_2026-12-15_11-53-56.jpg",
];

// Four staggered vertical columns of varying widths so every photo renders
// uncropped at its full natural aspect ratio while creating varied sizes
// and an organic staggered skyline closely touching on all sides.
const COLUMNS = [
  { flex: 0.85, offsetTop: 30, count: 2 },
  { flex: 1.12, offsetTop: 0, count: 2 },
  { flex: 1.63, offsetTop: 40, count: 1 },
  { flex: 1.0, offsetTop: 16, count: 2 },
];

function shuffleArray(items) {
  const arr = [...items];
  for (let i = arr.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  return arr;
}

function FallingParticle() {
  const [style, setStyle] = useState({});

  useEffect(() => {
    const randomLeft = Math.random() * 100;
    const randomDelay = Math.random() * 8;
    const randomDuration = 6 + Math.random() * 6;
    const randomScale = 0.4 + Math.random() * 0.7;

    setStyle({
      left: `${randomLeft}%`,
      animationDelay: `${randomDelay}s`,
      animationDuration: `${randomDuration}s`,
      transform: `scale(${randomScale})`,
    });
  }, []);

  return (
    <svg
      className="wc-global-petal"
      style={style}
      viewBox="0 0 30 30"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      <path
        d="M15 5 C22 12 25 18 15 25 C5 18 8 12 15 5 Z"
        fill="#b8874f"
        fillOpacity="0.25"
      />
    </svg>
  );
}

function HeaderFlourish({ className = "" }) {
  return (
    <svg
      width="60"
      height="20"
      viewBox="0 0 60 20"
      fill="none"
      className={`wc-gallery-flourish ${className}`}
      aria-hidden="true"
    >
      <path
        d="M10 10 C 20 2, 25 18, 30 10 C 35 2, 40 18, 50 10"
        stroke="#b8874f"
        strokeWidth="1"
        strokeLinecap="round"
      />
      <circle cx="5" cy="10" r="1.5" fill="#b8874f" />
      <circle cx="55" cy="10" r="1.5" fill="#b8874f" />
    </svg>
  );
}

export default function GallerySection() {
  const sectionRef = useRef(null);
  const [isVisible, setIsVisible] = useState(false);
  const [activeIndex, setActiveIndex] = useState(null);
  const particles = Array.from({ length: 20 }, (_, i) => i);

  const photos = useMemo(() => shuffleArray(GALLERY_IMAGES), []);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.1 },
    );

    if (sectionRef.current) observer.observe(sectionRef.current);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (activeIndex === null) return;
    document.body.style.overflow = "hidden";
    const onKeyDown = (e) => {
      if (e.key === "Escape") setActiveIndex(null);
      if (e.key === "ArrowRight") {
        setActiveIndex((prev) => (prev + 1) % photos.length);
      }
      if (e.key === "ArrowLeft") {
        setActiveIndex((prev) => (prev - 1 + photos.length) % photos.length);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [activeIndex, photos.length]);

  let cursor = 0;
  const columnGroups = COLUMNS.map((col) => {
    const items = [];
    for (let i = 0; i < col.count && cursor < photos.length; i++) {
      items.push({ src: photos[cursor], idx: cursor });
      cursor++;
    }
    return { ...col, items };
  });

  return (
    <section className="wc-gallery-section" ref={sectionRef}>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Great+Vibes&display=swap');

        .wc-gallery-section {
          position: relative;
          width: 100%;
          background-color: #faf7f2;
          display: flex;
          flex-direction: column;
          align-items: center;
          padding: 40px 10px 48px;
          overflow: hidden;
        }

        .wc-gallery-inner {
          position: relative;
          z-index: 4;
          width: 100%;
          opacity: ${isVisible ? 1 : 0};
          transform: translateY(${isVisible ? 0 : "24px"});
          transition: opacity 0.9s ease, transform 0.9s ease;
        }

        .wc-gallery-title-area {
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 12px;
          margin-bottom: 8px;
        }

        .wc-gallery-title-area h2 {
          font-family: var(--great);
          font-size: 2.3rem;
          color: #9c836c;
          font-weight: 400;
        }

        .wc-gallery-flourish-right {
          transform: scaleX(-1);
        }

        .wc-gallery-subtitle {
          text-align: center;
          font-family: var(--serif);
          font-style: italic;
          font-size: 0.9rem;
          color: #7c7060;
          margin-bottom: 18px;
        }

        .wc-gallery-columns {
          display: flex;
          align-items: flex-start;
          width: 100%;
          gap: 3px;
        }

        .wc-gallery-col {
          display: flex;
          flex-direction: column;
          gap: 3px;
          min-width: 0;
        }

        .wc-gallery-tile {
          display: block;
          width: 100%;
          padding: 0;
          margin: 0;
          border: none;
          background: transparent;
          cursor: pointer;
          overflow: hidden;
          transition: opacity 0.25s ease, transform 0.25s ease;
        }

        .wc-gallery-tile:hover {
          opacity: 0.92;
          transform: scale(1.01);
        }

        .wc-gallery-tile img {
          display: block;
          width: 100%;
          height: auto;
          object-fit: contain;
        }

        /* Lightbox */
        .wc-gallery-lightbox {
          position: fixed;
          inset: 0;
          z-index: 1100;
          background: rgba(24, 20, 16, 0.88);
          backdrop-filter: blur(4px);
          display: flex;
          align-items: center;
          justify-content: center;
          padding: 20px;
        }

        .wc-gallery-lightbox__frame {
          position: relative;
          max-width: 520px;
          width: 100%;
          max-height: 88vh;
          display: flex;
          align-items: center;
          justify-content: center;
        }

        .wc-gallery-lightbox__img {
          max-width: 100%;
          max-height: 85vh;
          width: auto;
          height: auto;
          border: 2px solid #fcfaf6;
          box-shadow: 0 20px 50px rgba(0, 0, 0, 0.5);
          object-fit: contain;
        }

        .wc-gallery-lightbox__close {
          position: absolute;
          top: -38px;
          right: 0;
          background: none;
          border: none;
          color: #f4efe6;
          font-size: 1.9rem;
          line-height: 1;
          cursor: pointer;
          padding: 4px 8px;
        }

        .wc-gallery-lightbox__nav {
          position: absolute;
          top: 50%;
          transform: translateY(-50%);
          background: rgba(244, 239, 230, 0.16);
          border: 1px solid rgba(244, 239, 230, 0.35);
          color: #f4efe6;
          width: 36px;
          height: 36px;
          border-radius: 50%;
          font-size: 1.2rem;
          cursor: pointer;
          display: flex;
          align-items: center;
          justify-content: center;
        }

        .wc-gallery-lightbox__nav--prev { left: 8px; }
        .wc-gallery-lightbox__nav--next { right: 8px; }
      `}</style>

      <div className="wc-global-particle-field">
        {particles.map((id) => (
          <FallingParticle key={`gallery-petal-${id}`} />
        ))}
      </div>

      <div className="wc-gallery-inner">
        <div className="wc-gallery-title-area">
          <HeaderFlourish />
          <h2>Our Moments</h2>
          <HeaderFlourish className="wc-gallery-flourish-right" />
        </div>
        <p className="wc-gallery-subtitle">Memories captured together</p>

        <div className="wc-gallery-columns">
          {columnGroups.map((col, colIdx) => (
            <div
              key={colIdx}
              className="wc-gallery-col"
              style={{
                flex: col.flex,
                paddingTop: `${col.offsetTop}px`,
              }}
            >
              {col.items.map((item) => (
                <button
                  key={item.src}
                  type="button"
                  className="wc-gallery-tile"
                  onClick={() => setActiveIndex(item.idx)}
                  aria-label={`View gallery photo ${item.idx + 1}`}
                >
                  <img
                    src={item.src}
                    alt={`Ben and Akhila moment ${item.idx + 1}`}
                  />
                </button>
              ))}
            </div>
          ))}
        </div>
      </div>

      {activeIndex !== null && (
        <div
          className="wc-gallery-lightbox"
          onClick={() => setActiveIndex(null)}
          role="dialog"
          aria-modal="true"
          aria-label="Gallery photo preview"
        >
          <div
            className="wc-gallery-lightbox__frame"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              className="wc-gallery-lightbox__close"
              onClick={() => setActiveIndex(null)}
              aria-label="Close preview"
            >
              &times;
            </button>
            <button
              type="button"
              className="wc-gallery-lightbox__nav wc-gallery-lightbox__nav--prev"
              onClick={() =>
                setActiveIndex(
                  (activeIndex - 1 + photos.length) % photos.length,
                )
              }
              aria-label="Previous photo"
            >
              &#8249;
            </button>
            <img
              className="wc-gallery-lightbox__img"
              src={photos[activeIndex]}
              alt={`Ben and Akhila moment ${activeIndex + 1}`}
            />
            <button
              type="button"
              className="wc-gallery-lightbox__nav wc-gallery-lightbox__nav--next"
              onClick={() => setActiveIndex((activeIndex + 1) % photos.length)}
              aria-label="Next photo"
            >
              &#8250;
            </button>
          </div>
        </div>
      )}
    </section>
  );
}
