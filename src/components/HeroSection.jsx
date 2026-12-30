import { useEffect, useState } from 'react';
import { ArrowDown, Github, Linkedin, Mail } from 'lucide-react';
import { PROFILE } from '../data/portfolioData';

function useTypingEffect(words, typeSpeed = 68, deleteSpeed = 42, pauseMs = 1700) {
  const [text, setText] = useState(words[0]);
  const [wordIndex, setWordIndex] = useState(0);
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) {
      setText(words[0]);
      return;
    }

    const current = words[wordIndex];
    let timeout;

    if (!isDeleting && text === current) {
      timeout = setTimeout(() => setIsDeleting(true), pauseMs);
    } else if (isDeleting && text === '') {
      setIsDeleting(false);
      setWordIndex((prev) => (prev + 1) % words.length);
    } else {
      timeout = setTimeout(
        () => {
          setText((prev) =>
            isDeleting
              ? current.slice(0, prev.length - 1)
              : current.slice(0, prev.length + 1)
          );
        },
        isDeleting ? deleteSpeed : typeSpeed
      );
    }

    return () => clearTimeout(timeout);
  }, [text, isDeleting, wordIndex, words, typeSpeed, deleteSpeed, pauseMs]);

  return text;
}

export default function HeroSection() {
  const typedRole = useTypingEffect(PROFILE.roles);

  return (
    <section
      id="home"
      className="relative flex min-h-screen items-center overflow-hidden pt-24 pb-16 sm:pt-28"
    >
      {/* Subtle navy-to-cyan ambient background lighting */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 right-[8%] h-[420px] w-[420px] rounded-full bg-cyan-500/12 blur-[120px] animate-gentle-glow"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-0 -left-24 h-[340px] w-[340px] rounded-full bg-sky-600/10 blur-[110px]"
      />

      <div className="relative z-10 mx-auto grid w-full max-w-6xl items-center gap-12 px-5 sm:px-8 lg:grid-cols-12 lg:gap-10">
        {/* Left Content */}
        <div className="lg:col-span-7 text-center lg:text-left">
          <p className="hero-enter text-base font-medium tracking-wide text-cyan-400 sm:text-lg">
            {PROFILE.greeting}
          </p>

          <h1 className="hero-enter hero-delay-1 mt-2 font-display text-4xl font-extrabold tracking-tight text-white sm:text-5xl lg:text-6xl">
            {PROFILE.upperName}
          </h1>

          {/* Typing Role Effect */}
          <div className="hero-enter hero-delay-2 mt-4 flex min-h-[2rem] items-center justify-center lg:justify-start">
            <span className="font-display text-lg font-semibold text-slate-200 sm:text-2xl">
              <span className="text-cyan-300">{typedRole}</span>
              <span className="typing-cursor" aria-hidden="true" />
            </span>
          </div>

          {/* Short Summary */}
          <p className="hero-enter hero-delay-3 mx-auto mt-5 max-w-xl text-base leading-relaxed text-slate-400 lg:mx-0">
            {PROFILE.summary}
          </p>

          {/* CTA Buttons */}
          <div className="hero-enter hero-delay-4 mt-8 flex flex-wrap items-center justify-center gap-4 lg:justify-start">
            <a
              href="#projects"
              className="inline-flex items-center gap-2 rounded-xl bg-cyan-500 px-6 py-3 text-sm font-semibold text-slate-950 shadow-[0_0_24px_rgba(6,182,212,0.35)] transition-all duration-200 hover:-translate-y-0.5 hover:bg-cyan-400 hover:shadow-[0_0_32px_rgba(34,211,238,0.5)]"
            >
              View Projects
              <ArrowDown className="h-4 w-4" />
            </a>

            <a
              href="#contact"
              className="inline-flex items-center gap-2 rounded-xl border border-slate-600/80 bg-slate-900/60 px-6 py-3 text-sm font-semibold text-slate-100 transition-all duration-200 hover:-translate-y-0.5 hover:border-cyan-400/70 hover:text-cyan-300 hover:shadow-[0_0_20px_rgba(6,182,212,0.2)]"
            >
              Contact Me
            </a>
          </div>

          {/* Social Icons */}
          <div className="hero-enter hero-delay-4 mt-8 flex items-center justify-center gap-3 lg:justify-start">
            <a
              href={PROFILE.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`GitHub (${PROFILE.githubHandle})`}
              title={`GitHub: ${PROFILE.githubHandle}`}
              className="inline-flex h-11 w-11 items-center justify-center rounded-xl border border-slate-700/80 bg-slate-900/70 text-slate-300 transition-all duration-200 hover:-translate-y-0.5 hover:border-cyan-400/70 hover:text-cyan-300 hover:shadow-[0_0_18px_rgba(6,182,212,0.25)]"
            >
              <Github className="h-5 w-5" />
            </a>

            <a
              href={PROFILE.linkedinUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`LinkedIn (${PROFILE.linkedinLabel})`}
              title={`LinkedIn: ${PROFILE.linkedinLabel}`}
              className="inline-flex h-11 w-11 items-center justify-center rounded-xl border border-slate-700/80 bg-slate-900/70 text-slate-300 transition-all duration-200 hover:-translate-y-0.5 hover:border-cyan-400/70 hover:text-cyan-300 hover:shadow-[0_0_18px_rgba(6,182,212,0.25)]"
            >
              <Linkedin className="h-5 w-5" />
            </a>

            <a
              href={`mailto:${PROFILE.email}`}
              aria-label={`Email (${PROFILE.email})`}
              title={`Email: ${PROFILE.email}`}
              className="inline-flex h-11 w-11 items-center justify-center rounded-xl border border-slate-700/80 bg-slate-900/70 text-slate-300 transition-all duration-200 hover:-translate-y-0.5 hover:border-cyan-400/70 hover:text-cyan-300 hover:shadow-[0_0_18px_rgba(6,182,212,0.25)]"
            >
              <Mail className="h-5 w-5" />
            </a>
          </div>
        </div>

        {/* Right Content — Hexagon-Framed Portrait */}
        <div className="lg:col-span-5 flex justify-center lg:justify-end hero-enter hero-delay-2">
          <div className="relative animate-gentle-float">
            {/* Soft cyan radial aura behind hexagon */}
            <div
              aria-hidden="true"
              className="absolute -inset-6 rounded-full bg-cyan-500/20 blur-3xl animate-gentle-glow"
            />

            {/* Outer glowing cyan hexagon ring */}
            <div className="relative flex h-[320px] w-[300px] sm:h-[385px] sm:w-[355px] items-center justify-center p-[3px] hexagon-clip bg-gradient-to-br from-cyan-300 via-cyan-500 to-sky-700 shadow-[0_0_50px_rgba(6,182,212,0.35)]">
              {/* Inner navy separator ring */}
              <div className="relative h-full w-full p-[5px] hexagon-clip bg-[#0b1120]">
                {/* Portrait image with uncropped facial framing */}
                <div className="relative h-full w-full overflow-hidden hexagon-clip bg-[#0f172a]">
                  <img
                    src={PROFILE.portraitSrc}
                    alt={`${PROFILE.fullName} portrait`}
                    className="h-full w-full object-cover object-top"
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
