import { ArrowRight, Download, Headphones, LogIn, Monitor } from 'lucide-react';
import { Fragment } from 'react';
import { INSTALL_STEPS, type InstallStep } from '../data/downloadData';
import { JinSonicLogo } from './JinSonicLogo';

interface InstallStepsSectionProps {
  onSelectStep: (stepIndex: number) => void;
}

function StepIcon({ name }: { name: InstallStep['iconName'] }) {
  const iconClass =
    'h-5 w-5 text-zinc-200 transition-transform duration-350 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-110 group-hover:-translate-y-0.5 group-hover:text-white';
  switch (name) {
    case 'download':
      return <Download className={iconClass} strokeWidth={1.8} />;
    case 'install':
      return <Monitor className={iconClass} strokeWidth={1.8} />;
    case 'login':
      return <LogIn className={iconClass} strokeWidth={1.8} />;
    case 'listen':
      return <Headphones className={iconClass} strokeWidth={1.8} />;
  }
}

export function InstallStepsSection({ onSelectStep }: InstallStepsSectionProps) {
  return (
    <section
      id="install-steps"
      aria-labelledby="install-steps-heading"
      className="perf-section w-full border-y border-white/[0.08] bg-[#0b0b0e]/75"
    >
      <div className="mx-auto max-w-[1440px] px-6 py-5 sm:px-10 lg:px-12">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-center lg:gap-7">
          {/* Left Section Title */}
          <div className="lg:w-[205px] shrink-0">
            <h2
              id="install-steps-heading"
              aria-label="How to install Jin Sonic on PC"
              className="font-display flex flex-wrap items-baseline gap-x-1.5 text-[18px] font-bold leading-[1.3] text-white"
            >
              <span>How to install</span>
              <JinSonicLogo className="h-[21px] w-auto relative top-[0.06em]" halo={false} />
              <span>on PC</span>
            </h2>
            <p className="mt-1 text-[12.5px] text-zinc-400">Easy 4-step installation</p>
          </div>

          {/* Right 4-Step Flow */}
          <div className="flex-1 flex flex-col gap-4 md:flex-row md:items-center md:gap-2">
            {INSTALL_STEPS.map((step, index) => (
              <Fragment key={step.number}>
                <button
                  type="button"
                  onClick={() => onSelectStep(index + 1)}
                  className="butter-box group flex-1 text-left rounded-[10px] border border-white/10 bg-white/[0.04] px-3.5 py-3.5 shadow-[0_8px_20px_rgba(0,0,0,0.3)] cursor-pointer"
                >
                  {/* Step Number Pill Badge */}
                  <span className="absolute -top-2.5 right-3 rounded-full bg-zinc-700/95 border border-white/15 px-2.5 py-0.5 text-[11px] font-bold tabular-nums text-white shadow-sm transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-105 group-hover:bg-white group-hover:text-zinc-950">
                    {step.number}
                  </span>

                  <div className="flex items-start gap-3">
                    <div className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-white/10 bg-white/[0.05] transition-all duration-350 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-105 group-hover:border-white/25 group-hover:bg-white/[0.12]">
                      <StepIcon name={step.iconName} />
                    </div>
                    <div className="min-w-0">
                      <h3 className="text-[13.5px] font-semibold text-white transition-transform duration-350 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:translate-x-0.5">
                        {step.title}
                      </h3>
                      <p className="mt-0.5 text-[11.5px] leading-[1.42] text-zinc-400 group-hover:text-zinc-200 transition-colors duration-300">
                        {step.description}
                      </p>
                    </div>
                  </div>
                </button>

                {index < INSTALL_STEPS.length - 1 && (
                  <ArrowRight
                    aria-hidden="true"
                    className="hidden md:block h-4 w-4 shrink-0 text-zinc-500"
                    strokeWidth={1.8}
                  />
                )}
              </Fragment>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
