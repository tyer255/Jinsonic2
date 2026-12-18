import { useEffect, useId, useState } from 'react';
import { JINSONIC_LETTER_PATHS } from './JinSonicLogo';

interface LogoCutoutIntroProps {
  onComplete: () => void;
}

/**
 * Full-screen logo cutout reveal intro:
 * 1. Emerges the JinSonic letterform cutout window against deep obsidian (#050507),
 *    letting the live hero video & showcase shine cleanly through the letters.
 * 2. Smoothly scales the cutout portal open into the page with GPU transforms/opacity.
 * Supports `?autostart=1`, `prefers-reduced-motion`, and click/button skip.
 */
export function LogoCutoutIntro({ onComplete }: LogoCutoutIntroProps) {
  const uid = useId().replace(/:/g, '');
  const maskId = `${uid}-cutout-mask`;
  const sweepId = `${uid}-intro-sweep`;

  const [phase, setPhase] = useState<'cutout' | 'expand' | 'done'>(() => {
    if (typeof window === 'undefined') return 'done';
    const params = new URLSearchParams(window.location.search);
    if (params.get('autostart') === '1') return 'done';
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return 'done';
    return 'cutout';
  });

  useEffect(() => {
    if (phase === 'done') {
      onComplete();
      return;
    }

    let tExpand: number | undefined;
    let tDone: number | undefined;
    let started = false;

    const startSequence = () => {
      if (started) return;
      started = true;
      tExpand = window.setTimeout(() => setPhase('expand'), 900);
      tDone = window.setTimeout(() => {
        setPhase('done');
        onComplete();
      }, 1820);
    };

    if (document.readyState === 'complete') {
      startSequence();
    } else {
      window.addEventListener('load', startSequence, { once: true });
    }
    const tFallback = window.setTimeout(startSequence, 900);

    return () => {
      window.removeEventListener('load', startSequence);
      window.clearTimeout(tFallback);
      if (tExpand !== undefined) window.clearTimeout(tExpand);
      if (tDone !== undefined) window.clearTimeout(tDone);
    };
  }, [phase, onComplete]);

  if (phase === 'done') return null;

  const isExpanding = phase === 'expand';

  return (
    <div
      data-testid="logo-cutout-intro"
      data-phase={phase}
      role="presentation"
      onClick={() => {
        setPhase('done');
        onComplete();
      }}
      className={`fixed inset-0 z-[100] flex items-center justify-center overflow-hidden select-none transition-opacity duration-500 ease-out ${
        isExpanding ? 'pointer-events-none opacity-0' : 'pointer-events-auto opacity-100'
      }`}
      style={{
        transitionDelay: isExpanding ? '380ms' : '0ms',
      }}
    >
      {/* Cutout Veil: dark backdrop with transparent Jin Sonic letterforms punched through */}
      <svg
        viewBox="0 0 1440 900"
        preserveAspectRatio="xMidYMid slice"
        className="gpu-layer h-full w-full"
        aria-hidden="true"
      >
        <defs>
          <mask id={maskId}>
            {/* White keeps dark veil opaque; Black punches transparent cutout window */}
            <rect width="1440" height="900" fill="white" />
            <g
              className="intro-cutout-group"
              style={{
                transform: isExpanding
                  ? 'translate(720px, 450px) scale(26)'
                  : 'translate(720px, 450px) scale(1.08)',
              }}
            >
              <g transform="translate(-326 58)" fill="black" fillRule="nonzero">
                {JINSONIC_LETTER_PATHS.map((d, i) => (
                  <path key={i} d={d} />
                ))}
              </g>
            </g>
          </mask>

          <linearGradient id={sweepId} gradientUnits="userSpaceOnUse" x1="0" y1="-110" x2="150" y2="0">
            <stop offset="0" stopColor="#ffffff" stopOpacity="0" />
            <stop offset="0.5" stopColor="#ffffff" stopOpacity="0.95" />
            <stop offset="1" stopColor="#ffffff" stopOpacity="0" />
            <animateTransform
              attributeName="gradientTransform"
              type="translate"
              from="-260 0"
              to="772 0"
              dur="1.15s"
              repeatCount="indefinite"
            />
          </linearGradient>
        </defs>

        {/* Masked dark obsidian stage */}
        <rect width="1440" height="900" fill="#050507" mask={`url(#${maskId})`} />

        {/* Crisp luminous outline & sweep around the cutout letters before portal expansion */}
        <g
          className="intro-outline-group"
          style={{
            transform: isExpanding
              ? 'translate(720px, 450px) scale(26)'
              : 'translate(720px, 450px) scale(1.08)',
            opacity: isExpanding ? 0 : 1,
          }}
        >
          <g transform="translate(-326 58)" fillRule="nonzero">
            <g fill="none" stroke="rgba(255,255,255,0.42)" strokeWidth="1.6">
              {JINSONIC_LETTER_PATHS.map((d, i) => (
                <path key={i} d={d} />
              ))}
            </g>
            <g fill={`url(#${sweepId})`} opacity="0.55">
              {JINSONIC_LETTER_PATHS.map((d, i) => (
                <path key={i} d={d} />
              ))}
            </g>
          </g>
        </g>
      </svg>

      {/* Subtle corner skip hint */}
      <button
        type="button"
        onClick={(e) => {
          e.stopPropagation();
          setPhase('done');
          onComplete();
        }}
        className={`absolute bottom-6 right-6 rounded-full border border-white/15 bg-white/[0.06] px-3.5 py-1.5 text-[11px] font-medium tracking-wide text-zinc-300 transition-all duration-300 hover:border-white/35 hover:bg-white/15 hover:text-white cursor-pointer ${
          isExpanding ? 'opacity-0' : 'opacity-100'
        }`}
      >
        Skip intro
      </button>
    </div>
  );
}
