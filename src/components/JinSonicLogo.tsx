import { useId } from 'react';

interface JinSonicLogoProps {
  className?: string;
  /** Tight viewBox crops excess padding around letters for inline/navbar use; full keeps original 792x250 canvas */
  variant?: 'tight' | 'full';
  /** Enable halo blur filter (disable on tiny sizes if needed for extra crispness) */
  halo?: boolean;
  /** Enable animated white sheen sweep */
  sweep?: boolean;
  /** Boost metallic base fill for small inline headings */
  brightBase?: boolean;
  label?: string;
}

const LETTER_PATHS = [
  'M47.74 -41.75H47.75V-104.25H14.41L5.00 -88.86H30.65V-42.75C30.65 -28.58 19.17 -17.10 5.00 -17.10V0.00C28.28 0.00 47.21 -18.60 47.74 -41.75Z',
  'M67.75 -104.55Q67.75 -109.20 70.90 -112.35Q74.05 -115.50 78.70 -115.50Q83.20 -115.50 86.35 -112.35Q89.50 -109.20 89.50 -104.55Q89.50 -99.90 86.35 -96.75Q83.20 -93.60 78.70 -93.60Q74.05 -93.60 70.90 -96.75Q67.75 -99.90 67.75 -104.55ZM87.10 -82.65V0.00H70.00V-82.65Z',
  'M188.20 -48.75Q188.20 -60.00 183.85 -67.95Q179.50 -75.90 171.78 -79.95Q164.05 -84.00 154.30 -84.00Q146.95 -84.00 140.42 -81.15Q133.90 -78.30 129.70 -73.20V-82.65H112.60V0.00H129.70V-46.20Q129.70 -57.30 135.32 -63.23Q140.95 -69.15 150.55 -69.15Q160.15 -69.15 165.70 -63.23Q171.25 -57.30 171.25 -46.20V-32.78H171.10V-30.78C171.10 -23.22 164.98 -17.10 157.42 -17.10V0.00C174.09 0.00 187.66 -13.24 188.18 -29.78H188.20Z',
  'M243.88 -57.26H285.38Q281.46 -58.55 276.75 -59.85Q268.95 -61.95 264.45 -63.75Q259.95 -65.55 257.03 -68.62Q254.10 -71.70 254.10 -76.50Q254.10 -83.55 258.75 -87.30Q263.40 -91.05 270.75 -91.05Q278.85 -91.05 283.80 -87.00Q288.75 -82.95 289.20 -77.25H308.10Q307.05 -90.45 297.38 -98.02Q287.70 -105.60 272.55 -105.60Q261.90 -105.60 253.80 -102.00Q245.70 -98.40 241.20 -91.65Q236.70 -84.90 236.70 -75.90Q236.70 -66.15 241.20 -60.30Q242.46 -58.66 243.88 -57.26ZM236.40 -28.80Q236.40 -19.80 241.20 -13.05Q246.00 -6.30 254.40 -2.63Q262.80 1.05 273.30 1.05Q284.40 1.05 292.57 -3.23Q300.75 -7.50 305.02 -14.55Q309.30 -21.60 309.30 -29.55Q309.30 -39.45 304.72 -45.38Q304.08 -46.22 303.39 -46.99H265.74Q267.15 -46.60 268.65 -46.20Q276.75 -44.10 281.32 -42.30Q285.90 -40.50 288.97 -37.20Q292.05 -33.90 292.05 -28.65Q292.05 -21.90 287.10 -17.62Q282.15 -13.35 273.30 -13.35Q264.75 -13.35 260.03 -17.70Q255.30 -22.05 254.70 -28.80Z',
  'M327.00 -41.40Q327.00 -28.65 332.40 -18.98Q333.38 -17.21 334.50 -15.60L347.38 -26.41Q344.40 -32.58 344.40 -41.40Q344.40 -50.40 347.70 -56.62Q351.00 -62.85 356.62 -66.00Q362.25 -69.15 368.85 -69.15Q375.45 -69.15 381.15 -66.00Q386.85 -62.85 390.30 -56.62Q393.75 -50.40 393.75 -41.40Q393.75 -32.40 390.15 -26.10Q386.55 -19.80 380.77 -16.65Q375.00 -13.50 368.40 -13.50Q358.05 -13.50 351.22 -20.77Q350.66 -21.38 350.14 -22.02L337.69 -11.58Q341.79 -7.05 347.25 -3.98Q356.70 1.35 368.40 1.35Q380.25 1.35 390.07 -3.98Q399.90 -9.30 405.60 -19.05Q411.30 -28.80 411.30 -41.40Q411.30 -54.00 405.75 -63.75Q400.20 -73.50 390.60 -78.75Q381.00 -84.00 369.15 -84.00Q357.30 -84.00 347.70 -78.75Q338.10 -73.50 332.55 -63.75Q327.00 -54.00 327.00 -41.40Z',
  'M506.85 -48.75V0.00H489.90V-46.20Q489.90 -57.30 484.35 -63.23Q478.80 -69.15 469.20 -69.15Q459.60 -69.15 453.98 -63.23Q448.35 -57.30 448.35 -46.20V0.00H431.25V-82.65H448.35V-73.20Q452.55 -78.30 459.07 -81.15Q465.60 -84.00 472.95 -84.00Q482.70 -84.00 490.43 -79.95Q498.15 -75.90 502.50 -67.95Q506.85 -60.00 506.85 -48.75Z',
  'M548.70 -82.65H531.60V0.00H548.70ZM550.94 -104.62 532.67 -115.17V-94.08Z',
  'M609.00 -84.00Q597.15 -84.00 588.00 -78.75Q578.85 -73.50 573.67 -63.83Q568.50 -54.15 568.50 -41.40Q568.50 -28.65 573.67 -18.97Q578.85 -9.30 588.00 -3.98Q597.15 1.35 609.00 1.35Q623.70 1.35 633.60 -6.07Q642.98 -13.11 646.71 -24.80H628.13Q623.09 -13.05 609.00 -13.05Q598.50 -13.05 592.27 -20.55Q586.05 -28.05 586.05 -41.40Q586.05 -54.75 592.27 -62.17Q598.50 -69.60 609.00 -69.60Q616.50 -69.60 621.45 -66.15Q625.86 -63.07 628.13 -57.85H646.74Q643.16 -70.11 633.83 -76.88Q624.00 -84.00 609.00 -84.00Z',
];

