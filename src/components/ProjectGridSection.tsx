import { ArrowUpRight, Search, X } from 'lucide-react';
import { useMemo, useState } from 'react';
import {
  filterAndSortProjects,
  ProjectCategory,
  ProjectItem,
  SortOrder,
} from '../utils/portfolioLogic';

interface ProjectGridSectionProps {
  projects: ProjectItem[];
  onSelectProject: (project: ProjectItem) => void;
}

const CATEGORIES: ProjectCategory[] = [
  'Semua',
  'Produk Web',
  'Aplikasi Mobile',
  'Sistem Desain',
  'Identitas Visual',
];

export function ProjectGridSection({
  projects,
  onSelectProject,
}: ProjectGridSectionProps) {
  const [selectedCategory, setSelectedCategory] =
    useState<ProjectCategory>('Semua');
  const [searchQuery, setSearchQuery] = useState('');
  const [sortOrder, setSortOrder] = useState<SortOrder>('featured');
  const [brokenImages, setBrokenImages] = useState<Record<string, boolean>>({});

  const visibleProjects = useMemo(
    () =>
      filterAndSortProjects(projects, selectedCategory, searchQuery, sortOrder),
    [projects, selectedCategory, searchQuery, sortOrder]
  );

  const handleResetFilters = () => {
    setSelectedCategory('Semua');
    setSearchQuery('');
    setSortOrder('featured');
  };

  return (
    <>
      {/* Subtle Animated Marquee Section Divider */}
      <div
        aria-hidden="true"
        className="overflow-hidden border-y border-zinc-200 bg-white py-3.5 text-xs font-medium tracking-wide text-zinc-500 dark:border-zinc-800 dark:bg-[#0B0B0E] dark:text-zinc-400"
      >
        <div className="animate-marquee select-none whitespace-nowrap">
          <span className="pr-8">
            karya pilihan · studi kasus · sistem desain · arsitektur frontend ·
            arah kreatif · produk digital ·
          </span>
          <span className="pr-8">
            karya pilihan · studi kasus · sistem desain · arsitektur frontend ·
            arah kreatif · produk digital ·
          </span>
          <span className="pr-8">
            karya pilihan · studi kasus · sistem desain · arsitektur frontend ·
            arah kreatif · produk digital ·
          </span>
          <span className="pr-8">
            karya pilihan · studi kasus · sistem desain · arsitektur frontend ·
            arah kreatif · produk digital ·
          </span>
        </div>
      </div>

      <section
        id="karya"
        className="mx-auto max-w-[1200px] px-6 py-16 md:py-24"
      >
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="text-xs font-medium text-zinc-500 dark:text-zinc-400">
              Arsip & Studi Kasus
            </p>
            <h2 className="font-display mt-2 text-3xl font-semibold tracking-tight text-zinc-950 md:text-4xl dark:text-zinc-50">
              Karya Pilihan
            </h2>
          </div>

          <p className="max-w-md text-sm leading-relaxed text-zinc-600 dark:text-zinc-400">
            Pilih proyek untuk membaca tantangan, solusi teknis, dan dampak
            terukur dari setiap implementasi.
          </p>
        </div>

        {/* Interactive Filter Bar, Search & Sort */}
        <div className="mt-8 flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
          <div
            role="tablist"
            aria-label="Filter kategori proyek"
            className="flex flex-wrap items-center gap-1 rounded-xl bg-zinc-100 p-1 dark:bg-zinc-900"
          >
            {CATEGORIES.map((category) => {
              const active = selectedCategory === category;
              return (
                <button
                  key={category}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setSelectedCategory(category)}
                  className={`min-h-[38px] rounded-lg px-3.5 py-1.5 text-xs font-medium whitespace-nowrap shrink-0 transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent)] ${
                    active
                      ? 'bg-white text-zinc-950 shadow-sm dark:bg-zinc-800 dark:text-zinc-50'
                      : 'text-zinc-600 hover:text-zinc-950 dark:text-zinc-400 dark:hover:text-zinc-100'
                  }`}
                >
                  {category}
                </button>
              );
            })}
          </div>

          <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
            <div className="relative">
              <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-zinc-400" />
              <label htmlFor="project-search" className="sr-only">
                Cari proyek
              </label>
              <input
                id="project-search"
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Cari proyek atau klien..."
                className="min-h-[40px] w-full rounded-lg border border-zinc-200 bg-white py-2 pl-9 pr-8 text-sm text-zinc-900 placeholder:text-zinc-400 focus:border-[var(--accent)] focus:outline-none sm:w-56 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-100 dark:placeholder:text-zinc-500"
              />
              {searchQuery && (
                <button
                  type="button"
                  aria-label="Hapus pencarian"
                  onClick={() => setSearchQuery('')}
                  className="absolute right-2 top-1/2 -translate-y-1/2 rounded p-1 text-zinc-400 hover:text-zinc-700 dark:hover:text-zinc-200"
                >
                  <X className="h-3.5 w-3.5" />
                </button>
              )}
            </div>

            <div>
              <label htmlFor="project-sort" className="sr-only">
                Urutkan proyek
              </label>
              <select
                id="project-sort"
                value={sortOrder}
                onChange={(e) => setSortOrder(e.target.value as SortOrder)}
                className="min-h-[40px] w-full rounded-lg border border-zinc-200 bg-white px-3 py-2 text-sm text-zinc-800 focus:border-[var(--accent)] focus:outline-none sm:w-auto dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-200"
              >
                <option value="featured">Unggulan</option>
                <option value="newest">Terbaru</option>
                <option value="oldest">Terlama</option>
              </select>
            </div>
          </div>
        </div>

        {/* Bento Project Grid */}
        {visibleProjects.length === 0 ? (
          <div className="mt-10 flex flex-col items-center justify-center rounded-2xl border border-zinc-200 bg-white px-6 py-16 text-center dark:border-zinc-800 dark:bg-[#0F0F12]">
            <p className="font-display text-lg font-semibold text-zinc-900 dark:text-zinc-100">
              Tidak ada proyek yang cocok
            </p>
            <p className="mt-2 max-w-md text-sm text-zinc-600 dark:text-zinc-400">
              Coba ubah kata kunci pencarian atau pilih kategori lain untuk
              melihat seluruh karya.
            </p>
            <button
              type="button"
              onClick={handleResetFilters}
              className="mt-5 inline-flex min-h-[40px] items-center rounded-lg bg-[var(--accent)] px-4 py-2 text-xs font-semibold text-white transition-colors hover:bg-[var(--accent-hover)]"
            >
              Reset Filter
            </button>
          </div>
        ) : (
          <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {visibleProjects.map((project, index) => {
              const isFeatured =
                index === 0 &&
                project.featured &&
                selectedCategory === 'Semua' &&
                !searchQuery &&
                visibleProjects.length >= 2;
              const isBroken = brokenImages[project.id];

              return (
                <article
                  key={project.id}
                  className={`group flex flex-col overflow-hidden rounded-2xl border border-zinc-200 bg-white transition-colors duration-150 hover:border-zinc-300 dark:border-zinc-800 dark:bg-[#0F0F12] dark:hover:border-zinc-700 ${
                    isFeatured ? 'md:col-span-2 lg:col-span-2' : 'lg:col-span-1'
                  }`}
                >
                  <button
                    type="button"
                    onClick={() => onSelectProject(project)}
                    aria-label={`Buka studi kasus ${project.title}`}
                    className="flex h-full w-full flex-col text-left focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-[var(--accent)]"
                  >
                    <div className="relative aspect-[4/3] w-full overflow-hidden bg-zinc-100 lg:aspect-auto lg:h-[340px] dark:bg-zinc-900">
                      {!isBroken && project.imageUrl ? (
                        <img
                          src={project.imageUrl}
                          alt={project.title}
                          referrerPolicy="no-referrer"
                          onError={() =>
                            setBrokenImages((prev) => ({
                              ...prev,
                              [project.id]: true,
                            }))
                          }
                          className="h-full w-full object-cover transition-transform duration-300 ease-out group-hover:scale-[1.02]"
                        />
                      ) : (
                        <div className="flex h-full w-full flex-col justify-between bg-zinc-900 p-6 text-zinc-100">
                          <span className="font-mono text-xs text-zinc-400">
                            {project.year}
                          </span>
                          <span className="font-display text-xl font-semibold">
                            {project.title}
                          </span>
                        </div>
                      )}
                    </div>

                    <div className="flex flex-1 flex-col justify-between p-6">
                      <div>
                        <div className="flex items-center gap-2 text-xs text-zinc-500 dark:text-zinc-400">
                          <span>{project.category}</span>
                          <span aria-hidden="true">·</span>
                          <span>{project.client}</span>
                          <span aria-hidden="true">·</span>
                          <span className="font-mono tabular-nums">
                            {project.year}
                          </span>
                        </div>

                        <div className="mt-2.5 flex items-start justify-between gap-4">
                          <h3 className="font-display text-xl font-semibold tracking-tight text-zinc-950 dark:text-zinc-50">
                            {project.title}
                          </h3>
                          <ArrowUpRight className="mt-1 h-4 w-4 shrink-0 text-zinc-400 transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[var(--accent)]" />
                        </div>

                        <p className="mt-2.5 text-sm leading-relaxed text-zinc-600 dark:text-zinc-400">
                          {project.summary}
                        </p>
                      </div>

                      {project.metrics.length > 0 && (
                        <div className="mt-5 flex flex-wrap items-center gap-x-6 gap-y-2 border-t border-zinc-100 pt-4 text-xs dark:border-zinc-800/80">
                          {project.metrics.slice(0, 2).map((metric) => (
                            <div
                              key={metric.label}
                              className="flex items-baseline gap-1.5"
                            >
                              <span className="font-mono font-semibold tabular-nums text-zinc-950 dark:text-zinc-100">
                                {metric.value}
                              </span>
                              <span className="text-zinc-500 dark:text-zinc-400">
                                {metric.label}
                              </span>
                            </div>
                          ))}
                        </div>
                      )}
                    </div>
                  </button>
                </article>
              );
            })}
          </div>
        )}
      </section>
    </>
  );
}
