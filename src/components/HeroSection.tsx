import { Download } from 'lucide-react';
import type { PlatformId } from '../data/downloadData';
import { DeviceMockup } from './DeviceMockup';
import { JinSonicLogo } from './JinSonicLogo';

interface HeroSectionProps {
  selectedPlatform: PlatformId;
  onStartDownload: (platform: PlatformId) => void;
}

function WindowsIcon() {
  return (
    <svg className="h-[16px] w-[16px] shrink-0" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M3 4.6L10.8 3.5V11.3H3V4.6ZM11.7 3.4L21 2V11.3H11.7V3.4ZM3 12.2H10.8V20L3 18.9V12.2ZM11.7 12.2H21V21.5L11.7 20.2V12.2Z" />
    </svg>
  );
}

function AndroidIcon() {
  return (
    <svg className="h-[17px] w-[17px] shrink-0" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M17.6 9.48L19.44 6.3a.38.38 0 0 0-.14-.52.38.38 0 0 0-.52.14l-1.88 3.25a11.4 11.4 0 0 0-9.8 0L5.22 5.92a.38.38 0 0 0-.52-.14.38.38 0 0 0-.14.52l1.84 3.18A10.22 10.22 0 0 0 2 17.5h20a10.22 10.22 0 0 0-4.4-8.02ZM8.5 14.5a1 1 0 1 1 0-2 1 1 0 0 1 0 2Zm7 0a1 1 0 1 1 0-2 1 1 0 0 1 0 2Z" />
    </svg>
  );
}

export function HeroSection({
  selectedPlatform,
  onStartDownload,
}: HeroSectionProps) {
  const platformSuffixMap: Record<PlatformId, string> = {
    windows: 'FOR WINDOWS PC',
    android: 'FOR ANDROID',
  };

  return (
    <section className="relative mx-auto max-w-[1440px] px-6 pt-5 pb-9 sm:px-10 lg:px-10 lg:pt-8 lg:pb-11">
      <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-[448px_minmax(0,1fr)] xl:grid-cols-[472px_minmax(0,1fr)] lg:gap-4">
        {/* Left Copy & Download CTAs */}
        <div className="space-y-4">
          <div>
            <span className="butter-box inline-flex items-center gap-1.5 rounded-[5px] bg-white/[0.08] border border-white/15 px-3 py-1 text-[10.5px] font-semibold tracking-[0.06em] uppercase text-zinc-200">
              <JinSonicLogo className="h-[13px] w-auto" halo={false} sweep={false} />
              <span>{platformSuffixMap[selectedPlatform]}</span>
            </span>
          </div>

          <h1
            aria-label="Download Jin Sonic"
            className="font-display flex flex-wrap items-baseline gap-x-3 text-[38px] sm:text-[44px] lg:text-[46px] xl:text-[50px] font-bold tracking-[-0.025em] leading-[1.06] text-white lg:flex-nowrap lg:whitespace-nowrap"
          >
            <span>Download</span>
            <JinSonicLogo className="h-[44px] sm:h-[52px] lg:h-[56px] xl:h-[60px] w-auto relative top-[0.04em]" />
          </h1>

          <p className="max-w-[475px] text-[15px] lg:text-[15.5px] leading-[1.58] text-zinc-300">
            Play millions of songs, albums, and podcasts on your computer. Download your
            music and listen completely offline without <span className="whitespace-nowrap">Wi-Fi.</span>
          </p>

          {/* Primary & Secondary Download Buttons */}
          <div className="flex flex-wrap sm:flex-nowrap items-center gap-3 pt-1">
            <button
              type="button"
              onClick={() => onStartDownload('windows')}
              className="gpu-layer inline-flex items-center gap-2 rounded-[8px] bg-white px-4.5 py-2.5 lg:py-3 text-[13px] lg:text-[13.5px] font-semibold text-zinc-950 shadow-[0_8px_20px_rgba(0,0,0,0.4)] hover:bg-zinc-100 hover:-translate-y-1 hover:scale-[1.02] active:translate-y-0 active:scale-[0.99] transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] will-change-transform whitespace-nowrap shrink-0 cursor-pointer"
            >
              <WindowsIcon />
              <span>Download for Windows (64-bit)</span>
              <Download className="h-4 w-4 text-zinc-900" strokeWidth={2} />
            </button>

            <button
              type="button"
              onClick={() => onStartDownload('android')}
              className="butter-box inline-flex items-center gap-2 rounded-[8px] border border-white/25 bg-black/65 px-4.5 py-2.5 lg:py-3 text-[13px] lg:text-[13.5px] font-semibold text-white whitespace-nowrap shrink-0 cursor-pointer"
            >
              <AndroidIcon />
              <span>Download for Android</span>
              <Download className="h-4 w-4 text-white/90" strokeWidth={2} />
            </button>
          </div>

          {/* Compatibility Line — Windows & Android only */}
          <p className="text-[11.5px] leading-relaxed text-zinc-400 pt-0.5 xl:whitespace-nowrap">
            Compatible with Windows 11 &amp; Windows 10{' '}
            <span className="mx-1 text-zinc-600">•</span> Also available for{' '}
            <button
              type="button"
              onClick={() => onStartDownload('android')}
              className="underline decoration-zinc-500 underline-offset-2 hover:text-white transition-colors cursor-pointer"
            >
              Android
            </button>
          </p>
        </div>

        {/* Right Desktop Monitor + Laptop Hardware */}
        <div className="w-full">
          <DeviceMockup />
        </div>
      </div>
    </section>
  );
}
