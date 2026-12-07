import { ArrowDownRight, Moon, SlidersHorizontal, Sun } from 'lucide-react';
import { useState, type MouseEvent } from 'react';
import { HeroStat, ThemeMode } from '../utils/portfolioLogic';

interface HeroSectionProps {
  location: string;
  roleKicker: string;
  heroHeadline: string;
  heroLead: string;
  primaryCtaLabel: string;
  availabilityText: string;
  heroImageUrl: string;
  brandName: string;
  stats: HeroStat[];
  theme: ThemeMode;
  onToggleTheme: () => void;
  onOpenCustomizer: () => void;
}

export function HeroSection({
  location,
  roleKicker,
  heroHeadline,
  heroLead,
  primaryCtaLabel,
  availabilityText,
  heroImageUrl,
  brandName,
  stats,
  theme,
  onToggleTheme,
  onOpenCustomizer,
}: HeroSectionProps) {
  const [imageError, setImageError] = useState(false);
  const [tilt, setTilt] = useState({ x: 0, y: 0 });

  const handlePointerMove = (e: MouseEvent<HTMLDivElement>) => {
    if (
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches
    ) {
      return;
    }
    const rect = e.currentTarget.getBoundingClientRect();
    const relX = (e.clientX - rect.left) / rect.width - 0.5;
    const relY = (e.clientY - rect.top) / rect.height - 0.5;
    setTilt({
      x: Math.round(relX * 8),
      y: Math.round(relY * 8),
    });
  };

  const resetTilt = () => setTilt({ x: 0, y: 0 });

  return (
    <section
      id="top"
      className="mx-auto max-w-[1200px] px-6 pt-12 pb-16 md:pt-16 md:pb-20"
    >
      {/* Split-Screen Hero */}
      <div className="grid grid-cols-1 items-stretch gap-10 lg:grid-cols-12 lg:gap-12">
        <div className="flex flex-col justify-between lg:col-span-7">
          <div>
            <div className="flex flex-wrap items-center gap-2 text-xs font-medium text-zinc-600 dark:text-zinc-400">
              <span>{location}</span>
              <span aria-hidden="true">·</span>
              <span>{roleKicker}</span>
            </div>

            <h1 className="font-display mt-5 max-w-2xl text-[clamp(2.25rem,4.2vw,3.75rem)] font-semibold leading-[1.08] tracking-tight text-zinc-950 [text-wrap:balance] dark:text-zinc-50">
              {heroHeadline}
            </h1>

            <p className="mt-6 max-w-xl text-base leading-relaxed text-zinc-600 dark:text-zinc-400 md:text-[17px]">
              {heroLead}
            </p>
          </div>

          <div className="mt-10 flex flex-col gap-5">
            <div className="flex flex-wrap items-center gap-3">
              <a
                href="#karya"
                className="inline-flex min-h-[44px] items-center gap-2 rounded-lg bg-[var(--accent)] px-5 py-2.5 text-sm font-semibold text-white whitespace-nowrap shrink-0 transition-colors duration-150 hover:bg-[var(--accent-hover)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent)]"
              >
                <span>{primaryCtaLabel}</span>
                <ArrowDownRight className="h-4 w-4" />
              </a>

              <button
                type="button"
                onClick={onOpenCustomizer}
                className="inline-flex min-h-[44px] items-center gap-2 rounded-lg border border-zinc-300 bg-white px-4 py-2.5 text-sm font-medium text-zinc-900 whitespace-nowrap shrink-0 transition-colors duration-150 hover:bg-zinc-100 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent)] dark:border-zinc-700 dark:bg-zinc-900 dark:text-zinc-100 dark:hover:bg-zinc-800"
              >
                <SlidersHorizontal className="h-4 w-4" />
                <span>Sesuaikan Template</span>
              </button>

              <button
                type="button"
                onClick={onToggleTheme}
                aria-label={
                  theme === 'light'
                    ? 'Aktifkan mode gelap'
                    : 'Aktifkan mode terang'
                }
                className="inline-flex min-h-[44px] items-center gap-2 rounded-lg border border-zinc-300 bg-white px-3.5 py-2.5 text-sm font-medium text-zinc-700 whitespace-nowrap shrink-0 transition-colors duration-150 hover:bg-zinc-100 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent)] dark:border-zinc-700 dark:bg-zinc-900 dark:text-zinc-200 dark:hover:bg-zinc-800"
              >
                {theme === 'light' ? (
                  <>
                    <Moon className="h-4 w-4" />
                    <span>Gelap</span>
                  </>
                ) : (
                  <>
                    <Sun className="h-4 w-4" />
                    <span>Terang</span>
                  </>
                )}
              </button>
            </div>

            <p className="text-xs text-zinc-500 dark:text-zinc-400">
              {availabilityText}
            </p>
          </div>
        </div>

        <div
          onMouseMove={handlePointerMove}
          onMouseLeave={resetTilt}
          className="relative overflow-hidden rounded-2xl border border-zinc-200 bg-zinc-100 lg:col-span-5 dark:border-zinc-800 dark:bg-zinc-900"
        >
          {!imageError ? (
            <img
              src={heroImageUrl}
              alt={`Ruang kerja dan potret kreatif ${brandName}`}
              referrerPolicy="no-referrer"
              onError={() => setImageError(true)}
              style={{
                transform: `scale(1.02) translate3d(${tilt.x}px, ${tilt.y}px, 0)`,
              }}
              className="h-72 w-full object-cover transition-transform duration-200 ease-out sm:h-96 lg:h-full"
            />
          ) : (
            <div className="flex h-72 w-full flex-col justify-end bg-zinc-900 p-8 text-zinc-100 sm:h-96 lg:h-full">
              <span className="font-display text-2xl font-semibold">
                {brandName}
              </span>
              <span className="mt-1 text-sm text-zinc-400">{roleKicker}</span>
            </div>
          )}
        </div>
      </div>

      {/* Full-Width 4-Column Quantitative Proof Strip */}
      <div className="mt-12 grid grid-cols-2 gap-6 border-t border-b border-zinc-200 py-8 lg:grid-cols-4 dark:border-zinc-800">
        {stats.map((stat, idx) => (
          <div
            key={`${stat.label}-${idx}`}
            className="flex flex-col gap-1 lg:border-r lg:border-zinc-200 lg:pr-6 lg:last:border-r-0 dark:lg:border-zinc-800"
          >
            <span className="font-display text-2xl font-semibold tracking-tight tabular-nums text-zinc-950 md:text-3xl dark:text-zinc-50">
              {stat.value}
            </span>
            <span className="text-sm font-medium text-zinc-900 dark:text-zinc-200">
              {stat.label}
            </span>
            <span className="text-xs text-zinc-500 dark:text-zinc-400">
              {stat.context}
            </span>
          </div>
        ))}
      </div>
    </section>
  );
}
