import { useEffect } from 'react';
import { X, CheckCircle2 } from 'lucide-react';

export default function DetailModal({ item, onClose }) {
  useEffect(() => {
    if (!item) return;
    const onKey = (e) => {
      if (e.key === 'Escape') onClose();
    };
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKey);
    };
  }, [item, onClose]);

  if (!item) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/82 p-4 backdrop-blur-md"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-labelledby="modal-title"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="glass-card relative max-h-[88vh] w-full max-w-2xl overflow-y-auto rounded-3xl border-[#ff1e42]/45 bg-[#0c090d] p-6 sm:p-8 shadow-[0_28px_80px_rgba(0,0,0,0.95)]"
      >
        <button
          type="button"
          onClick={onClose}
          aria-label="Close modal"
          className="absolute top-5 right-5 flex h-9 w-9 items-center justify-center rounded-full border border-white/15 bg-white/[0.04] text-zinc-300 hover:border-[#ff1e42] hover:text-white cursor-pointer"
        >
          <X className="h-4 w-4" />
        </button>

        <div className="pr-10">
          <p className="font-mono-tech text-[11px] font-semibold uppercase tracking-[0.22em] text-[#ff3b5c]">
            {item.number} • {item.subtitle}
          </p>
          <h3
            id="modal-title"
            className="mt-2 font-display text-2xl sm:text-3xl font-bold text-white"
          >
            {item.title}
          </h3>
        </div>

        <p className="mt-5 text-sm sm:text-base leading-relaxed text-zinc-300">
          {item.fullDesc}
        </p>

        {item.highlights?.length > 0 && (
          <div className="mt-6 border-t border-white/[0.08] pt-5">
            <h4 className="font-mono-tech text-[10px] font-semibold uppercase tracking-[0.22em] text-[#ff5370]">
              Key Highlights
            </h4>
            <ul className="mt-3 space-y-2.5">
              {item.highlights.map((pt) => (
                <li key={pt} className="flex items-start gap-2.5 text-sm text-zinc-300">
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#ff1e42]" />
                  <span>{pt}</span>
                </li>
              ))}
            </ul>
          </div>
        )}

        {item.tags?.length > 0 && (
          <div className="mt-6 flex flex-wrap gap-2 border-t border-white/[0.08] pt-5">
            {item.tags.map((tag) => (
              <span
                key={tag}
                className="rounded-full border border-[#e11d48]/40 bg-[#e11d48]/12 px-3 py-1 font-mono-tech text-[11px] font-medium text-[#ff8fa3]"
              >
                {tag}
              </span>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
