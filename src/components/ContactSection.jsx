import { useState } from 'react';
import { Phone, MapPin, Mail, Copy, Check, Send } from 'lucide-react';
import { PROFILE } from '../data/portfolioData';
import RevealOnScroll from './RevealOnScroll';

export default function ContactSection() {
  const [copied, setCopied] = useState(false);
  const [form, setForm] = useState({ name: '', email: '', message: '' });
  const [error, setError] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2200);
    } catch {
      setCopied(true);
      setTimeout(() => setCopied(false), 2200);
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
  };

  const mailtoUrl = `mailto:${PROFILE.email}?subject=${encodeURIComponent(
    `Portfolio Inquiry from ${form.name || 'Visitor'}`
  )}&body=${encodeURIComponent(`${form.message}\n\n— ${form.name} (${form.email})`)}`;

  return (
    <section id="contact" className="relative z-10 py-20 sm:py-28">
      <div className="mx-auto max-w-4xl px-5 sm:px-8">
        <RevealOnScroll>
          <div className="text-center">
            <p className="font-mono-tech text-[11px] font-semibold uppercase tracking-[0.26em] text-[#ff1e42]">
              Get In Touch
            </p>
            <h2 className="mt-2 font-display text-4xl sm:text-5xl font-bold uppercase tracking-tight text-white">
              Contact<span className="text-[#ff1e42]">.</span>
            </h2>
          </div>
        </RevealOnScroll>

        {/* Two stacked full-width horizontal contact strips matching video frame_16! */}
        <div className="mt-10 space-y-3">
          <RevealOnScroll delay={50}>
            <a
              href={`tel:${PROFILE.phoneHref}`}
              className="glass-card flex items-center gap-4 rounded-2xl px-6 py-4 hover:-translate-y-0.5"
            >
              <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-emerald-500/35 bg-emerald-500/15 text-emerald-400">
                <Phone className="h-5 w-5" />
              </div>
              <div>
                <p className="font-mono-tech text-[10px] font-semibold uppercase tracking-[0.2em] text-zinc-400">
                  Phone
                </p>
                <p className="font-display text-base font-bold text-white">{PROFILE.phone}</p>
              </div>
            </a>
          </RevealOnScroll>

          <RevealOnScroll delay={100}>
            <div className="glass-card flex items-center gap-4 rounded-2xl px-6 py-4">
              <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-[#e11d48]/40 bg-[#e11d48]/15 text-[#ff3b5c]">
                <MapPin className="h-5 w-5" />
              </div>
              <div>
                <p className="font-mono-tech text-[10px] font-semibold uppercase tracking-[0.2em] text-zinc-400">
                  Location
                </p>
                <p className="font-display text-base font-bold text-white">{PROFILE.location}</p>
              </div>
            </div>
          </RevealOnScroll>
        </div>

        {/* Centered rounded Contact Form Card matching video frame_17 & frame_18! */}
        <RevealOnScroll delay={140}>
          <div className="glass-card mt-6 rounded-3xl p-6 sm:p-9 border-white/[0.12]">
            {/* Top Email Bar inside the card */}
            <div className="mb-7 flex flex-wrap items-center justify-between gap-3 border-b border-white/[0.08] pb-5">
              <button
                type="button"
                onClick={copyEmail}
                className="group flex items-center gap-3.5 text-left cursor-pointer"
                title="Click to copy email"
              >
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-[#e11d48]/45 bg-[#e11d48]/15 text-[#ff3b5c] group-hover:bg-[#e11d48]/25 transition-colors">
                  {copied ? <Check className="h-5 w-5 text-emerald-400" /> : <Mail className="h-5 w-5" />}
                </div>
                <div>
                  <p className="font-mono-tech text-[10px] font-semibold uppercase tracking-[0.2em] text-zinc-400">
                    {copied ? 'Copied to Clipboard!' : 'Direct Message'}
                  </p>
                  <p className="font-display text-sm sm:text-base font-bold text-white group-hover:text-[#ff5370] transition-colors flex items-center gap-2">
                    {PROFILE.email}
                    <Copy className="h-3.5 w-3.5 text-zinc-500 group-hover:text-[#ff5370]" />
                  </p>
                </div>
              </button>

              <span className="inline-flex items-center gap-2 font-mono-tech text-[10px] font-semibold uppercase tracking-[0.2em] text-emerald-400">
                <span className="h-2 w-2 rounded-full bg-emerald-400 shadow-[0_0_8px_rgba(52,211,153,0.9)]" />
                Open to Entry-Level Roles
              </span>
            </div>

            {submitted ? (
              <div className="flex min-h-[240px] flex-col items-center justify-center py-4 text-center">
                <div className="flex h-14 w-14 items-center justify-center rounded-full border border-emerald-500/50 bg-emerald-500/15 text-emerald-400">
                  <Check className="h-7 w-7" />
                </div>
                <h3 className="mt-4 font-display text-2xl font-bold text-white">
                  Message Ready!
                </h3>
                <p className="mt-2 max-w-md text-sm text-zinc-400">
                  Thank you, <span className="text-white font-semibold">{form.name}</span>. Open
                  your email client to send this directly to {PROFILE.email}.
                </p>
                <div className="mt-6 flex flex-wrap justify-center gap-3">
                  <a
                    href={mailtoUrl}
                    className="btn-shimmer inline-flex items-center gap-2 rounded-full bg-[#e11d48] hover:bg-[#ff1e42] px-6 py-2.5 text-xs font-bold uppercase tracking-[0.16em] text-white"
                  >
                    <Mail className="h-4 w-4" />
                    Open Email App
                  </a>
                  <button
                    type="button"
                    onClick={() => {
                      setSubmitted(false);
                      setForm({ name: '', email: '', message: '' });
                    }}
                    className="rounded-full border border-white/20 bg-white/[0.04] px-6 py-2.5 text-xs font-bold uppercase tracking-[0.16em] text-zinc-200 hover:border-[#ff1e42] hover:text-white cursor-pointer"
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
                      className="mb-2 block font-mono-tech text-[10px] font-semibold uppercase tracking-[0.2em] text-zinc-300"
                    >
                      Your Name
                    </label>
                    <input
                      id="contact-name"
                      type="text"
                      value={form.name}
                      onChange={(e) => setForm((f) => ({ ...f, name: e.target.value }))}
                      placeholder="Your Name"
                      className="w-full rounded-xl border border-white/15 bg-[#070709]/85 px-4 py-3.5 text-sm text-white placeholder:text-zinc-600 focus:border-[#ff1e42] focus:outline-none focus:ring-2 focus:ring-[#ff1e42]/25 transition-all"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="contact-email"
                      className="mb-2 block font-mono-tech text-[10px] font-semibold uppercase tracking-[0.2em] text-zinc-300"
                    >
                      Your Email
                    </label>
                    <input
                      id="contact-email"
                      type="email"
                      value={form.email}
                      onChange={(e) => setForm((f) => ({ ...f, email: e.target.value }))}
                      placeholder="your.email@example.com"
                      className="w-full rounded-xl border border-white/15 bg-[#070709]/85 px-4 py-3.5 text-sm text-white placeholder:text-zinc-600 focus:border-[#ff1e42] focus:outline-none focus:ring-2 focus:ring-[#ff1e42]/25 transition-all"
                    />
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="contact-message"
                    className="mb-2 block font-mono-tech text-[10px] font-semibold uppercase tracking-[0.2em] text-zinc-300"
                  >
                    Message
                  </label>
                  <textarea
                    id="contact-message"
                    rows={5}
                    value={form.message}
                    onChange={(e) => setForm((f) => ({ ...f, message: e.target.value }))}
                    placeholder="Write your message, opportunity, or project inquiry..."
                    className="w-full resize-none rounded-xl border border-white/15 bg-[#070709]/85 px-4 py-3.5 text-sm text-white placeholder:text-zinc-600 focus:border-[#ff1e42] focus:outline-none focus:ring-2 focus:ring-[#ff1e42]/25 transition-all"
                  />
                </div>

                {error && (
                  <p className="text-center text-xs font-medium text-[#ff5370]" role="alert">
                    {error}
                  </p>
                )}

                <div className="pt-2 text-center">
                  <button
                    type="submit"
                    className="btn-shimmer inline-flex items-center justify-center gap-2 rounded-full border border-white/30 bg-white/[0.04] hover:border-[#ff1e42] hover:bg-[#e11d48] px-9 py-3 text-xs font-bold uppercase tracking-[0.18em] text-white shadow-[0_0_24px_rgba(255,30,66,0.18)] hover:shadow-[0_0_32px_rgba(255,30,66,0.65)] transition-all cursor-pointer"
                  >
                    <Send className="h-3.5 w-3.5" />
                    Send Message
                  </button>
                </div>
              </form>
            )}
          </div>
        </RevealOnScroll>
      </div>
    </section>
  );
}
