import { Check, Info, ShieldCheck, X } from 'lucide-react';
import { useEffect } from 'react';
import { INSTALL_STEPS, type PlatformDownloadSpec, type PlatformId } from '../data/downloadData';
import { calculateInstallProgressPercent } from '../utils/platformLogic';
import { JinSonicLogo } from './JinSonicLogo';

interface ActionModalsProps {
  open: boolean;
  onClose: () => void;
  downloadSpec: PlatformDownloadSpec;
  onSelectPlatform: (platform: PlatformId) => void;
  wizardStep: number;
  onChangeWizardStep: (step: number) => void;
}

export function ActionModals({
  open,
  onClose,
  downloadSpec,
  onSelectPlatform,
  wizardStep,
  onChangeWizardStep,
}: ActionModalsProps) {
  useEffect(() => {
    if (!open) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [open, onClose]);

  if (!open) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="setup-modal-title"
      onClick={onClose}
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="relative w-full max-w-[490px] rounded-2xl border border-white/15 bg-[#121215] p-6 text-white shadow-2xl"
      >
        <button
          type="button"
          aria-label="Close setup guide"
          onClick={onClose}
          className="butter-box absolute top-4 right-4 rounded-lg border border-white/10 bg-white/[0.04] p-1.5 text-zinc-400 hover:text-white cursor-pointer"
        >
          <X className="h-4 w-4" />
        </button>

        <div className="space-y-4">
          <div className="flex items-center gap-2.5">
            <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-white/10 bg-white/[0.07] text-white">
              <ShieldCheck className="h-5 w-5" />
            </div>
            <div>
              <h3
                id="setup-modal-title"
                aria-label="Jin Sonic Setup Guide"
                className="font-display flex items-baseline gap-1.5 text-lg font-bold text-white"
              >
                <JinSonicLogo className="h-[22px] w-auto relative top-[0.05em]" halo={false} />
                <span>Setup Guide</span>
              </h3>
              <p className="text-xs text-zinc-400">
                {downloadSpec.packageType} • {downloadSpec.osRequirement}
              </p>
            </div>
          </div>

          {/* Platform Switcher: Windows & Android Only */}
          <div className="grid grid-cols-2 gap-2">
            {(['windows', 'android'] as PlatformId[]).map((pid) => {
              const active = downloadSpec.id === pid;
              return (
                <button
                  key={pid}
                  type="button"
                  onClick={() => onSelectPlatform(pid)}
                  className={`butter-box rounded-lg border px-3 py-2 text-xs font-semibold cursor-pointer ${
                    active
                      ? 'border-white/45 bg-white/[0.12] text-white'
                      : 'border-white/10 bg-white/[0.03] text-zinc-400 hover:text-white'
                  }`}
                >
                  {pid === 'windows' ? 'Windows (64-bit)' : 'Android'}
                </button>
              );
            })}
          </div>

          {/* Honest Installer Availability Notice (Zero Fake Download Simulation) */}
          <div className="flex items-start gap-2.5 rounded-xl border border-white/10 bg-white/[0.04] p-3 text-xs leading-relaxed text-zinc-300">
            <Info className="mt-0.5 h-4 w-4 shrink-0 text-zinc-200" />
            <div>
              <p className="font-semibold text-white">
                Ready for {downloadSpec.label} ({downloadSpec.architecture})
              </p>
              <p className="mt-0.5 text-zinc-400">
                No direct installer file is hosted on this preview URL yet. Follow the setup steps below once your official {downloadSpec.label} package is attached.
              </p>
            </div>
          </div>

          {/* Step Checklist */}
          <div className="space-y-1.5">
            <div className="flex justify-between text-xs text-zinc-300 tabular-nums">
              <span>Step {wizardStep} of 4</span>
              <span>{calculateInstallProgressPercent(wizardStep, 4)}%</span>
            </div>
            <div className="h-1.5 w-full rounded-full bg-white/10 overflow-hidden">
              <div
                className="h-full rounded-full bg-white transition-all duration-300"
                style={{ width: `${calculateInstallProgressPercent(wizardStep, 4)}%` }}
              />
            </div>
          </div>

          <div className="space-y-2">
            {INSTALL_STEPS.map((s, idx) => {
              const stepNum = idx + 1;
              const active = stepNum === wizardStep;
              const done = stepNum < wizardStep;
              return (
                <button
                  key={s.number}
                  type="button"
                  onClick={() => onChangeWizardStep(stepNum)}
                  className={`butter-box w-full flex items-center gap-3 rounded-lg border px-3.5 py-2.5 text-left cursor-pointer ${
                    active
                      ? 'border-white/45 bg-white/[0.1]'
                      : 'border-white/10 bg-white/[0.03]'
                  }`}
                >
                  <span
                    className={`flex h-6 w-6 shrink-0 items-center justify-center rounded-full text-[11px] font-bold tabular-nums ${
                      done
                        ? 'bg-emerald-500/20 text-emerald-300'
                        : active
                          ? 'bg-white text-zinc-950'
                          : 'bg-white/10 text-zinc-300'
                    }`}
                  >
                    {done ? <Check className="h-3.5 w-3.5" /> : s.number}
                  </span>
                  <div>
                    <div className="text-sm font-semibold text-white">{s.title}</div>
                    <div className="text-xs text-zinc-400">
                      {downloadSpec.installSteps[idx] ?? s.description}
                    </div>
                  </div>
                </button>
              );
            })}
          </div>

          <div className="flex items-center justify-end gap-2 pt-1">
            <button
              type="button"
              onClick={onClose}
              className="butter-box rounded-lg border border-white/15 bg-white/[0.04] px-4 py-2 text-xs font-semibold text-zinc-200 hover:text-white cursor-pointer"
            >
              Close
            </button>
            <button
              type="button"
              onClick={() => {
                if (wizardStep < 4) {
                  onChangeWizardStep(wizardStep + 1);
                } else {
                  onClose();
                }
              }}
              className="rounded-lg bg-white px-4 py-2 text-xs font-semibold text-zinc-950 hover:bg-zinc-200 transition-colors cursor-pointer"
            >
              {wizardStep < 4 ? 'Next Step' : 'Done'}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
