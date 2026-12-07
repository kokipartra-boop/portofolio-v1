export type ProjectCategory =
  | 'Semua'
  | 'Produk Web'
  | 'Aplikasi Mobile'
  | 'Sistem Desain'
  | 'Identitas Visual';

export type AccentPreset = 'cobalt' | 'cinnabar' | 'amber' | 'emerald';
export type ThemeMode = 'light' | 'dark';
export type PersonaPresetId = 'designer' | 'engineer' | 'director';
export type SortOrder = 'newest' | 'oldest' | 'featured';

export interface ProjectMetric {
  label: string;
  value: string;
}

export interface ProjectItem {
  id: string;
  title: string;
  client: string;
  category: Exclude<ProjectCategory, 'Semua'>;
  year: number;
  featured: boolean;
  summary: string;
  challenge: string;
  solution: string;
  deliverables: string[];
  metrics: ProjectMetric[];
  imageUrl: string;
  liveUrl?: string;
}

export interface ServiceCapability {
  id: string;
  index: string;
  title: string;
  summary: string;
  deliverables: string[];
  timeline: string;
  baseCostMillion: number;
  baseWeeks: number;
}

export interface ExperienceItem {
  id: string;
  tab: 'pengalaman' | 'pendidikan' | 'penghargaan';
  period: string;
  title: string;
  organization: string;
  location: string;
  description: string;
}

export interface TestimonialItem {
  id: string;
  quote: string;
  author: string;
  role: string;
  organization: string;
  outcome: string;
}

export interface HeroStat {
  value: string;
  label: string;
  context: string;
}

export interface PortfolioConfig {
  personaId: PersonaPresetId;
  brandName: string;
  roleKicker: string;
  location: string;
  heroHeadline: string;
  heroLead: string;
  primaryCtaLabel: string;
  aboutHeadline: string;
  aboutBio: string;
  contactEmail: string;
  availabilityText: string;
  theme: ThemeMode;
  accent: AccentPreset;
  heroImageUrl: string;
  stats: HeroStat[];
  projects: ProjectItem[];
}

export interface ScopeEstimateInput {
  selectedServiceIds: string[];
  complexity: 'ringan' | 'menengah' | 'kompleks';
  urgency: 'standar' | 'dipercepat';
}

export interface ScopeEstimateResult {
  minBudgetMillion: number;
  maxBudgetMillion: number;
  minWeeks: number;
  maxWeeks: number;
  selectedCount: number;
}

export interface ContactFormInput {
  name: string;
  email: string;
  projectType: string;
  budgetRange: string;
  message: string;
}

export interface ContactValidationResult {
  valid: boolean;
  errors: Partial<Record<keyof ContactFormInput, string>>;
}

export function filterAndSortProjects(
  projects: ProjectItem[],
  category: ProjectCategory,
  searchQuery: string,
  sortOrder: SortOrder = 'featured'
): ProjectItem[] {
  const normalizedQuery = searchQuery.trim().toLowerCase();

  const filtered = projects.filter((project) => {
    const matchesCategory =
      category === 'Semua' || project.category === category;

    if (!matchesCategory) {
      return false;
    }

    if (!normalizedQuery) {
      return true;
    }

    const haystack = [
      project.title,
      project.client,
      project.category,
      project.summary,
      ...project.deliverables,
    ]
      .join(' ')
      .toLowerCase();

    return haystack.includes(normalizedQuery);
  });

  return [...filtered].sort((a, b) => {
    if (sortOrder === 'newest') {
      return b.year - a.year;
    }
    if (sortOrder === 'oldest') {
      return a.year - b.year;
    }
    if (a.featured !== b.featured) {
      return a.featured ? -1 : 1;
    }
    return b.year - a.year;
  });
}

export function calculateProjectScopeEstimate(
  input: ScopeEstimateInput,
  services: ServiceCapability[]
): ScopeEstimateResult {
  const chosen = services.filter((s) =>
    input.selectedServiceIds.includes(s.id)
  );

  if (chosen.length === 0) {
    return {
      minBudgetMillion: 0,
      maxBudgetMillion: 0,
      minWeeks: 0,
      maxWeeks: 0,
      selectedCount: 0,
    };
  }

  const baseCost = chosen.reduce((sum, item) => sum + item.baseCostMillion, 0);
  const baseWeeks = chosen.reduce((sum, item) => sum + item.baseWeeks, 0);

  const complexityMultiplier =
    input.complexity === 'ringan'
      ? 0.85
      : input.complexity === 'kompleks'
        ? 1.45
        : 1.0;

  const urgencyCostMultiplier = input.urgency === 'dipercepat' ? 1.25 : 1.0;
  const urgencyTimeMultiplier = input.urgency === 'dipercepat' ? 0.75 : 1.0;

  const rawMinCost = baseCost * complexityMultiplier * urgencyCostMultiplier;
  const rawMaxCost = rawMinCost * 1.3;

  const parallelDiscount = chosen.length > 1 ? 0.82 : 1.0;
  const rawMinWeeks =
    baseWeeks * complexityMultiplier * urgencyTimeMultiplier * parallelDiscount;

  return {
    minBudgetMillion: Math.max(5, Math.round(rawMinCost)),
    maxBudgetMillion: Math.max(8, Math.round(rawMaxCost)),
    minWeeks: Math.max(1, Math.round(rawMinWeeks)),
    maxWeeks: Math.max(2, Math.ceil(rawMinWeeks * 1.35)),
    selectedCount: chosen.length,
  };
}

export function formatRupiahMillion(million: number): string {
  if (million <= 0) {
    return 'Rp 0';
  }
  return `Rp ${million.toLocaleString('id-ID')} jt`;
}

export function validateContactForm(
  input: ContactFormInput
): ContactValidationResult {
  const errors: Partial<Record<keyof ContactFormInput, string>> = {};

  if (!input.name.trim() || input.name.trim().length < 2) {
    errors.name = 'Masukkan nama lengkap minimal 2 karakter.';
  }

  const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!input.email.trim() || !emailPattern.test(input.email.trim())) {
    errors.email = 'Masukkan alamat email yang valid.';
  }

  if (!input.projectType.trim()) {
    errors.projectType = 'Pilih jenis proyek yang dibutuhkan.';
  }

  if (!input.message.trim() || input.message.trim().length < 15) {
    errors.message =
      'Ceritakan ringkas kebutuhan proyek Anda (minimal 15 karakter).';
  }

  return {
    valid: Object.keys(errors).length === 0,
    errors,
  };
}

export function mergePortfolioConfig(
  saved: Partial<PortfolioConfig> | null | undefined,
  defaults: PortfolioConfig
): PortfolioConfig {
  if (!saved || typeof saved !== 'object') {
    return defaults;
  }

  return {
    ...defaults,
    ...saved,
    stats:
      Array.isArray(saved.stats) && saved.stats.length > 0
        ? saved.stats
        : defaults.stats,
    projects:
      Array.isArray(saved.projects) && saved.projects.length > 0
        ? saved.projects
        : defaults.projects,
  };
}

export function buildExportPayload(config: PortfolioConfig): string {
  return JSON.stringify(config, null, 2);
}
