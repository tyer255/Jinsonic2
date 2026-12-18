import { Globe } from 'lucide-react';
import { useState } from 'react';
import { REGIONS } from '../data/downloadData';
import { LEGAL_DOCUMENTS, type LegalPageId } from '../data/legalData';
import { JinSonicLogo } from './JinSonicLogo';

interface FooterProps {
  region: string;
  onChangeRegion: (region: string) => void;
  onOpenLegal: (page: LegalPageId) => void;
}

export function Footer({ region, onChangeRegion, onOpenLegal }: FooterProps) {
  const [regionOpen, setRegionOpen] = useState(false);

  return (
    <footer className="perf-section w-full bg-[#08080a]/92 text-zinc-400">
      {/* Bottom Legal & Region Strip */}
      <div className="border-t border-white/[0.07]">
        <div className="mx-auto flex max-w-[1440px] flex-wrap items-center justify-between gap-4 px-6 py-5 text-[11.5px] text-[#8d9bab] sm:px-10 lg:px-12">
          <div className="flex flex-wrap items-center gap-x-2 gap-y-1.5">
            {LEGAL_DOCUMENTS.map((doc, idx) => (
              <span key={doc.id} className="inline-flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => onOpenLegal(doc.id)}
                  className="hover:text-white transition-colors cursor-pointer"
                >
                  {doc.label}
                </button>
                {idx < LEGAL_DOCUMENTS.length - 1 && (
                  <span aria-hidden="true" className="text-slate-600">
                    •
                  </span>
                )}
              </span>
            ))}
          </div>

          <div className="relative flex items-center gap-5">
            <span className="inline-flex items-center gap-1.5">
              <span>©</span>
              <JinSonicLogo className="h-[16px] w-auto relative top-[0.03em]" halo={false} sweep={false} />
            </span>
            <button
              type="button"
              onClick={() => setRegionOpen((prev) => !prev)}
              aria-expanded={regionOpen}
              className="butter-box inline-flex items-center gap-1.5 rounded-md border border-white/10 bg-white/[0.03] px-2.5 py-1 text-[#9aa8ba] hover:text-white cursor-pointer"
            >
              <Globe className="h-3.5 w-3.5" />
              <span>{region}</span>
            </button>

            {regionOpen && (
              <div
                role="menu"
                aria-label="Select region and language"
                className="absolute bottom-9 right-0 z-40 w-48 rounded-lg border border-white/15 bg-[#121215] p-1 shadow-2xl"
              >
                {REGIONS.map((item) => (
                  <button
                    key={item}
                    type="button"
                    role="menuitem"
                    onClick={() => {
                      onChangeRegion(item);
                      setRegionOpen(false);
                    }}
                    className={`butter-box w-full rounded-md px-3 py-1.5 text-left text-[11.5px] cursor-pointer ${
                      item === region
                        ? 'bg-white/15 text-white font-semibold'
                        : 'text-slate-300'
                    }`}
                  >
                    {item}
                  </button>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </footer>
  );
}
