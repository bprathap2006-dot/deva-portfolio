import { useState } from 'react';
import {
  Code2,
  GraduationCap,
  Award,
  Globe,
  Wrench,
  Layers,
  BarChart3,
  MapPin,
  Calendar,
  ArrowUpRight,
} from 'lucide-react';
import { ACTIVITIES, EDUCATION, PROFILE, SKILL_CATEGORIES } from '../data/portfolioData';
import RevealOnScroll from './RevealOnScroll';

const TABS = [
  { id: 'skills', label: 'Skills', icon: Code2 },
  { id: 'education', label: 'Education', icon: GraduationCap },
  { id: 'activities', label: 'Activities', icon: Award },
];

const SKILL_ICON_MAP = {
  programming: Code2,
  web: Globe,
  tools: Wrench,
  concepts: Layers,
  additional: BarChart3,
};

export default function AboutSection({ onSelectActivity }) {
  const [activeTab, setActiveTab] = useState('skills');

  return (
    <section id="about" className="relative z-10 py-20 sm:py-24">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <RevealOnScroll>
          <div className="text-center max-w-3xl mx-auto">
            <p className="text-sm font-semibold uppercase tracking-[0.18em] text-cyan-400">
              About Me
            </p>
            <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-white sm:text-4xl">
              Background &amp; Capabilities
            </h2>
            <p className="mt-4 text-base leading-relaxed text-slate-400">
              {PROFILE.summary}
            </p>
          </div>
        </RevealOnScroll>

        {/* Interactive Toggle Tabs */}
        <RevealOnScroll delay={80}>
          <div className="mt-10 flex justify-center">
            <div
              role="tablist"
              aria-label="About section tabs"
              className="inline-flex flex-wrap justify-center gap-1.5 rounded-2xl border border-slate-700/70 bg-slate-900/80 p-1.5 backdrop-blur-md"
            >
              {TABS.map((tab) => {
                const Icon = tab.icon;
                const isActive = activeTab === tab.id;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    role="tab"
                    id={`tab-${tab.id}`}
                    aria-selected={isActive}
                    aria-controls={`panel-${tab.id}`}
                    onClick={() => setActiveTab(tab.id)}
                    className={`inline-flex items-center gap-2 rounded-xl px-5 py-2.5 text-sm font-semibold transition-all duration-200 cursor-pointer ${
                      isActive
                        ? 'bg-cyan-500 text-slate-950 shadow-[0_0_20px_rgba(6,182,212,0.35)]'
                        : 'text-slate-300 hover:bg-slate-800 hover:text-white'
                    }`}
                  >
                    <Icon className="h-4 w-4" />
                    {tab.label}
                  </button>
                );
              })}
            </div>
          </div>
        </RevealOnScroll>

        {/* Tab Content Panels */}
        <div className="mt-10">
          {/* Tab 1: Technical Skills */}
          {activeTab === 'skills' && (
            <div
              id="panel-skills"
              role="tabpanel"
              aria-labelledby="tab-skills"
              className="tab-panel-enter grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3"
            >
              {SKILL_CATEGORIES.map((category) => {
                const Icon = SKILL_ICON_MAP[category.id] || Code2;
                return (
                  <div
                    key={category.id}
                    className="portfolio-card rounded-2xl p-6"
                  >
                    <div className="flex items-center gap-3">
                      <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-cyan-500/30 bg-cyan-500/10 text-cyan-400">
                        <Icon className="h-5 w-5" />
                      </div>
                      <h3 className="font-display text-lg font-semibold text-white">
                        {category.title}
                      </h3>
                    </div>

                    <div className="mt-5 flex flex-wrap gap-2">
                      {category.items.map((skill) => (
                        <span
                          key={skill}
                          className="rounded-lg border border-slate-700/80 bg-[#0b1120]/70 px-3 py-1.5 text-sm font-medium text-slate-200 transition-colors hover:border-cyan-400/50 hover:text-cyan-200"
                        >
                          {skill}
                        </span>
                      ))}
                    </div>
                  </div>
                );
              })}
            </div>
          )}

          {/* Tab 2: Education */}
          {activeTab === 'education' && (
            <div
              id="panel-education"
              role="tabpanel"
              aria-labelledby="tab-education"
              className="tab-panel-enter mx-auto max-w-3xl"
            >
              <div className="relative space-y-5 border-l-2 border-cyan-500/30 pl-6 sm:pl-8">
                {EDUCATION.map((edu, index) => (
                  <div key={edu.id} className="relative">
                    <span
                      className={`absolute -left-[31px] sm:-left-[39px] top-6 h-3.5 w-3.5 rounded-full border-2 border-[#0b1120] ${
                        index === 0
                          ? 'bg-cyan-400 shadow-[0_0_12px_rgba(34,211,238,0.85)]'
                          : 'bg-slate-500'
                      }`}
                    />
                    <div className="portfolio-card rounded-2xl p-6">
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <span className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-cyan-400">
                          <Calendar className="h-3.5 w-3.5" />
                          {edu.period}
                        </span>
                        <span className="rounded-full border border-cyan-500/30 bg-cyan-500/10 px-3 py-1 text-xs font-semibold text-cyan-300">
                          {edu.score}
                        </span>
                      </div>

                      <h3 className="mt-3 font-display text-lg font-bold text-white sm:text-xl">
                        {edu.degree}
                      </h3>
                      <p className="mt-1.5 flex items-start gap-2 text-sm text-slate-400">
                        <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-slate-500" />
                        <span>{edu.institution}</span>
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Tab 3: Technical Activities */}
          {activeTab === 'activities' && (
            <div
              id="panel-activities"
              role="tabpanel"
              aria-labelledby="tab-activities"
              className="tab-panel-enter grid grid-cols-1 gap-6 md:grid-cols-2"
            >
              {ACTIVITIES.map((activity) => (
                <button
                  key={activity.id}
                  type="button"
                  onClick={() => onSelectActivity(activity)}
                  className="portfolio-card group flex h-full flex-col rounded-2xl p-6 text-left cursor-pointer"
                >
                  <div className="flex w-full items-start justify-between gap-3">
                    <span className="rounded-full border border-cyan-500/30 bg-cyan-500/10 px-3 py-1 text-xs font-semibold text-cyan-300">
                      {activity.role}
                    </span>
                    <ArrowUpRight className="h-5 w-5 shrink-0 text-slate-500 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-cyan-400" />
                  </div>

                  <h3 className="mt-4 font-display text-lg font-bold leading-snug text-white group-hover:text-cyan-200 transition-colors">
                    {activity.title}
                  </h3>

                  <p className="mt-2.5 flex-1 text-sm leading-relaxed text-slate-400">
                    {activity.summary}
                  </p>

                  <div className="mt-5 flex items-center justify-between border-t border-slate-700/60 pt-4 text-xs">
                    <span className="flex items-center gap-1.5 text-slate-400">
                      <MapPin className="h-3.5 w-3.5 text-cyan-400" />
                      {activity.venue}
                    </span>
                    <span className="font-semibold text-cyan-400 group-hover:underline">
                      View Details
                    </span>
                  </div>
                </button>
              ))}
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
