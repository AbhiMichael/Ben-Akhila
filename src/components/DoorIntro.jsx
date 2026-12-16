import { useEffect, useMemo, useState } from "react";

function GoldDust({ count = 18 }) {
  const specks = useMemo(
    () =>
      Array.from({ length: count }, (_, i) => ({
        id: i,
        top: 18 + Math.random() * 64,
        driftX: (Math.random() - 0.5) * 140,
        driftY: (Math.random() - 0.65) * 110,
        size: 3 + Math.random() * 5,
        delay: Math.random() * 0.45,
        duration: 1.4 + Math.random() * 1.1,
      })),
    [count],
  );

  return (
    <div className="wc-door-dust" aria-hidden="true">
      {specks.map((s) => (
        <span
          key={s.id}
          className="wc-door-dust__speck"
          style={{
            top: `${s.top}%`,
            width: `${s.size}px`,
            height: `${s.size}px`,
            animationDelay: `${s.delay}s`,
            animationDuration: `${s.duration}s`,
            "--dx": `${s.driftX}px`,
            "--dy": `${s.driftY}px`,
          }}
        />
      ))}
    </div>
  );
}

export default function DoorIntro({ isReady, onOpenStart, onComplete }) {
  // phase: "closed" -> "opening" -> "fading" -> "done"
  const [phase, setPhase] = useState("closed");

  const startOpening = () => {
    setPhase((prev) => {
      if (prev !== "closed") return prev;
      if (onOpenStart) onOpenStart();
      return "opening";
    });
  };

  // Auto-start after a brief dramatic beat once all assets are loaded,
  // while still letting the visitor tap immediately to open sooner.
  useEffect(() => {
    if (!isReady || phase !== "closed") return;
    const autoTimer = setTimeout(startOpening, 1200);
    return () => clearTimeout(autoTimer);
  }, [isReady, phase]);

  useEffect(() => {
    if (phase !== "opening") return;
    const fadeTimer = setTimeout(() => setPhase("fading"), 2250);
    return () => clearTimeout(fadeTimer);
  }, [phase]);

  useEffect(() => {
    if (phase !== "fading") return;
    const doneTimer = setTimeout(() => {
      setPhase("done");
      if (onComplete) onComplete();
    }, 520);
    return () => clearTimeout(doneTimer);
  }, [phase, onComplete]);

  if (phase === "done") return null;

  const isOpening = phase === "opening" || phase === "fading";
  const isFading = phase === "fading";

  return (
    <div
      className={`wc-door-overlay ${isOpening ? "is-opening" : ""} ${
        isFading ? "is-fading" : ""
      }`}
      onClick={isReady ? startOpening : undefined}
      role="button"
      tabIndex={0}
      onKeyDown={(e) => {
        if ((e.key === "Enter" || e.key === " ") && isReady) {
          e.preventDefault();
          startOpening();
        }
      }}
      aria-label="Open wedding invitation doors"
    >
      <style>{`
        .wc-door-overlay {
          position: absolute;
          inset: 0;
          height: 100vh;
          height: 100svh;
          z-index: 40;
          overflow: hidden;
          perspective: 1800px;
          perspective-origin: 50% 50%;
          cursor: pointer;
          opacity: 1;
          transition: opacity 0.52s ease;
          user-select: none;
          -webkit-tap-highlight-color: transparent;
        }

        .wc-door-overlay.is-fading {
          opacity: 0;
          pointer-events: none;
        }

        /* Warm shadowed veil behind the doors that lifts as they part */
        .wc-door-veil {
          position: absolute;
          inset: 0;
          background: radial-gradient(
            ellipse at 50% 42%,
            rgba(255, 240, 206, 0.12) 0%,
            rgba(46, 32, 18, 0.52) 100%
          );
          opacity: 1;
          transition: opacity 2.1s cubic-bezier(0.22, 0.85, 0.32, 1);
          pointer-events: none;
          z-index: 1;
        }

        .wc-door-overlay.is-opening .wc-door-veil {
          opacity: 0;
        }

        /* Center golden light beam spilling through the seam as doors part */
        .wc-door-seam-glow {
          position: absolute;
          top: 0;
          bottom: 0;
          left: 50%;
          width: 4px;
          transform: translateX(-50%) scaleX(0.3);
          background: linear-gradient(
            90deg,
            transparent 0%,
            rgba(255, 232, 178, 0.85) 35%,
            rgba(255, 249, 230, 0.98) 50%,
            rgba(255, 232, 178, 0.85) 65%,
            transparent 100%
          );
          box-shadow: 0 0 28px 8px rgba(235, 195, 118, 0.55);
          opacity: 0;
          z-index: 2;
          pointer-events: none;
          transition:
            opacity 0.6s ease,
            transform 1.8s cubic-bezier(0.22, 0.85, 0.32, 1);
        }

        .wc-door-overlay.is-opening .wc-door-seam-glow {
          opacity: 0.9;
          transform: translateX(-50%) scaleX(26);
        }

        .wc-door-overlay.is-fading .wc-door-seam-glow {
          opacity: 0;
        }

        /* Left & Right 3D Door Leaves */
        .wc-door-leaf {
          position: absolute;
          top: 0;
          bottom: 0;
          width: 50%;
          overflow: hidden;
          z-index: 3;
          transform-style: preserve-3d;
          backface-visibility: visible;
          will-change: transform;
          transition:
            transform 2.25s cubic-bezier(0.22, 0.86, 0.3, 1),
            box-shadow 2.25s cubic-bezier(0.22, 0.86, 0.3, 1);
        }

        .wc-door-leaf--left {
          left: 0;
          transform-origin: left center;
          transform: rotateY(0deg);
          box-shadow: inset -1px 0 0 rgba(168, 130, 76, 0.35);
        }

        .wc-door-leaf--right {
          left: 50%;
          transform-origin: right center;
          transform: rotateY(0deg);
          box-shadow: inset 1px 0 0 rgba(168, 130, 76, 0.35);
        }

        .wc-door-overlay.is-opening .wc-door-leaf--left {
          transform: rotateY(-106deg);
          box-shadow:
            inset -2px 0 6px rgba(240, 205, 140, 0.5),
            18px 0 36px rgba(34, 22, 10, 0.45);
        }

        .wc-door-overlay.is-opening .wc-door-leaf--right {
          transform: rotateY(106deg);
          box-shadow:
            inset 2px 0 6px rgba(240, 205, 140, 0.5),
            -18px 0 36px rgba(34, 22, 10, 0.45);
        }

        .wc-door-img {
          display: block;
          width: 200%;
          max-width: none;
          height: 100%;
          object-fit: cover;
          object-position: center center;
          pointer-events: none;
        }

        .wc-door-img--left {
          margin-left: 0;
        }

        .wc-door-img--right {
          margin-left: -100%;
        }

        /* Realistic directional shading as each door turns */
        .wc-door-shade {
          position: absolute;
          inset: 0;
          opacity: 0;
          pointer-events: none;
          transition: opacity 2.1s cubic-bezier(0.22, 0.86, 0.3, 1);
        }

        .wc-door-shade--left {
          background: linear-gradient(
            to left,
            rgba(38, 25, 12, 0.52) 0%,
            rgba(38, 25, 12, 0.16) 55%,
            rgba(255, 240, 208, 0.08) 100%
          );
        }

        .wc-door-shade--right {
          background: linear-gradient(
            to right,
            rgba(38, 25, 12, 0.52) 0%,
            rgba(38, 25, 12, 0.16) 55%,
            rgba(255, 240, 208, 0.08) 100%
          );
        }

        .wc-door-overlay.is-opening .wc-door-shade {
          opacity: 1;
        }

        /* Subtle pulsing aura on the OPEN wax seal while closed */
        .wc-door-seal-pulse {
          position: absolute;
          top: 36.5%;
          left: 50%;
          width: 108px;
          height: 108px;
          transform: translate(-50%, -50%);
          border-radius: 50%;
          border: 1.5px solid rgba(212, 168, 92, 0.6);
          box-shadow: 0 0 22px rgba(212, 168, 92, 0.38);
          z-index: 4;
          pointer-events: none;
          animation: wc-seal-breathe 2.2s ease-in-out infinite;
          transition: opacity 0.35s ease;
        }

        .wc-door-overlay.is-opening .wc-door-seal-pulse {
          opacity: 0;
          animation: none;
        }

        @keyframes wc-seal-breathe {
          0%, 100% {
            transform: translate(-50%, -50%) scale(0.95);
            opacity: 0.35;
          }
          50% {
            transform: translate(-50%, -50%) scale(1.14);
            opacity: 0.85;
          }
        }

        .wc-door-tap-hint {
          position: absolute;
          top: 24%;
          left: 50%;
          transform: translateX(-50%);
          z-index: 4;
          font-family: var(--serif);
          font-style: italic;
          font-size: 0.82rem;
          letter-spacing: 0.14em;
          text-transform: uppercase;
          color: #7a5832;
          background: rgba(252, 246, 232, 0.72);
          border: 1px solid rgba(184, 135, 79, 0.32);
          padding: 5px 14px;
          border-radius: 999px;
          backdrop-filter: blur(2px);
          pointer-events: none;
          animation: wc-hint-fade 2.2s ease-in-out infinite;
          transition: opacity 0.3s ease;
        }

        .wc-door-overlay.is-opening .wc-door-tap-hint {
          opacity: 0;
          animation: none;
        }

        @keyframes wc-hint-fade {
          0%, 100% { opacity: 0.55; }
          50% { opacity: 0.95; }
        }

        /* Drifting golden dust particles when opening */
        .wc-door-dust {
          position: absolute;
          inset: 0;
          z-index: 5;
          pointer-events: none;
        }

        .wc-door-dust__speck {
          position: absolute;
          left: 50%;
          border-radius: 50%;
          background: radial-gradient(
            circle,
            rgba(255, 246, 210, 0.95) 0%,
            rgba(214, 168, 86, 0.75) 60%,
            transparent 100%
          );
          opacity: 0;
          animation: wc-dust-float ease-out forwards;
        }

        @keyframes wc-dust-float {
          0% {
            opacity: 0;
            transform: translate(-50%, 0) scale(0.4);
          }
          20% {
            opacity: 0.95;
          }
          100% {
            opacity: 0;
            transform: translate(calc(-50% + var(--dx)), var(--dy)) scale(1.1);
          }
        }
      `}</style>

      <div className="wc-door-veil" aria-hidden="true" />
      <div className="wc-door-seam-glow" aria-hidden="true" />

      <div className="wc-door-leaf wc-door-leaf--left">
        <img
          src="/door.png"
          alt=""
          className="wc-door-img wc-door-img--left"
        />
        <div className="wc-door-shade wc-door-shade--left" />
      </div>

      <div className="wc-door-leaf wc-door-leaf--right">
        <img
          src="/door.png"
          alt=""
          className="wc-door-img wc-door-img--right"
        />
        <div className="wc-door-shade wc-door-shade--right" />
      </div>

      {isReady && !isOpening && (
        <>
          <div className="wc-door-seal-pulse" aria-hidden="true" />
          <span className="wc-door-tap-hint">Tap to Open</span>
        </>
      )}

      {isOpening && <GoldDust />}
    </div>
  );
}
