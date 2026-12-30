import { Award, BadgeCheck, Code2, Cloud, Layout, Globe, FileText, BookOpen } from 'lucide-react';
import { CERTIFICATIONS } from '../data/portfolioData';
import RevealOnScroll from './RevealOnScroll';

const CERT_ICONS = {
  'nptel-java': Code2,
  'tcs-nqt': Award,
  'oracle-ai': Cloud,
  dca: FileText,
  'python-basics': BookOpen,
  'nm-uiux': Layout,
  'nm-ebpl': BadgeCheck,
  'cisco-html': Globe,
};

export default function CertificationsSection() {
  return (
    <section
      id="certifications"
      className="relative z-10 border-y border-slate-800/70 bg-[#0f172a]/55 py-20 sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <RevealOnScroll>
          <div className="text-center max-w-2xl mx-auto">
            <p className="text-sm font-semibold uppercase tracking-[0.18em] text-cyan-400">
              Certifications
            </p>
            <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-white sm:text-4xl">
              Credentials &amp; Courses
            </h2>
          </div>
        </RevealOnScroll>

        <div className="mt-12 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {CERTIFICATIONS.map((cert, idx) => {
            const Icon = CERT_ICONS[cert.id] || Award;
            return (
              <RevealOnScroll key={cert.id} delay={idx * 45} className="h-full">
                <article className="portfolio-card flex h-full flex-col justify-between rounded-2xl p-5">
                  <div>
                    <div className="flex items-center justify-between gap-2">
                      <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-cyan-500/30 bg-cyan-500/10 text-cyan-400">
                        <Icon className="h-5 w-5" />
                      </div>
                      <span className="rounded-md border border-slate-700/80 bg-[#0b1120]/70 px-2.5 py-0.5 text-[11px] font-medium text-slate-300">
                        {cert.category}
                      </span>
                    </div>

                    <h3 className="mt-4 font-display text-base font-bold leading-snug text-white">
                      {cert.title}
                    </h3>

                    <p className="mt-2 text-xs leading-relaxed text-slate-400">
                      {cert.issuer}
                    </p>
                  </div>

                  <div className="mt-4 border-t border-slate-700/60 pt-3">
                    <span className="text-xs font-semibold text-cyan-300">
                      {cert.meta}
                    </span>
                  </div>
                </article>
              </RevealOnScroll>
            );
          })}
        </div>
      </div>
    </section>
  );
}
