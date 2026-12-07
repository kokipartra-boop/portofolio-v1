/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useEffect, useState } from 'react';
import { AboutAndTestimonialsSection } from './components/AboutAndTestimonialsSection';
import { CaseStudyModal } from './components/CaseStudyModal';
import { ContactSection } from './components/ContactSection';
import { HeroSection } from './components/HeroSection';
import { Navbar } from './components/Navbar';
import { ProjectGridSection } from './components/ProjectGridSection';
import { ServicesAndEstimatorSection } from './components/ServicesAndEstimatorSection';
import { TemplateCustomizerDrawer } from './components/TemplateCustomizerDrawer';
import {
  DEFAULT_EXPERIENCE,
  DEFAULT_SERVICES,
  DEFAULT_TESTIMONIALS,
  PERSONA_PRESETS,
} from './data/portfolioPresets';
import {
  mergePortfolioConfig,
  PersonaPresetId,
  PortfolioConfig,
  ProjectItem,
} from './utils/portfolioLogic';

const STORAGE_KEY = 'portfolio_template_config_v1';

function loadInitialConfig(): PortfolioConfig {
  const defaults = PERSONA_PRESETS.designer;
  if (typeof window === 'undefined') {
    return defaults;
  }
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) {
      return defaults;
    }
    const parsed = JSON.parse(raw) as Partial<PortfolioConfig>;
    return mergePortfolioConfig(parsed, defaults);
  } catch {
    return defaults;
  }
}

export default function App() {
  const [config, setConfig] = useState<PortfolioConfig>(loadInitialConfig);
  const [activeProject, setActiveProject] = useState<ProjectItem | null>(null);
  const [customizerOpen, setCustomizerOpen] = useState(false);
  const [prefilledScope, setPrefilledScope] = useState<{
    projectType: string;
    budgetRange: string;
    messageHint: string;
    timestamp: number;
  } | null>(null);

  useEffect(() => {
    const root = document.documentElement;
    root.classList.toggle('dark', config.theme === 'dark');
    root.setAttribute('data-accent', config.accent);
    document.title = `${config.brandName} — Portofolio`;

    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(config));
    } catch {
      // Ignore storage quota errors
    }
  }, [config]);

  const scrollToContact = () => {
    const el = document.getElementById('kontak');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleApplyEstimate = (summary: {
    projectType: string;
    budgetRange: string;
    messageHint: string;
  }) => {
    setPrefilledScope({
      ...summary,
      timestamp: Date.now(),
    });
    scrollToContact();
  };

  const handleInquireSimilar = (projectTitle: string) => {
    setActiveProject(null);
    setPrefilledScope({
      projectType: `Proyek serupa dengan ${projectTitle}`,
      budgetRange: 'Rp 25 jt – Rp 45 jt',
      messageHint: `Halo, saya tertarik membahas proyek dengan pendekatan serupa studi kasus "${projectTitle}".`,
      timestamp: Date.now(),
    });
    scrollToContact();
  };

  const handleApplyPreset = (presetId: PersonaPresetId) => {
    const nextPreset = PERSONA_PRESETS[presetId];
    setConfig(nextPreset);
  };

  const handleResetDefaults = () => {
    try {
      window.localStorage.removeItem(STORAGE_KEY);
    } catch {
      // Ignore storage errors
    }
    setConfig(PERSONA_PRESETS.designer);
  };

  return (
    <div className="min-h-screen bg-[#FAFAFA] text-[#111113] dark:bg-[#050505] dark:text-[#F4F4F5]">
      <Navbar
        brandName={config.brandName}
        onStartProject={scrollToContact}
      />

      <main>
        <HeroSection
          location={config.location}
          roleKicker={config.roleKicker}
          heroHeadline={config.heroHeadline}
          heroLead={config.heroLead}
          primaryCtaLabel={config.primaryCtaLabel}
          availabilityText={config.availabilityText}
          heroImageUrl={config.heroImageUrl}
          brandName={config.brandName}
          stats={config.stats}
          theme={config.theme}
          onToggleTheme={() =>
            setConfig((prev) => ({
              ...prev,
              theme: prev.theme === 'light' ? 'dark' : 'light',
            }))
          }
          onOpenCustomizer={() => setCustomizerOpen(true)}
        />

        <ProjectGridSection
          projects={config.projects}
          onSelectProject={setActiveProject}
        />

        <ServicesAndEstimatorSection
          services={DEFAULT_SERVICES}
          onApplyEstimate={handleApplyEstimate}
        />

        <AboutAndTestimonialsSection
          aboutHeadline={config.aboutHeadline}
          aboutBio={config.aboutBio}
          experiences={DEFAULT_EXPERIENCE}
          testimonials={DEFAULT_TESTIMONIALS}
        />

        <ContactSection
          contactEmail={config.contactEmail}
          location={config.location}
          prefilledScope={prefilledScope}
        />
      </main>

      <footer className="border-t border-zinc-200 bg-[#FAFAFA] py-10 text-xs text-zinc-500 dark:border-zinc-800 dark:bg-[#050505] dark:text-zinc-400">
        <div className="mx-auto flex max-w-[1200px] flex-col items-start justify-between gap-4 px-6 sm:flex-row sm:items-center">
          <div className="flex flex-wrap items-center gap-2">
            <span className="font-display font-semibold text-zinc-900 dark:text-zinc-100">
              {config.brandName}
            </span>
            <span aria-hidden="true">·</span>
            <span>© {new Date().getFullYear()} Seluruh hak cipta dilindungi</span>
          </div>

          <div className="flex flex-wrap items-center gap-5">
            <a
              href="#karya"
              className="hover:text-zinc-900 dark:hover:text-zinc-100"
            >
              Karya
            </a>
            <a
              href="#layanan"
              className="hover:text-zinc-900 dark:hover:text-zinc-100"
            >
              Layanan
            </a>
            <a
              href="#tentang"
              className="hover:text-zinc-900 dark:hover:text-zinc-100"
            >
              Tentang
            </a>
            <button
              type="button"
              onClick={() => setCustomizerOpen(true)}
              className="font-medium text-[var(--accent)] hover:underline"
            >
              Sesuaikan Template
            </button>
          </div>
        </div>
      </footer>

      <CaseStudyModal
        project={activeProject}
        allProjects={config.projects}
        onClose={() => setActiveProject(null)}
        onSelectProject={setActiveProject}
        onInquireSimilar={handleInquireSimilar}
      />

      <TemplateCustomizerDrawer
        open={customizerOpen}
        config={config}
        onClose={() => setCustomizerOpen(false)}
        onUpdateConfig={setConfig}
        onApplyPreset={handleApplyPreset}
        onResetDefaults={handleResetDefaults}
      />
    </div>
  );
}
