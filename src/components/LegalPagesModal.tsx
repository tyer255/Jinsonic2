import { Cookie, FileText, Megaphone, Shield, ShieldCheck, X } from 'lucide-react';
import { useEffect } from 'react';
import { LEGAL_DOCUMENTS, type LegalPageId } from '../data/legalData';
import { getLegalDocument } from '../utils/platformLogic';
import { JinSonicLogo } from './JinSonicLogo';

interface LegalPagesModalProps {
  activePage: LegalPageId | null;
  onSelectPage: (page: LegalPageId) => void;
  onClose: () => void;
}

function LegalIcon({ id }: { id: LegalPageId }) {
  const cls = 'h-4 w-4 shrink-0';
  switch (id) {
    case 'legal':
      return <FileText className={cls} strokeWidth={1.8} />;
    case 'privacy-center':
      return <ShieldCheck className={cls} strokeWidth={1.8} />;
    case 'privacy-policy':
      return <Shield className={cls} strokeWidth={1.8} />;
    case 'cookies':
      return <Cookie className={cls} strokeWidth={1.8} />;
    case 'about-ads':
      return <Megaphone className={cls} strokeWidth={1.8} />;
  }
}

export function LegalPagesModal({
  activePage,
  onSelectPage,
  onClose,
}: LegalPagesModalProps) {
  useEffect(() => {
    if (!activePage) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [activePage, onClose]);

  if (!activePage) return null;

  const doc = getLegalDocument(activePage);

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="legal-modal-title"
      onClick={onClose}
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4 sm:p-6"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="relative flex max-h-[88vh] w-full max-w-[900px] flex-col overflow-hidden rounded-2xl border border-white/15 bg-[#0e0e11] text-white shadow-[0_24px_80px_rgba(0,0,0,0.85)]"
      >
        {/* Top Bar */}
        <div className="flex items-center justify-between border-b border-white/10 px-5 py-4 sm:px-6">
          <div className="flex items-baseline gap-2">
            <JinSonicLogo className="h-[22px] w-auto relative top-[0.04em]" halo={false} />
            <span className="text-sm font-medium text-zinc-400">Legal Center</span>
          </div>
          <button
            type="button"
            aria-label="Close legal page"
            onClick={onClose}
            className="butter-box rounded-lg border border-white/10 bg-white/[0.04] p-2 text-zinc-300 hover:text-white cursor-pointer"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        {/* Body: Sidebar Tabs + Legal Document Reader */}
        <div className="flex flex-1 flex-col overflow-hidden md:flex-row">
          <nav
            aria-label="Legal pages navigation"
            className="flex shrink-0 gap-2 overflow-x-auto border-b border-white/10 bg-[#0b0b0e] p-3 md:w-[230px] md:flex-col md:border-r md:border-b-0 md:p-4"
          >
            {LEGAL_DOCUMENTS.map((item) => {
              const selected = item.id === activePage;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => onSelectPage(item.id)}
                  className={`butter-box inline-flex items-center gap-2.5 rounded-lg border px-3 py-2.5 text-left text-[13px] font-medium whitespace-nowrap cursor-pointer ${
                    selected
                      ? 'border-white/35 bg-white/[0.12] text-white'
                      : 'border-white/[0.06] bg-white/[0.02] text-zinc-400 hover:text-white'
                  }`}
                >
                  <LegalIcon id={item.id} />
                  <span>{item.label}</span>
                </button>
              );
            })}
          </nav>

          <article className="flex-1 overflow-y-auto px-5 py-5 sm:px-7 sm:py-6">
            <div className="border-b border-white/10 pb-4">
              <p className="text-[11px] font-semibold uppercase tracking-[0.08em] text-zinc-400">
                {doc.effectiveDate}
              </p>
              <h2
                id="legal-modal-title"
                className="font-display mt-1 text-2xl font-bold tracking-tight text-white"
              >
                {doc.title}
              </h2>
              <p className="mt-1.5 text-sm text-zinc-300 leading-relaxed">
                {doc.subtitle}
              </p>
            </div>

            <div className="mt-5 space-y-4">
              {doc.sections.map((section) => (
                <section
                  key={section.heading}
                  className="butter-box rounded-xl border border-white/[0.08] bg-white/[0.03] p-4 sm:p-5"
                >
                  <h3 className="font-display text-[15px] font-semibold text-white">
                    {section.heading}
                  </h3>
                  <p className="mt-2 text-[13.5px] leading-[1.65] text-zinc-300">
                    {section.body}
                  </p>
                  {section.bullets && section.bullets.length > 0 && (
                    <ul className="mt-3 space-y-1.5 pl-4 text-[13px] leading-[1.6] text-zinc-300 list-disc marker:text-zinc-500">
                      {section.bullets.map((bullet) => (
                        <li key={bullet}>{bullet}</li>
                      ))}
                    </ul>
                  )}
                </section>
              ))}
            </div>
          </article>
        </div>
      </div>
    </div>
  );
}
