import { useState } from 'react';
import { Mail, Phone, MapPin, Send, CheckCircle2, Github, Linkedin } from 'lucide-react';
import { PROFILE } from '../data/portfolioData';
import RevealOnScroll from './RevealOnScroll';

export default function ContactSection() {
  const [form, setForm] = useState({ name: '', email: '', message: '' });
  const [error, setError] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!form.name.trim() || !form.email.trim() || !form.message.trim()) {
      setError('Please complete all fields before sending your message.');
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
    `Portfolio Message from ${form.name || 'Visitor'}`
  )}&body=${encodeURIComponent(`${form.message}\n\nFrom: ${form.name} (${form.email})`)}`;

  return (
    <section id="contact" className="relative z-10 py-20 sm:py-24">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <RevealOnScroll>
          <div className="text-center max-w-2xl mx-auto">
            <p className="text-sm font-semibold uppercase tracking-[0.18em] text-cyan-400">
              Contact
            </p>
            <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-white sm:text-4xl">
              Get In Touch
            </h2>
            <p className="mt-3 text-base text-slate-400">
              Open to entry-level software opportunities, internships, and technical collaborations.
            </p>
          </div>
        </RevealOnScroll>

        <div className="mt-12 grid grid-cols-1 gap-8 lg:grid-cols-12">
          {/* Contact Details Card */}
          <RevealOnScroll delay={60} className="lg:col-span-5">
            <div className="portfolio-card flex h-full flex-col justify-between rounded-2xl p-6 sm:p-8">
              <div>
                <h3 className="font-display text-xl font-bold text-white">
                  Contact Details
                </h3>
                <p className="mt-2 text-sm text-slate-400">
                  Feel free to reach out directly via email or phone.
                </p>

                <div className="mt-6 space-y-5">
                  <a
                    href={`mailto:${PROFILE.email}`}
                    className="group flex items-start gap-4 rounded-xl border border-slate-700/60 bg-[#0b1120]/60 p-4 transition-colors hover:border-cyan-400/50"
                  >
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-cyan-500/12 text-cyan-400">
                      <Mail className="h-5 w-5" />
                    </div>
                    <div className="min-w-0">
                      <p className="text-xs font-semibold uppercase tracking-wider text-slate-400">
                        Email
                      </p>
                      <p className="mt-0.5 truncate text-sm font-medium text-white group-hover:text-cyan-300 transition-colors">
                        {PROFILE.email}
                      </p>
                    </div>
                  </a>

                  <a
                    href={`tel:${PROFILE.phoneHref}`}
                    className="group flex items-start gap-4 rounded-xl border border-slate-700/60 bg-[#0b1120]/60 p-4 transition-colors hover:border-cyan-400/50"
                  >
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-cyan-500/12 text-cyan-400">
                      <Phone className="h-5 w-5" />
                    </div>
                    <div>
                      <p className="text-xs font-semibold uppercase tracking-wider text-slate-400">
                        Phone
                      </p>
                      <p className="mt-0.5 text-sm font-medium text-white group-hover:text-cyan-300 transition-colors">
                        {PROFILE.phone}
                      </p>
                    </div>
                  </a>

                  <div className="flex items-start gap-4 rounded-xl border border-slate-700/60 bg-[#0b1120]/60 p-4">
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-cyan-500/12 text-cyan-400">
                      <MapPin className="h-5 w-5" />
                    </div>
                    <div>
                      <p className="text-xs font-semibold uppercase tracking-wider text-slate-400">
                        Location
                      </p>
                      <p className="mt-0.5 text-sm font-medium text-white">
                        {PROFILE.location}
                      </p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Direct Links */}
              <div className="mt-6 flex flex-wrap gap-3 border-t border-slate-700/60 pt-5">
                <a
                  href={PROFILE.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-lg border border-slate-700 bg-slate-800/70 px-4 py-2 text-xs font-semibold text-slate-200 transition-colors hover:border-cyan-400/60 hover:text-cyan-300"
                >
                  <Github className="h-4 w-4" />
                  {PROFILE.githubHandle}
                </a>
                <a
                  href={PROFILE.linkedinUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-lg border border-slate-700 bg-slate-800/70 px-4 py-2 text-xs font-semibold text-slate-200 transition-colors hover:border-cyan-400/60 hover:text-cyan-300"
                >
                  <Linkedin className="h-4 w-4" />
                  {PROFILE.linkedinLabel}
                </a>
              </div>
            </div>
          </RevealOnScroll>

          {/* Clean Contact Form */}
          <RevealOnScroll delay={120} className="lg:col-span-7">
            <div className="portfolio-card rounded-2xl p-6 sm:p-8">
              {submitted ? (
                <div className="flex min-h-[340px] flex-col items-center justify-center py-6 text-center">
                  <div className="flex h-14 w-14 items-center justify-center rounded-full border border-cyan-400/50 bg-cyan-500/15 text-cyan-300">
                    <CheckCircle2 className="h-7 w-7" />
                  </div>
                  <h3 className="mt-4 font-display text-2xl font-bold text-white">
                    Message Received!
                  </h3>
                  <p className="mt-2 max-w-md text-sm text-slate-400">
                    Thank you, <span className="font-medium text-white">{form.name}</span>. Your
                    message has been prepared successfully. You can also launch your email app to
                    send it directly to {PROFILE.email}.
                  </p>

                  <div className="mt-6 flex flex-wrap justify-center gap-3">
                    <a
                      href={mailtoUrl}
                      className="inline-flex items-center gap-2 rounded-xl bg-cyan-500 px-5 py-2.5 text-sm font-semibold text-slate-950 transition-all hover:bg-cyan-400 hover:shadow-[0_0_24px_rgba(34,211,238,0.45)]"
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
                      className="rounded-xl border border-slate-600 bg-slate-800/70 px-5 py-2.5 text-sm font-semibold text-slate-200 transition-colors hover:border-cyan-400/60 hover:text-cyan-300 cursor-pointer"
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
                        className="mb-2 block text-xs font-semibold uppercase tracking-wider text-slate-300"
                      >
                        Name
                      </label>
                      <input
                        id="contact-name"
                        type="text"
                        value={form.name}
                        onChange={(e) => setForm((f) => ({ ...f, name: e.target.value }))}
                        placeholder="Your full name"
                        className="w-full rounded-xl border border-slate-700/90 bg-[#0b1120]/80 px-4 py-3 text-sm text-white placeholder:text-slate-500 transition-all focus:border-cyan-400 focus:outline-none focus:ring-2 focus:ring-cyan-400/25 focus:shadow-[0_0_16px_rgba(6,182,212,0.18)]"
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="contact-email"
                        className="mb-2 block text-xs font-semibold uppercase tracking-wider text-slate-300"
                      >
                        Email
                      </label>
                      <input
                        id="contact-email"
                        type="email"
                        value={form.email}
                        onChange={(e) => setForm((f) => ({ ...f, email: e.target.value }))}
                        placeholder="your.email@example.com"
                        className="w-full rounded-xl border border-slate-700/90 bg-[#0b1120]/80 px-4 py-3 text-sm text-white placeholder:text-slate-500 transition-all focus:border-cyan-400 focus:outline-none focus:ring-2 focus:ring-cyan-400/25 focus:shadow-[0_0_16px_rgba(6,182,212,0.18)]"
                      />
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="contact-message"
                      className="mb-2 block text-xs font-semibold uppercase tracking-wider text-slate-300"
                    >
                      Message
                    </label>
                    <textarea
                      id="contact-message"
                      rows={5}
                      value={form.message}
                      onChange={(e) => setForm((f) => ({ ...f, message: e.target.value }))}
                      placeholder="Write your message here..."
                      className="w-full resize-none rounded-xl border border-slate-700/90 bg-[#0b1120]/80 px-4 py-3 text-sm text-white placeholder:text-slate-500 transition-all focus:border-cyan-400 focus:outline-none focus:ring-2 focus:ring-cyan-400/25 focus:shadow-[0_0_16px_rgba(6,182,212,0.18)]"
                    />
                  </div>

                  {error && (
                    <p className="text-sm font-medium text-cyan-300" role="alert">
                      {error}
                    </p>
                  )}

                  <button
                    type="submit"
                    className="inline-flex w-full sm:w-auto items-center justify-center gap-2 rounded-xl bg-cyan-500 px-7 py-3 text-sm font-semibold text-slate-950 shadow-[0_0_24px_rgba(6,182,212,0.3)] transition-all duration-200 hover:-translate-y-0.5 hover:bg-cyan-400 hover:shadow-[0_0_32px_rgba(34,211,238,0.45)] cursor-pointer"
                  >
                    <Send className="h-4 w-4" />
                    Send Message
                  </button>
                </form>
              )}
            </div>
          </RevealOnScroll>
        </div>
      </div>
    </section>
  );
}
