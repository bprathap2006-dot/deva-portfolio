import { useState } from 'react';
import {
  MapPin,
  Mail,
  Phone,
  Github,
  Linkedin,
  Copy,
  Check,
  Send,
  ExternalLink,
} from 'lucide-react';
import { PROFILE } from '../data/portfolioData';
import RevealOnScroll from './RevealOnScroll';

export default function ContactSection({ onNotify }) {
  const [copied, setCopied] = useState(false);
  const [form, setForm] = useState({ name: '', email: '', message: '' });
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState('');

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopied(true);
      onNotify?.('Email copied to clipboard!');
      setTimeout(() => setCopied(false), 2200);
    } catch {
      onNotify?.(`Email: ${PROFILE.email}`);
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!form.name.trim() || !form.email.trim() || !form.message.trim()) {
      setError('Please fill in your name, email, and message.');
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) {
      setError('Please enter a valid email address.');
      return;
    }
    setError('');
    setSubmitted(true);
    onNotify?.('Message prepared! Thanks for reaching out.');
  };

  const mailtoHref = `mailto:${PROFILE.email}?subject=${encodeURIComponent(
    `Portfolio Inquiry from ${form.name || 'Visitor'}`
  )}&body=${encodeURIComponent(
    `${form.message}\n\n— ${form.name} (${form.email})`
  )}`;

  return (
    <section id="contact" className="relative z-10 py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <RevealOnScroll>
          <p className="font-mono-tech text-xs font-semibold uppercase tracking-[0.26em] text-[#ff1e42]">
            Get In Touch
          </p>
          <h2 className="mt-2 font-display text-4xl font-bold uppercase tracking-tight text-white sm:text-5xl">
            Contact<span className="text-[#ff1e42]">.</span>
          </h2>
        </RevealOnScroll>

        <div className="mt-12 grid grid-cols-1 gap-8 lg:grid-cols-12">
          {/* Left Column — Contact Info Cards */}
          <div className="lg:col-span-5 space-y-3.5">
            <RevealOnScroll delay={40}>
              <div className="glass-card flex items-center gap-4 rounded-2xl p-4 sm:p-5 hover:-translate-y-0.5">
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-[#e11d48]/35 bg-[#e11d48]/12 text-[#ff3b5c]">
                  <MapPin className="h-5 w-5" />
                </div>
                <div>
                  <p className="font-mono-tech text-[10px] font-semibold uppercase tracking-[0.2em] text-zinc-500">
                    Location
                  </p>
                  <p className="text-sm sm:text-base font-medium text-white">{PROFILE.location}</p>
                </div>
              </div>
            </RevealOnScroll>

            <RevealOnScroll delay={90}>
              <div className="glass-card flex items-center justify-between gap-3 rounded-2xl p-4 sm:p-5 hover:-translate-y-0.5">
                <a
                  href={`mailto:${PROFILE.email}`}
                  className="flex min-w-0 items-center gap-4"
                >
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-[#e11d48]/40 bg-[#e11d48]/15 text-[#ff3b5c]">
                    <Mail className="h-5 w-5" />
                  </div>
                  <div className="min-w-0">
                    <p className="font-mono-tech text-[10px] font-semibold uppercase tracking-[0.2em] text-zinc-500">
                      Email
                    </p>
                    <p className="truncate text-sm sm:text-base font-medium text-white hover:text-[#ff5370] transition-colors">
                      {PROFILE.email}
                    </p>
                  </div>
                </a>

                <button
                  type="button"
                  onClick={handleCopyEmail}
                  aria-label="Copy email address"
                  className={`inline-flex shrink-0 items-center gap-1.5 rounded-full border px-3 py-1.5 font-mono-tech text-[10px] font-semibold uppercase tracking-wider transition-all cursor-pointer ${
                    copied
                      ? 'border-emerald-500/60 bg-emerald-500/15 text-emerald-300'
                      : 'border-white/15 bg-white/[0.04] text-zinc-300 hover:border-[#ff1e42] hover:text-white'
                  }`}
                >
                  {copied ? <Check className="h-3.5 w-3.5" /> : <Copy className="h-3.5 w-3.5" />}
                  {copied ? 'Copied' : 'Copy'}
                </button>
              </div>
            </RevealOnScroll>

            <RevealOnScroll delay={140}>
              <a
                href={`tel:${PROFILE.phoneRaw}`}
                className="glass-card flex items-center gap-4 rounded-2xl p-4 sm:p-5 hover:-translate-y-0.5"
              >
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-emerald-500/35 bg-emerald-500/12 text-emerald-400">
                  <Phone className="h-5 w-5" />
                </div>
                <div>
                  <p className="font-mono-tech text-[10px] font-semibold uppercase tracking-[0.2em] text-zinc-500">
                    Phone / WhatsApp
                  </p>
                  <p className="text-sm sm:text-base font-medium text-white">{PROFILE.phone}</p>
                </div>
              </a>
            </RevealOnScroll>

            <RevealOnScroll delay={190}>
              <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-2">
                <a
                  href={PROFILE.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="glass-card flex items-center justify-between gap-3 rounded-2xl p-4 hover:-translate-y-0.5 group"
                >
                  <div className="flex items-center gap-3 min-w-0">
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-white/15 bg-white/[0.05] text-white">
                      <Github className="h-5 w-5" />
                    </div>
                    <div className="min-w-0">
                      <p className="font-mono-tech text-[10px] uppercase tracking-wider text-zinc-500">
                        GitHub
                      </p>
                      <p className="truncate text-sm font-semibold text-white">
                        {PROFILE.githubHandle}
                      </p>
                    </div>
                  </div>
                  <ExternalLink className="h-3.5 w-3.5 text-zinc-500 group-hover:text-[#ff1e42] transition-colors shrink-0" />
                </a>

                <a
                  href={PROFILE.linkedinUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="glass-card flex items-center justify-between gap-3 rounded-2xl p-4 hover:-translate-y-0.5 group"
                >
                  <div className="flex items-center gap-3 min-w-0">
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-sky-500/35 bg-sky-500/12 text-sky-400">
                      <Linkedin className="h-5 w-5" />
                    </div>
                    <div className="min-w-0">
                      <p className="font-mono-tech text-[10px] uppercase tracking-wider text-zinc-500">
                        LinkedIn
                      </p>
                      <p className="truncate text-sm font-semibold text-white">
                        {PROFILE.linkedinLabel}
                      </p>
                    </div>
                  </div>
                  <ExternalLink className="h-3.5 w-3.5 text-zinc-500 group-hover:text-[#ff1e42] transition-colors shrink-0" />
                </a>
              </div>
            </RevealOnScroll>
          </div>

          {/* Right Column — Working-UI Contact Form */}
          <div className="lg:col-span-7">
            <RevealOnScroll delay={120}>
              <div className="glass-card rounded-3xl p-6 sm:p-8 border-[#e11d48]/30">
                {submitted ? (
                  <div className="flex min-h-[340px] flex-col items-center justify-center text-center py-6">
                    <div className="flex h-16 w-16 items-center justify-center rounded-full border border-emerald-500/50 bg-emerald-500/15 text-emerald-400 mb-4 shadow-[0_0_24px_rgba(16,185,129,0.25)]">
                      <Check className="h-8 w-8" />
                    </div>
                    <h3 className="font-display text-2xl font-bold text-white">
                      Message Ready to Send!
                    </h3>
                    <p className="mt-2 max-w-md text-sm text-zinc-400">
                      Thanks, <span className="text-white font-medium">{form.name}</span>. This demo
                      form has validated your note—you can launch your email app directly or send
                      another message.
                    </p>
                    <div className="mt-6 flex flex-wrap justify-center gap-3">
                      <a
                        href={mailtoHref}
                        className="btn-shimmer inline-flex items-center gap-2 rounded-full bg-[#e11d48] hover:bg-[#ff1e42] px-6 py-3 text-xs font-bold uppercase tracking-[0.14em] text-white shadow-[0_0_24px_rgba(225,29,72,0.5)] transition-all"
                      >
                        <Mail className="h-4 w-4" />
                        Open Email Client
                      </a>
                      <button
                        type="button"
                        onClick={() => {
                          setSubmitted(false);
                          setForm({ name: '', email: '', message: '' });
                        }}
                        className="inline-flex items-center rounded-full border border-white/15 bg-white/[0.04] hover:border-[#e11d48]/50 px-6 py-3 text-xs font-bold uppercase tracking-[0.14em] text-zinc-200 hover:text-white transition-colors cursor-pointer"
                      >
                        Send Another
                      </button>
                    </div>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit} noValidate className="space-y-5">
                    <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                      <div>
                        <label
                          htmlFor="contact-name"
                          className="block font-mono-tech text-[10px] font-semibold uppercase tracking-[0.2em] text-zinc-400 mb-2"
                        >
                          Your Name
                        </label>
                        <input
                          id="contact-name"
                          type="text"
                          value={form.name}
                          onChange={(e) => setForm((f) => ({ ...f, name: e.target.value }))}
                          placeholder="Your Name"
                          className="w-full rounded-xl border border-white/12 bg-[#070709]/80 px-4 py-3.5 text-sm text-white placeholder:text-zinc-600 focus:border-[#ff1e42] focus:outline-none focus:ring-2 focus:ring-[#ff1e42]/25 transition-all"
                        />
                      </div>

                      <div>
                        <label
                          htmlFor="contact-email"
                          className="block font-mono-tech text-[10px] font-semibold uppercase tracking-[0.2em] text-zinc-400 mb-2"
                        >
                          Your Email
                        </label>
                        <input
                          id="contact-email"
                          type="email"
                          value={form.email}
                          onChange={(e) => setForm((f) => ({ ...f, email: e.target.value }))}
                          placeholder="your.email@example.com"
                          className="w-full rounded-xl border border-white/12 bg-[#070709]/80 px-4 py-3.5 text-sm text-white placeholder:text-zinc-600 focus:border-[#ff1e42] focus:outline-none focus:ring-2 focus:ring-[#ff1e42]/25 transition-all"
                        />
                      </div>
                    </div>

                    <div>
                      <label
                        htmlFor="contact-message"
                        className="block font-mono-tech text-[10px] font-semibold uppercase tracking-[0.2em] text-zinc-400 mb-2"
                      >
                        Message
                      </label>
                      <textarea
                        id="contact-message"
                        rows={5}
                        value={form.message}
                        onChange={(e) => setForm((f) => ({ ...f, message: e.target.value }))}
                        placeholder="Tell me about the opportunity, project, or collaboration..."
                        className="w-full resize-none rounded-xl border border-white/12 bg-[#070709]/80 px-4 py-3.5 text-sm text-white placeholder:text-zinc-600 focus:border-[#ff1e42] focus:outline-none focus:ring-2 focus:ring-[#ff1e42]/25 transition-all"
                      />
                    </div>

                    {error && (
                      <p className="text-xs font-medium text-[#ff5370]" role="alert">
                        {error}
                      </p>
                    )}

                    <div className="flex flex-wrap items-center justify-between gap-4 pt-1">
                      <button
                        type="submit"
                        className="btn-shimmer inline-flex items-center justify-center gap-2 rounded-full bg-[#e11d48] hover:bg-[#ff1e42] px-8 py-3.5 text-xs font-bold uppercase tracking-[0.16em] text-white shadow-[0_0_26px_rgba(225,29,72,0.5)] hover:shadow-[0_0_36px_rgba(255,30,66,0.75)] transition-all hover:-translate-y-0.5 cursor-pointer"
                      >
                        <Send className="h-4 w-4" />
                        Send Message
                      </button>

                      <button
                        type="button"
                        onClick={handleCopyEmail}
                        className="font-mono-tech text-[11px] text-zinc-400 hover:text-[#ff5370] transition-colors cursor-pointer"
                      >
                        Or copy {PROFILE.email}
                      </button>
                    </div>
                  </form>
                )}
              </div>
            </RevealOnScroll>
          </div>
        </div>
      </div>
    </section>
  );
}
