import { useState } from 'react';
import { ExperienceItem, TestimonialItem } from '../utils/portfolioLogic';

interface AboutAndTestimonialsSectionProps {
  aboutHeadline: string;
  aboutBio: string;
  experiences: ExperienceItem[];
  testimonials: TestimonialItem[];
}

type ExperienceTab = 'pengalaman' | 'pendidikan' | 'penghargaan';

const TABS: { id: ExperienceTab; label: string }[] = [
  { id: 'pengalaman', label: 'Pengalaman' },
  { id: 'pendidikan', label: 'Pendidikan' },
  { id: 'penghargaan', label: 'Penghargaan' },
];

export function AboutAndTestimonialsSection({
  aboutHeadline,
  aboutBio,
  experiences,
  testimonials,
}: AboutAndTestimonialsSectionProps) {
  const [activeTab, setActiveTab] = useState<ExperienceTab>('pengalaman');

  const filteredItems = experiences.filter((item) => item.tab === activeTab);

  return (
    <section
      id="tentang"
      className="mx-auto max-w-[1200px] px-6 py-16 md:py-24"
    >
      {/* Editorial Bio & Career Timeline */}
      <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
        <div className="lg:col-span-5">
          <p className="text-xs font-medium text-zinc-500 dark:text-zinc-400">
            Latar Belakang & Pendekatan
          </p>
          <h2 className="font-display mt-2 text-3xl font-semibold leading-tight tracking-tight text-zinc-950 [text-wrap:balance] dark:text-zinc-50">
            {aboutHeadline}
          </h2>
          <p className="mt-5 text-sm leading-relaxed text-zinc-600 md:text-[15px] dark:text-zinc-400">
            {aboutBio}
          </p>
        </div>

        <div className="lg:col-span-7">
          <div
            role="tablist"
            aria-label="Riwayat profesional"
            className="inline-flex items-center gap-1 rounded-xl bg-zinc-100 p-1 dark:bg-zinc-900"
          >
            {TABS.map((tab) => {
              const active = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setActiveTab(tab.id)}
                  className={`min-h-[38px] rounded-lg px-4 py-1.5 text-xs font-medium whitespace-nowrap shrink-0 transition-colors ${
                    active
                      ? 'bg-white text-zinc-950 shadow-sm dark:bg-zinc-800 dark:text-zinc-50'
                      : 'text-zinc-600 hover:text-zinc-950 dark:text-zinc-400 dark:hover:text-zinc-100'
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>

          <div className="mt-6 divide-y divide-zinc-200 border-t border-zinc-200 dark:divide-zinc-800 dark:border-zinc-800">
            {filteredItems.map((item) => (
              <div
                key={item.id}
                className="grid grid-cols-1 gap-2 py-5 sm:grid-cols-12 sm:gap-6"
              >
                <div className="font-mono text-xs tabular-nums text-zinc-500 sm:col-span-3 dark:text-zinc-400">
                  {item.period}
                </div>
                <div className="sm:col-span-9">
                  <h3 className="font-display text-base font-semibold text-zinc-950 dark:text-zinc-100">
                    {item.title}
                  </h3>
                  <div className="mt-1 flex items-center gap-2 text-xs text-zinc-500 dark:text-zinc-400">
                    <span>{item.organization}</span>
                    <span aria-hidden="true">·</span>
                    <span>{item.location}</span>
                  </div>
                  <p className="mt-2.5 text-sm leading-relaxed text-zinc-600 dark:text-zinc-400">
                    {item.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Attributable Client Testimonials */}
      <div className="mt-16 border-t border-zinc-200 pt-14 dark:border-zinc-800">
        <p className="text-xs font-medium text-zinc-500 dark:text-zinc-400">
          Perspektif Mitra Kerja
        </p>
        <div className="mt-6 grid grid-cols-1 gap-8 md:grid-cols-2">
          {testimonials.map((item) => (
            <figure
              key={item.id}
              className="flex flex-col justify-between rounded-2xl border border-zinc-200 bg-white p-7 dark:border-zinc-800 dark:bg-[#0F0F12]"
            >
              <blockquote className="text-sm leading-relaxed text-zinc-700 md:text-[15px] dark:text-zinc-300">
                “{item.quote}”
              </blockquote>

              <figcaption className="mt-6 border-t border-zinc-100 pt-5 dark:border-zinc-800">
                <div className="font-display text-sm font-semibold text-zinc-950 dark:text-zinc-50">
                  {item.author}
                </div>
                <div className="mt-0.5 text-xs text-zinc-500 dark:text-zinc-400">
                  {item.role} · {item.organization}
                </div>
                <div className="mt-2 font-mono text-xs tabular-nums text-[var(--accent)]">
                  {item.outcome}
                </div>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}
