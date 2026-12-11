import { useEffect } from 'react';
import { Scale } from 'lucide-react';
import { BCI_DISCLAIMER, SITE_CONFIG } from '../../data/siteConfig';

export default function BCIDisclaimerModal({ open, onAccept }) {
  useEffect(() => {
    if (!open) return;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = previousOverflow;
    };
  }, [open]);

  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#1B2B48]/55 backdrop-blur-xs px-3 py-3 sm:px-4 sm:py-6"
      role="dialog"
      aria-modal="true"
      aria-labelledby="bci-disclaimer-title"
    >
      <div className="flex flex-col w-full max-w-xl max-h-[88dvh] sm:max-h-[85vh] rounded-xl sm:rounded-2xl bg-white border border-[#E2E8F0] shadow-2xl overflow-hidden animate-modal-in">
        {/* Header */}
        <div className="shrink-0 bg-[#FAF9F6] border-b border-[#E2E8F0] px-4 py-3.5 sm:px-6 sm:py-5 flex items-center gap-3">
          <div className="h-9 w-9 sm:h-10 sm:w-10 rounded-full bg-[#1B2B48]/10 text-[#1B2B48] flex items-center justify-center shrink-0">
            <Scale className="h-4 w-4 sm:h-5 sm:w-5" />
          </div>
          <div className="min-w-0">
            <p className="text-[10.5px] sm:text-xs uppercase tracking-widest text-[#9A7B4F] font-medium">
              {SITE_CONFIG.firmName}
            </p>
            <h2
              id="bci-disclaimer-title"
              className="font-serif-brand text-[21px] sm:text-2xl font-semibold text-[#1B2B48] leading-tight"
            >
              {BCI_DISCLAIMER.title}
            </h2>
          </div>
        </div>

        {/* Scrollable Content */}
        <div className="flex-1 overflow-y-auto overscroll-contain px-4 py-4 sm:px-6 sm:py-5 space-y-2.5 sm:space-y-3 text-[13px] sm:text-sm text-[#2C3545] leading-relaxed text-justify hyphens-auto">
          {BCI_DISCLAIMER.paragraphs.map((para, idx) => (
            <p key={idx}>{para}</p>
          ))}
        </div>

        {/* Pinned Action Footer */}
        <div className="shrink-0 bg-[#FAF9F6] border-t border-[#E2E8F0] px-4 py-3 sm:px-6 sm:py-4 flex items-center justify-end">
          <button
            type="button"
            onClick={onAccept}
            className="w-full sm:w-auto rounded-lg bg-[#1B2B48] px-5 sm:px-6 py-2.5 text-[13px] sm:text-sm font-medium text-white hover:bg-[#121E33] transition-colors cursor-pointer"
          >
            I Agree &amp; Proceed
          </button>
        </div>
      </div>
    </div>
  );
}
