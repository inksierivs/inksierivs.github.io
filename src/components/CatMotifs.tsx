import React from 'react';

export const CatLogoMark: React.FC = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden="true">
    <path
      d="M5 17V10.5L3.5 4.5L9 7.8C10.9 7.2 13.1 7.2 15 7.8L20.5 4.5L19 10.5V17C19 19.5 16 21 12 21C8 21 5 19.5 5 17Z"
      fill="#0A0A0C"
    />
    <circle cx="9.4" cy="13.2" r="1.5" fill="var(--cat-eye)" />
    <circle cx="14.6" cy="13.2" r="1.5" fill="var(--cat-eye)" />
  </svg>
);

export const PawPrintIcon: React.FC<{ size?: number; color?: string }> = ({
  size = 16,
  color = 'currentColor',
}) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill={color} aria-hidden="true">
    <ellipse cx="12" cy="15.8" rx="4.6" ry="3.8" />
    <circle cx="6.2" cy="11.2" r="2" />
    <circle cx="9.8" cy="8.2" r="2.1" />
    <circle cx="14.2" cy="8.2" r="2.1" />
    <circle cx="17.8" cy="11.2" r="2" />
  </svg>
);

export const SleepingCatDivider: React.FC = () => (
  <div className="sleeping-divider" aria-hidden="true">
    <div className="sleeping-divider-line" />
    <div className="sleeping-cat-wrap">
      <svg width="86" height="44" viewBox="0 0 86 44" fill="none">
        {/* Floating Zs */}
        <text
          x="64"
          y="16"
          fill="var(--cat-eye)"
          fontFamily="var(--font-mono)"
          fontSize="10"
          fontWeight="600"
          className="zzz-1"
        >
          z
        </text>
        <text
          x="73"
          y="10"
          fill="var(--cat-eye)"
          fontFamily="var(--font-mono)"
          fontSize="8.5"
          fontWeight="600"
          className="zzz-2"
        >
          z
        </text>
        {/* Curled black cat body */}
        <g className="sleeping-cat-body">
          {/* Tail curled neatly in front */}
          <path
            d="M16 39C10 39 8 34 12 31C16 28 24 31 28 36"
            stroke="var(--cat-body)"
            strokeWidth="4.2"
            strokeLinecap="round"
          />
          {/* Rounded sleeping back */}
          <path
            d="M18 41C18 27 29 20 42 20C54 20 62 27 63 41H18Z"
            fill="var(--cat-body)"
            stroke="var(--cat-body-rim)"
            strokeWidth="1.2"
          />
          {/* Head resting on paws */}
          <circle
            cx="54"
            cy="33"
            r="9"
            fill="var(--cat-body)"
            stroke="var(--cat-body-rim)"
            strokeWidth="1.2"
          />
          {/* Tiny ears */}
          <path d="M47 26L46 18L53 23Z" fill="var(--cat-body)" />
          <path d="M56 24L61 18L62 26Z" fill="var(--cat-body)" />
          {/* Closed peaceful eye */}
          <path
            d="M52 33.5C53.5 35 55.5 35 57 33.5"
            stroke="var(--cat-eye)"
            strokeWidth="1.4"
            strokeLinecap="round"
          />
        </g>
      </svg>
    </div>
  </div>
);

export const PeekingCat: React.FC = () => (
  <svg
    width="124"
    height="58"
    viewBox="0 0 124 58"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    aria-hidden="true"
  >
    {/* Ears */}
    <path
      d="M36 28L32 6L52 19Z"
      fill="var(--cat-body)"
      stroke="var(--cat-body-rim)"
      strokeWidth="1.4"
      strokeLinejoin="round"
    />
    <path
      d="M88 28L92 6L72 19Z"
      fill="var(--cat-body)"
      stroke="var(--cat-body-rim)"
      strokeWidth="1.4"
      strokeLinejoin="round"
    />
    <path d="M38 23L36 12L47 19Z" fill="var(--cat-blush)" opacity="0.4" />
    <path d="M86 23L88 12L77 19Z" fill="var(--cat-blush)" opacity="0.4" />

    {/* Peeking head dome */}
    <path
      d="M30 48C30 28 44 16 62 16C80 16 94 28 94 48H30Z"
      fill="var(--cat-body)"
      stroke="var(--cat-body-rim)"
      strokeWidth="1.4"
    />

    {/* Golden peering eyes */}
    <g className="cat-eye-glow">
      <ellipse cx="49" cy="34" rx="5.2" ry="5.6" fill="var(--cat-eye)" />
      <ellipse cx="49.5" cy="35" rx="2.3" ry="3.5" fill="#121212" />
      <circle cx="48" cy="32.4" r="1.2" fill="#FFFFFF" />

      <ellipse cx="75" cy="34" rx="5.2" ry="5.6" fill="var(--cat-eye)" />
      <ellipse cx="75.5" cy="35" rx="2.3" ry="3.5" fill="#121212" />
      <circle cx="74" cy="32.4" r="1.2" fill="#FFFFFF" />
    </g>

    {/* Tiny nose */}
    <path d="M60.2 41L62 43L63.8 41Z" fill="var(--cat-nose)" />

    {/* Two cute black paws resting on top of the contact card */}
    <rect
      x="18"
      y="43"
      width="17"
      height="11"
      rx="5.5"
      fill="var(--cat-body)"
      stroke="var(--cat-body-rim)"
      strokeWidth="1.4"
    />
    <rect
      x="89"
      y="43"
      width="17"
      height="11"
      rx="5.5"
      fill="var(--cat-body)"
      stroke="var(--cat-body-rim)"
      strokeWidth="1.4"
    />
  </svg>
);
