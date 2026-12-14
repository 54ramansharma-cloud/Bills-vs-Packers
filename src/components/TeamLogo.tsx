import React from 'react';

interface TeamLogoProps {
  team: 'BUF' | 'GB';
  size?: 'sm' | 'md' | 'lg';
}

const SIZES = {
  sm: 'w-9 h-9',
  md: 'w-12 h-12 sm:w-14 sm:h-14',
  lg: 'w-16 h-16 sm:w-20 sm:h-20',
};

export function TeamLogo({ team, size = 'md' }: TeamLogoProps) {
  const cls = `${SIZES[size]} shrink-0`;

  if (team === 'BUF') {
    return (
      <svg
        viewBox="0 0 80 80"
        className={cls}
        role="img"
        aria-label="Original Buffalo editorial team monogram"
      >
        <rect x="4" y="4" width="72" height="72" rx="16" fill="#0F1F44" stroke="#3B82F6" strokeWidth="2.5" />
        <rect x="4" y="54" width="72" height="10" fill="#B91C1C" opacity="0.88" />
        <text
          x="40"
          y="39"
          textAnchor="middle"
          fill="#FFFFFF"
          fontFamily="Arial, sans-serif"
          fontWeight="800"
          fontSize="22"
          letterSpacing="1.5"
        >
          BUF
        </text>
        <text
          x="40"
          y="62"
          textAnchor="middle"
          fill="#F8FAFC"
          fontFamily="Arial, sans-serif"
          fontWeight="700"
          fontSize="8.5"
          letterSpacing="1.4"
        >
          BUFFALO
        </text>
      </svg>
    );
  }

  return (
    <svg
      viewBox="0 0 80 80"
      className={cls}
      role="img"
      aria-label="Original Green Bay editorial team monogram"
    >
      <rect x="4" y="4" width="72" height="72" rx="16" fill="#123026" stroke="#34D399" strokeWidth="2.5" />
      <rect x="4" y="54" width="72" height="10" fill="#1D5C46" />
      <text
        x="40"
        y="39"
        textAnchor="middle"
        fill="#FFFFFF"
        fontFamily="Arial, sans-serif"
        fontWeight="800"
        fontSize="24"
        letterSpacing="1.5"
      >
        GB
      </text>
      <text
        x="40"
        y="62"
        textAnchor="middle"
        fill="#D1FAE5"
        fontFamily="Arial, sans-serif"
        fontWeight="700"
        fontSize="8"
        letterSpacing="1.2"
      >
        GREEN BAY
      </text>
    </svg>
  );
}
