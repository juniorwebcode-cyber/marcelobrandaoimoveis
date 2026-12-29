import React, { useEffect, useState } from 'react';

interface CinematicIntroProps {
  brokerName: string;
  creci: string;
  onComplete: () => void;
}

/**
 * 6-second open-canvas GPU-composited architectural intro drawing Sobral's iconic
 * Serra da Meruoca silhouette, cantilevered contemporary residences, and urban skyline,
 * followed by a crisp transform curtain reveal for Marcelo Brandão.
 */
export const CinematicIntro: React.FC<CinematicIntroProps> = ({
  brokerName,
  creci,
  onComplete,
}) => {
  const [isExiting, setIsExiting] = useState(false);

  useEffect(() => {
    const prefersReducedMotion =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (prefersReducedMotion) {
      const quickTimer = window.setTimeout(() => {
        setIsExiting(true);
        window.setTimeout(onComplete, 280);
      }, 900);
      return () => window.clearTimeout(quickTimer);
    }

    const exitTimer = window.setTimeout(() => {
      setIsExiting(true);
    }, 5400);

    const completeTimer = window.setTimeout(() => {
      onComplete();
    }, 6000);

    return () => {
      window.clearTimeout(exitTimer);
      window.clearTimeout(completeTimer);
    };
  }, [onComplete]);

  const handleSkip = () => {
    setIsExiting(true);
    window.setTimeout(onComplete, 320);
  };

  return (
    <div
      role="presentation"
      aria-label={`Abertura cinematográfica ${brokerName}`}
      className={`fixed inset-0 z-[100] flex flex-col items-center justify-center overflow-hidden bg-[#0A1628] bg-arch-grid-dark select-none transition-opacity duration-500 ease-out ${
        isExiting ? 'opacity-0 pointer-events-none' : 'opacity-100'
      }`}
    >
      {/* Subtle Ambient Radial Glow */}
      <div
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            'radial-gradient(circle at 50% 42%, rgba(31,78,140,0.36) 0%, rgba(10,22,40,0) 62%)',
        }}
        aria-hidden="true"
      />

      <div className="relative z-10 w-full max-w-[1280px] px-4 sm:px-8 lg:px-12 flex flex-col items-center justify-center">
        {/* Serra da Meruoca Horizon + Sobral Contemporary Residences SVG */}
        <svg
          viewBox="0 0 1200 400"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="w-full max-w-[1080px] h-auto"
          aria-hidden="true"
        >
          <defs>
            <linearGradient id="sobralMountainGlow" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#D8B46E" stopOpacity="0.28" />
              <stop offset="100%" stopColor="#1F4E8C" stopOpacity="0.04" />
            </linearGradient>
            <linearGradient id="sobralHouseGlass" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#3B74C4" stopOpacity="0.24" />
              <stop offset="100%" stopColor="#0A1628" stopOpacity="0.02" />
            </linearGradient>
          </defs>

          {/* Soft Interior Architectural Glow Wash */}
          <g
            className="intro-wash"
            style={{ ['--wash-delay' as string]: '2.1s', ['--wash-dur' as string]: '1.2s' }}
          >
            <path
              d="M 80 342 L 240 218 L 365 256 L 520 132 L 660 212 L 800 108 L 960 226 L 1120 342 Z"
              fill="url(#sobralMountainGlow)"
            />
            <rect x="440" y="218" width="320" height="124" fill="url(#sobralHouseGlass)" />
          </g>

          {/* 1. Serra da Meruoca Horizon Range */}
          <path
            pathLength={1}
            d="M 60 342 L 220 224 L 355 262 L 520 132 L 650 214 L 800 108 L 965 228 L 1140 342"
            stroke="#C49A52"
            strokeWidth="1.55"
            strokeOpacity="0.72"
            strokeLinecap="round"
            strokeLinejoin="round"
            className="intro-stroke"
            style={{ ['--draw-delay' as string]: '0s', ['--draw-dur' as string]: '1.6s' }}
          />

          {/* 2. Urban Boulevard Ground Lines */}
          <path
            pathLength={1}
            d="M 40 342 L 1160 342 M 180 356 L 1020 356 M 320 370 L 880 370"
            stroke="#D8B46E"
            strokeWidth="1.25"
            strokeOpacity="0.65"
            strokeLinecap="round"
            className="intro-stroke"
            style={{ ['--draw-delay' as string]: '0.25s', ['--draw-dur' as string]: '1.2s' }}
          />

          {/* 3. Center Contemporary Cantilevered Residence (Sobral Signature Architecture) */}
          <path
            pathLength={1}
            d="M 380 342 L 380 218 L 760 218 L 760 342 M 340 218 L 830 218 L 830 234 L 340 234 Z M 438 234 L 438 342 M 540 234 L 540 342 M 660 234 L 660 342 M 462 262 L 518 262 L 518 342 M 564 252 L 638 252 L 638 342 M 684 268 L 736 268 L 736 342 M 508 218 L 508 178 L 702 178 L 702 218 M 488 178 L 722 178 L 722 190 L 488 190 Z"
            stroke="#E2E8F0"
            strokeWidth="1.8"
            strokeLinecap="round"
            strokeLinejoin="round"
            className="intro-stroke"
            style={{ ['--draw-delay' as string]: '0.55s', ['--draw-dur' as string]: '1.75s' }}
          />

          {/* 4. Left & Right Sobral Modern Towers */}
          <path
            pathLength={1}
            d="M 145 342 L 145 248 L 245 248 L 245 342 M 170 248 L 170 342 M 218 248 L 218 342 M 145 280 L 245 280 M 145 312 L 245 312 M 268 342 L 268 278 L 352 278 L 352 342 M 856 342 L 856 268 L 938 268 L 938 342 M 962 342 L 962 196 L 1058 196 L 1058 342 M 988 196 L 988 342 M 1028 196 L 1028 342 M 962 232 L 1058 232 M 962 268 L 1058 268 M 962 304 L 1058 304"
            stroke="#E2E8F0"
            strokeWidth="1.25"
            strokeOpacity="0.82"
            strokeLinejoin="round"
            className="intro-stroke"
            style={{ ['--draw-delay' as string]: '0.95s', ['--draw-dur' as string]: '1.6s' }}
          />

          {/* 5. Royal Blue Accent Perspective Lines */}
          <path
            pathLength={1}
            d="M 380 234 L 315 342 M 760 234 L 840 342 M 120 342 L 1080 342"
            stroke="#3B74C4"
            strokeWidth="1.5"
            strokeLinecap="round"
            className="intro-stroke"
            style={{ ['--draw-delay' as string]: '1.45s', ['--draw-dur' as string]: '1.4s' }}
          />
        </svg>

        {/* Broker Name Reveal via Pure GPU Transform Curtain */}
        <div className="mt-4 sm:mt-6 text-center relative max-w-4xl w-full flex flex-col items-center">
          <div className="relative inline-block overflow-hidden py-1 px-2">
            <h1
              className="font-display font-semibold tracking-[-0.03em] text-white whitespace-nowrap"
              style={{ fontSize: 'clamp(2.1rem, 5.8vw, 4.7rem)', lineHeight: 1.06 }}
            >
              {brokerName}
            </h1>
            <div
              className="intro-ink-curtain pointer-events-none absolute inset-0 bg-[#0A1628] flex items-center"
              aria-hidden="true"
            >
              <div className="w-[2px] h-[78%] bg-gradient-to-b from-transparent via-[#D8B46E] to-transparent" />
            </div>
          </div>

          <svg
            viewBox="0 0 460 28"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            className="w-56 sm:w-80 h-auto -mt-1"
            aria-hidden="true"
          >
            <path
              pathLength={1}
              d="M 20 18 C 110 8, 220 10, 310 14 C 370 16, 415 11, 444 6"
              stroke="#C49A52"
              strokeWidth="2"
              strokeLinecap="round"
              className="intro-stroke"
              style={{ ['--draw-delay' as string]: '2.4s', ['--draw-dur' as string]: '1.7s' }}
            />
          </svg>

          <div
            className="intro-wash mt-3 flex flex-wrap items-center justify-center gap-x-3 gap-y-1 text-[11px] sm:text-xs uppercase tracking-[0.22em] text-[#CBD5E1] font-medium"
            style={{ ['--wash-delay' as string]: '3.3s', ['--wash-dur' as string]: '0.8s' }}
          >
            <span>Compra • Aluguel • Venda</span>
            <span className="text-[#D8B46E]" aria-hidden="true">·</span>
            <span>Sobral - CE</span>
            <span className="text-[#D8B46E]" aria-hidden="true">·</span>
            <span className="text-white font-semibold">{creci}</span>
          </div>
        </div>
      </div>

      {/* Bottom Progress Line & Bottom-Right Skip Action */}
      <div className="absolute bottom-0 left-0 right-0 h-[3px] bg-white/10">
        <div className="intro-progress-bar h-full w-full bg-gradient-to-r from-[#1F4E8C] via-[#D8B46E] to-[#1F4E8C]" />
      </div>

      <button
        type="button"
        onClick={handleSkip}
        className="btn-fx absolute bottom-5 right-5 sm:bottom-6 sm:right-8 z-20 rounded-full bg-white/10 border border-white/25 text-[11px] uppercase tracking-[0.2em] text-white/90 hover:bg-white hover:text-[#0A1628] px-5 py-2.5 cursor-pointer"
      >
        Pular abertura
      </button>
    </div>
  );
};
