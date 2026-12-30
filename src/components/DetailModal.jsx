import { useEffect } from 'react';
import { X, CheckCircle2, MapPin } from 'lucide-react';

export default function DetailModal({ item, onClose }) {
  useEffect(() => {
    if (!item) return;

    const handleKeyDown = (e) => {
      if (e.key === 'Escape') onClose();
    };
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);

    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [item, onClose]);

  if (!item) return null;

  const points = item.keyFeatures || item.highlights || [];
  const description = item.fullDescription || item.details || item.summary;
  const badgeLabel = item.badge || item.role || item.type;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/80 p-4 backdrop-blur-sm"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-labelledby="detail-modal-title"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="modal-enter relative max-h-[88vh] w-full max-w-2xl overflow-y-auto rounded-2xl border border-cyan-500/35 bg-[#0f172a] p-6 sm:p-8 shadow-2xl shadow-slate-950/90"
      >
        <button
          type="button"
          onClick={onClose}
          aria-label="Close modal"
          className="absolute top-5 right-5 inline-flex h-9 w-9 items-center justify-center rounded-lg border border-slate-700 bg-slate-800/80 text-slate-300 transition-colors hover:border-cyan-400/60 hover:text-cyan-300 cursor-pointer"
        >
          <X className="h-4 w-4" />
        </button>

        <div className="pr-10">
          {badgeLabel && (
            <span className="inline-flex items-center rounded-full border border-cyan-500/35 bg-cyan-500/12 px-3 py-1 text-xs font-semibold text-cyan-300">
              {badgeLabel}
            </span>
          )}

          <h3
            id="detail-modal-title"
            className="mt-3 font-display text-2xl font-bold leading-snug text-white sm:text-3xl"
          >
            {item.title}
          </h3>

          {item.venue && (
            <p className="mt-2 flex items-center gap-1.5 text-sm text-slate-400">
              <MapPin className="h-4 w-4 shrink-0 text-cyan-400" />
              <span>{item.venue}</span>
            </p>
          )}
        </div>

        <p className="mt-5 text-sm sm:text-base leading-relaxed text-slate-300">
          {description}
        </p>

        {points.length > 0 && (
          <div className="mt-6 border-t border-slate-800 pt-5">
            <h4 className="text-xs font-semibold uppercase tracking-[0.16em] text-cyan-400">
              Key Highlights
            </h4>
            <ul className="mt-3 space-y-2.5">
              {points.map((pt) => (
                <li
                  key={pt}
                  className="flex items-start gap-2.5 text-sm leading-relaxed text-slate-300"
                >
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-cyan-400" />
                  <span>{pt}</span>
                </li>
              ))}
            </ul>
          </div>
        )}

        {item.tags && item.tags.length > 0 && (
          <div className="mt-6 border-t border-slate-800 pt-5">
            <h4 className="text-xs font-semibold uppercase tracking-[0.16em] text-slate-400">
              Technologies &amp; Topics
            </h4>
            <div className="mt-3 flex flex-wrap gap-2">
              {item.tags.map((tag) => (
                <span
                  key={tag}
                  className="rounded-lg border border-cyan-500/30 bg-cyan-500/10 px-3 py-1 text-xs font-medium text-cyan-200"
                >
                  {tag}
                </span>
              ))}
            </div>
          </div>
        )}

        <div className="mt-7 flex justify-end">
          <button
            type="button"
            onClick={onClose}
            className="rounded-xl border border-slate-600 bg-slate-800/80 px-5 py-2.5 text-sm font-semibold text-slate-100 transition-colors hover:border-cyan-400/70 hover:text-cyan-300 cursor-pointer"
          >
            Close
          </button>
        </div>
      </div>
    </div>
  );
}