export { LETTER_PATHS as JINSONIC_LETTER_PATHS };

export function JinSonicLogo({
  className = 'h-8 w-auto',
  variant = 'tight',
  halo = true,
  sweep = true,
  brightBase,
  label = 'Jin Sonic',
}: JinSonicLogoProps) {
  const uid = useId().replace(/:/g, '');
  const shineId = `${uid}-shine`;
  const haloId = `${uid}-halo`;
  const sweepId = `${uid}-sweep`;

  const viewBox = variant === 'full' ? '0 0 792 250' : '54 52 684 156';
  const baseFill = (brightBase ?? !halo) ? '#b8bdc6' : '#7a7e86';

  return (
    <span className="inline-flex items-center shrink-0 align-middle">
      <svg
        xmlns="http://www.w3.org/2000/svg"
        viewBox={viewBox}
        role="img"
        aria-label={label}
        className={`block select-none ${className}`}
      >
        <defs>
          <radialGradient id={shineId} cx="0.5" cy="0.1" r="0.85">
            <stop offset="0" stopColor="#ffffff" stopOpacity="1" />
            <stop offset="0.5" stopColor="#ffffff" stopOpacity="0.6" />
            <stop offset="1" stopColor="#ffffff" stopOpacity="0" />
          </radialGradient>

          {halo && (
            <filter id={haloId} filterUnits="userSpaceOnUse" x="-60" y="-200" width="773" height="320">
              <feGaussianBlur in="SourceGraphic" stdDeviation="3" result="near" />
              <feGaussianBlur in="SourceGraphic" stdDeviation="8" result="far" />
              <feComponentTransfer in="near" result="nearA">
                <feFuncA type="linear" slope="0.55" />
              </feComponentTransfer>
              <feComponentTransfer in="far" result="farA">
                <feFuncA type="linear" slope="0.25" />
              </feComponentTransfer>
              <feMerge>
                <feMergeNode in="farA" />
                <feMergeNode in="nearA" />
                <feMergeNode in="SourceGraphic" />
              </feMerge>
            </filter>
          )}

          {sweep && (
            <linearGradient id={sweepId} gradientUnits="userSpaceOnUse" x1="0" y1="-110" x2="150" y2="0">
              <stop offset="0" stopColor="#ffffff" stopOpacity="0" />
              <stop offset="0.5" stopColor="#ffffff" stopOpacity="0.95" />
              <stop offset="1" stopColor="#ffffff" stopOpacity="0" />
              <animateTransform
                attributeName="gradientTransform"
                type="translate"
                from="-260 0"
                to="772 0"
                dur="3.2s"
                repeatCount="indefinite"
              />
            </linearGradient>
          )}
        </defs>

        <g transform="translate(70 187)" fillRule="nonzero">
          <g fill={baseFill} filter={halo ? `url(#${haloId})` : undefined}>
            {LETTER_PATHS.map((d, i) => (
              <path key={i} d={d} />
            ))}
          </g>
          <g fill={`url(#${shineId})`}>
            {LETTER_PATHS.map((d, i) => (
              <path key={i} d={d} />
            ))}
          </g>
          {sweep && (
            <g fill={`url(#${sweepId})`}>
              {LETTER_PATHS.map((d, i) => (
                <path key={i} d={d} />
              ))}
            </g>
          )}
        </g>
      </svg>
    </span>
  );
}
