import { ArrowDownCircle, Cast, Keyboard, Volume2 } from 'lucide-react';
import { DESKTOP_BENEFITS, type DesktopBenefit } from '../data/downloadData';
import { JinSonicLogo } from './JinSonicLogo';

function BenefitIcon({ name }: { name: DesktopBenefit['iconName'] }) {
  const iconClass =
    'h-4 w-4 text-zinc-300 transition-transform duration-350 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-115 group-hover:-translate-y-0.5 group-hover:text-white';
  switch (name) {
    case 'offline':
      return <ArrowDownCircle className={iconClass} strokeWidth={1.8} />;
    case 'audio':
      return <Volume2 className={iconClass} strokeWidth={1.8} />;
    case 'desktop':
      return <Keyboard className={iconClass} strokeWidth={1.8} />;
    case 'connect':
      return <Cast className={iconClass} strokeWidth={1.8} />;
  }
}

export function BenefitsSection() {
  return (
    <section
      id="benefits"
      aria-labelledby="benefits-heading"
      className="perf-section w-full border-b border-white/[0.08] bg-[#0a0a0d]/70"
    >
      <div className="mx-auto max-w-[1440px] px-6 py-5 sm:px-10 lg:px-12">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-center lg:gap-7">
          {/* Left Heading */}
          <div className="lg:w-[205px] shrink-0">
            <h2
              id="benefits-heading"
              aria-label="Why listen on the Jin Sonic Desktop App?"
              className="font-display flex flex-wrap items-baseline gap-x-1.5 text-[17.5px] font-bold leading-[1.32] text-white"
            >
              <span>Why listen on the</span>
              <JinSonicLogo className="h-[20px] w-auto relative top-[0.06em]" halo={false} />
              <span>Desktop App?</span>
            </h2>
          </div>

          {/* Right 4-Column Feature Cards */}
          <div className="flex-1 grid grid-cols-1 gap-3.5 sm:grid-cols-2 lg:grid-cols-4">
            {DESKTOP_BENEFITS.map((benefit) => (
              <div
                key={benefit.id}
                className="butter-box group rounded-[10px] border border-white/10 bg-white/[0.04] px-4 py-4 shadow-[0_8px_20px_rgba(0,0,0,0.3)]"
              >
                <div className="flex items-center gap-2">
                  <BenefitIcon name={benefit.iconName} />
                  <h3 className="text-[13.5px] font-semibold text-white leading-snug transition-transform duration-350 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:translate-x-0.5">
                    {benefit.id === 'connect' ? (
                      <span className="inline-flex items-baseline gap-1.5">
                        <JinSonicLogo className="h-[15px] w-auto relative top-[0.05em]" halo={false} sweep={false} />
                        <span>Connect</span>
                      </span>
                    ) : (
                      benefit.title
                    )}
                  </h3>
                </div>
                <p className="mt-2 text-[11.5px] leading-[1.48] text-zinc-400 group-hover:text-zinc-200 transition-colors duration-300">
                  {benefit.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
