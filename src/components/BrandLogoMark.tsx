import React from 'react';

interface BrandLogoMarkProps {
  className?: string;
  variant?: 'light' | 'dark';
}

/**
 * Exclusive transparent architectural monogram emblem crafted for Marcelo Brandão.
 * Features a refined MB geometric monogram framed by a subtle Sobral roof peak and Serra da Meruoca horizon.
 */
export const BrandLogoMark: React.FC<BrandLogoMarkProps> = ({
  className = 'w-9 h-9',
  variant = 'light',
}) => {
  const primary = variant === 'dark' ? '#FFFFFF' : '#0A1628';
  const accent = '#C49A52';
  const secondary = variant === 'dark' ? '#6B9CE8' : '#1F4E8C';

  return (
    <svg
      viewBox="0 0 64 64"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      {/* Architectural Diamond / Corner Frame */}
      <path
        d="M10 22V12H24M54 42V52H40"
        stroke={accent}
        strokeWidth="2.1"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      {/* Stylized M */}
      <path
        d="M14 46V20L24 34L34 20V46"
        stroke={primary}
        strokeWidth="2.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      {/* Stylized B intertwined cleanly with the M pillar */}
      <path
        d="M34 20H43.5C47.5 20 50 22.3 50 26C50 29.3 47.7 31.6 43.8 32.1C48.4 32.6 51 35.1 51 39C51 43.2 48.2 46 43.5 46H34"
        stroke={secondary}
        strokeWidth="2.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      {/* Subtle Horizon Base Line */}
      <path
        d="M8 52H34"
        stroke={primary}
        strokeWidth="1.9"
        strokeLinecap="round"
      />
    </svg>
  );
};
