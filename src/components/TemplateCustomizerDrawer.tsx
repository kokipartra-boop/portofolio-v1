import { Check, Copy, Download, Plus, RotateCcw, X } from 'lucide-react';
import { useEffect, useState, type FormEvent } from 'react';
import { GENERATED_IMAGES } from '../data/portfolioPresets';
import {
  AccentPreset,
  buildExportPayload,
  PersonaPresetId,
  PortfolioConfig,
  ProjectCategory,
  ProjectItem,
} from '../utils/portfolioLogic';

interface TemplateCustomizerDrawerProps {
  open: boolean;
  config: PortfolioConfig;
  onClose: () => void;
  onUpdateConfig: (updater: (prev: PortfolioConfig) => PortfolioConfig) => void;
  onApplyPreset: (presetId: PersonaPresetId) => void;
  onResetDefaults: () => void;
}

const ACCENT_OPTIONS: { id: AccentPreset; label: string; swatch: string }[] = [
  { id: 'cobalt', label: 'Kobalt', swatch: '#2563EB' },
  { id: 'cinnabar', label: 'Merah Bata', swatch: '#E11D48' },
  { id: 'amber', label: 'Kuning Amber', swatch: '#B45309' },
  { id: 'emerald', label: 'Zamrud', swatch: '#047857' },
];

const PERSONA_OPTIONS: { id: PersonaPresetId; label: string }[] = [
  { id: 'designer', label: 'Product Designer' },
  { id: 'engineer', label: 'Frontend Engineer' },
  { id: 'director', label: 'Creative Director' },
];

const PROJECT_CATEGORIES: Exclude<ProjectCategory, 'Semua'>[] = [
  'Produk Web',
  'Aplikasi Mobile',
  'Sistem Desain',
  'Identitas Visual',
];

export function TemplateCustomizerDrawer({
  open,
  config,
  onClose,
  onUpdateConfig,
  onApplyPreset,
  onResetDefaults,
}: TemplateCustomizerDrawerProps) {
  const [copiedJson, setCopiedJson] = useState(false);
  const [newTitle, setNewTitle] = useState('');
  const [newClient, setNewClient] = useState('');
  const [newCategory, setNewCategory] =
    useState<Exclude<ProjectCategory, 'Semua'>>('Produk Web');
  const [newSummary, setNewSummary] = useState('');
  const [newMetricValue, setNewMetricValue] = useState('');
  const [projectError, setProjectError] = useState('');

  useEffect(() => {
    if (!open) {
      return;
    }
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [open, onClose]);

  if (!open) {
    return null;
  }

  const handleCopyJson = async () => {
    try {
      await navigator.clipboard.writeText(buildExportPayload(config));
      setCopiedJson(true);
      setTimeout(() => setCopiedJson(false), 2000);
    } catch {
      setCopiedJson(false);
    }
  };

  const handleDownloadJson = () => {
    const blob = new Blob([buildExportPayload(config)], {
      type: 'application/json',
    });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = 'portfolio-template-config.json';
    link.click();
    URL.revokeObjectURL(url);
  };

  const handleAddProject = (e: FormEvent) => {
    e.preventDefault();
    if (!newTitle.trim() || !newClient.trim() || !newSummary.trim()) {
      setProjectError('Isi judul proyek, nama klien, dan ringkasan singkat.');
      return;
    }

    const created: ProjectItem = {
      id: `custom-${Date.now()}`,
      title: newTitle.trim(),
      client: newClient.trim(),
      category: newCategory,
      year: 2026,
      featured: false,
      summary: newSummary.trim(),
      challenge:
        'Proyek kustom yang ditambahkan melalui editor template portofolio.',
      solution:
        'Dirancang dan dikembangkan sesuai kebutuhan spesifik klien dengan perhatian pada performa dan kejelasan visual.',
      deliverables: [newCategory, 'Desain & Implementasi'],
      metrics: newMetricValue.trim()
        ? [{ label: 'Dampak Utama', value: newMetricValue.trim() }]
        : [],
      imageUrl: GENERATED_IMAGES.designSystem,
    };

    onUpdateConfig((prev) => ({
      ...prev,
      projects: [created, ...prev.projects],
    }));

    setNewTitle('');
    setNewClient('');
    setNewSummary('');
    setNewMetricValue('');
    setProjectError('');
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="customizer-title"
      className="fixed inset-0 z-50 flex justify-end bg-black/65"
      onClick={onClose}
    >
      <aside
        className="flex h-full w-full max-w-md flex-col border-l border-zinc-200 bg-white text-zinc-900 shadow-2xl dark:border-zinc-800 dark:bg-[#0B0B0E] dark:text-zinc-100"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between border-b border-zinc-200 px-6 py-4 dark:border-zinc-800">
          <div>
            <h2
              id="customizer-title"
              className="font-display text-lg font-semibold text-zinc-950 dark:text-zinc-50"
            >
              Sesuaikan Template
            </h2>
            <p className="text-xs text-zinc-500 dark:text-zinc-400">
              Ubah profil, tema, dan karya secara langsung.
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Tutup panel penyesuaian"
            className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-zinc-200 text-zinc-700 hover:bg-zinc-100 dark:border-zinc-800 dark:text-zinc-300 dark:hover:bg-zinc-900"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <div className="flex-1 space-y-7 overflow-y-auto px-6 py-6">
          {/* Preset Persona */}
          <div>
            <span className="block text-xs font-medium text-zinc-700 dark:text-zinc-300">
              Preset Profesi
            </span>
            <div className="mt-2 grid grid-cols-3 gap-1.5 rounded-xl bg-zinc-100 p-1 dark:bg-zinc-900">
              {PERSONA_OPTIONS.map((preset) => {
                const active = config.personaId === preset.id;
                return (
                  <button
                    key={preset.id}
                    type="button"
                    onClick={() => onApplyPreset(preset.id)}
                    className={`rounded-lg px-2 py-2 text-[11px] font-medium transition-colors ${
                      active
                        ? 'bg-white text-zinc-950 shadow-sm dark:bg-zinc-800 dark:text-zinc-50'
                        : 'text-zinc-600 hover:text-zinc-950 dark:text-zinc-400 dark:hover:text-zinc-100'
                    }`}
                  >
                    {preset.label}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Theme & Accent */}
          <div className="grid grid-cols-1 gap-5">
            <div>
              <span className="block text-xs font-medium text-zinc-700 dark:text-zinc-300">
                Mode Tampilan
              </span>
              <div className="mt-2 grid grid-cols-2 gap-2">
                {(['light', 'dark'] as const).map((mode) => (
                  <button
                    key={mode}
                    type="button"
                    onClick={() =>
                      onUpdateConfig((prev) => ({ ...prev, theme: mode }))
                    }
                    className={`min-h-[40px] rounded-lg border px-3 py-2 text-xs font-medium capitalize transition-colors ${
                      config.theme === mode
                        ? 'border-[var(--accent)] bg-[var(--accent-soft)] text-zinc-950 dark:text-zinc-50'
                        : 'border-zinc-200 bg-white text-zinc-700 hover:bg-zinc-50 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-300'
                    }`}
                  >
                    {mode === 'light' ? 'Terang' : 'Gelap'}
                  </button>
                ))}
              </div>
            </div>

            <div>
              <span className="block text-xs font-medium text-zinc-700 dark:text-zinc-300">
                Warna Aksen
              </span>
              <div className="mt-2 grid grid-cols-2 gap-2">
                {ACCENT_OPTIONS.map((opt) => (
                  <button
                    key={opt.id}
                    type="button"
                    onClick={() =>
                      onUpdateConfig((prev) => ({ ...prev, accent: opt.id }))
                    }
                    className={`flex min-h-[40px] items-center gap-2.5 rounded-lg border px-3 py-2 text-xs font-medium transition-colors ${
                      config.accent === opt.id
                        ? 'border-[var(--accent)] bg-[var(--accent-soft)] text-zinc-950 dark:text-zinc-50'
                        : 'border-zinc-200 bg-white text-zinc-700 hover:bg-zinc-50 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-300'
                    }`}
                  >
                    <span
                      className="h-3.5 w-3.5 rounded-full shrink-0"
                      style={{ backgroundColor: opt.swatch }}
                    />
                    <span>{opt.label}</span>
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Identity Fields */}
          <div className="space-y-4 border-t border-zinc-200 pt-5 dark:border-zinc-800">
            <h3 className="font-display text-sm font-semibold text-zinc-950 dark:text-zinc-100">
              Identitas & Teks Utama
            </h3>

            <div>
              <label
                htmlFor="custom-brand-name"
                className="block text-xs font-medium text-zinc-600 dark:text-zinc-400"
              >
                Nama Lengkap / Studio
              </label>
              <input
                id="custom-brand-name"
                type="text"
                value={config.brandName}
                onChange={(e) =>
                  onUpdateConfig((prev) => ({
                    ...prev,
                    brandName: e.target.value,
                  }))
                }
                className="mt-1 min-h-[40px] w-full rounded-lg border border-zinc-200 bg-white px-3 py-2 text-sm text-zinc-900 focus:border-[var(--accent)] focus:outline-none dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-100"
              />
            </div>

            <div>
              <label
                htmlFor="custom-role"
                className="block text-xs font-medium text-zinc-600 dark:text-zinc-400"
              >
                Peran / Spesialisasi
              </label>
              <input
                id="custom-role"
                type="text"
                value={config.roleKicker}
                onChange={(e) =>
                  onUpdateConfig((prev) => ({
                    ...prev,
                    roleKicker: e.target.value,
                  }))
                }
                className="mt-1 min-h-[40px] w-full rounded-lg border border-zinc-200 bg-white px-3 py-2 text-sm text-zinc-900 focus:border-[var(--accent)] focus:outline-none dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-100"
              />
            </div>

            <div>
              <label
                htmlFor="custom-headline"
                className="block text-xs font-medium text-zinc-600 dark:text-zinc-400"
              >
                Headline Hero
              </label>
              <textarea
                id="custom-headline"
                rows={2}
                value={config.heroHeadline}
                onChange={(e) =>
                  onUpdateConfig((prev) => ({
                    ...prev,
                    heroHeadline: e.target.value,
                  }))
                }
                className="mt-1 w-full rounded-lg border border-zinc-200 bg-white px-3 py-2 text-sm text-zinc-900 focus:border-[var(--accent)] focus:outline-none dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-100"
              />
            </div>

            <div>
              <label
                htmlFor="custom-email"
                className="block text-xs font-medium text-zinc-600 dark:text-zinc-400"
              >
                Email Kontak
              </label>
              <input
                id="custom-email"
                type="email"
                value={config.contactEmail}
                onChange={(e) =>
                  onUpdateConfig((prev) => ({
                    ...prev,
                    contactEmail: e.target.value,
                  }))
                }
                className="mt-1 min-h-[40px] w-full rounded-lg border border-zinc-200 bg-white px-3 py-2 text-sm text-zinc-900 focus:border-[var(--accent)] focus:outline-none dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-100"
              />
            </div>
          </div>

          {/* Add New Project */}
          <form
            onSubmit={handleAddProject}
            className="space-y-3 border-t border-zinc-200 pt-5 dark:border-zinc-800"
          >
            <h3 className="font-display text-sm font-semibold text-zinc-950 dark:text-zinc-100">
              Tambah Proyek Baru
            </h3>

            <input
              type="text"
              aria-label="Judul proyek baru"
              value={newTitle}
              onChange={(e) => setNewTitle(e.target.value)}
              placeholder="Judul proyek (mis. Sistem Kasir Ritel)"
              className="min-h-[40px] w-full rounded-lg border border-zinc-200 bg-white px-3 py-2 text-sm text-zinc-900 placeholder:text-zinc-400 focus:border-[var(--accent)] focus:outline-none dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-100"
            />

            <div className="grid grid-cols-2 gap-2">
              <input
                type="text"
                aria-label="Nama klien proyek baru"
                value={newClient}
                onChange={(e) => setNewClient(e.target.value)}
                placeholder="Nama klien"
                className="min-h-[40px] w-full rounded-lg border border-zinc-200 bg-white px-3 py-2 text-sm text-zinc-900 placeholder:text-zinc-400 focus:border-[var(--accent)] focus:outline-none dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-100"
              />
              <select
                aria-label="Kategori proyek baru"
                value={newCategory}
                onChange={(e) =>
                  setNewCategory(
                    e.target.value as Exclude<ProjectCategory, 'Semua'>
                  )
                }
                className="min-h-[40px] w-full rounded-lg border border-zinc-200 bg-white px-2.5 py-2 text-xs text-zinc-900 focus:border-[var(--accent)] focus:outline-none dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-100"
              >
                {PROJECT_CATEGORIES.map((cat) => (
                  <option key={cat} value={cat}>
                    {cat}
                  </option>
                ))}
              </select>
            </div>

            <input
              type="text"
              aria-label="Dampak metrik proyek baru"
              value={newMetricValue}
              onChange={(e) => setNewMetricValue(e.target.value)}
              placeholder="Hasil terukur (opsional, mis. +45% konversi)"
              className="min-h-[40px] w-full rounded-lg border border-zinc-200 bg-white px-3 py-2 text-sm text-zinc-900 placeholder:text-zinc-400 focus:border-[var(--accent)] focus:outline-none dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-100"
            />

            <textarea
              rows={2}
              aria-label="Ringkasan proyek baru"
              value={newSummary}
              onChange={(e) => setNewSummary(e.target.value)}
              placeholder="Ringkasan singkat proyek..."
              className="w-full rounded-lg border border-zinc-200 bg-white px-3 py-2 text-sm text-zinc-900 placeholder:text-zinc-400 focus:border-[var(--accent)] focus:outline-none dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-100"
            />

            {projectError && (
              <p className="text-xs text-rose-600 dark:text-rose-400">
                {projectError}
              </p>
            )}

            <button
              type="submit"
              className="inline-flex min-h-[40px] w-full items-center justify-center gap-1.5 rounded-lg bg-[var(--accent)] px-4 py-2 text-xs font-semibold text-white transition-colors hover:bg-[var(--accent-hover)]"
            >
              <Plus className="h-3.5 w-3.5" />
              <span>Tambahkan ke Portofolio</span>
            </button>
          </form>
        </div>

        {/* Footer Actions: Export & Reset */}
        <div className="border-t border-zinc-200 bg-[#FAFAFA] px-6 py-4 dark:border-zinc-800 dark:bg-[#050505]">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={handleCopyJson}
                className="inline-flex min-h-[38px] items-center gap-1.5 rounded-lg border border-zinc-200 bg-white px-3 py-1.5 text-xs font-medium text-zinc-800 hover:bg-zinc-100 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-200 dark:hover:bg-zinc-800"
              >
                {copiedJson ? (
                  <>
                    <Check className="h-3.5 w-3.5 text-emerald-600" />
                    <span>JSON Tersalin</span>
                  </>
                ) : (
                  <>
                    <Copy className="h-3.5 w-3.5" />
                    <span>Salin JSON</span>
                  </>
                )}
              </button>

              <button
                type="button"
                onClick={handleDownloadJson}
                className="inline-flex min-h-[38px] items-center gap-1.5 rounded-lg border border-zinc-200 bg-white px-3 py-1.5 text-xs font-medium text-zinc-800 hover:bg-zinc-100 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-200 dark:hover:bg-zinc-800"
              >
                <Download className="h-3.5 w-3.5" />
                <span>Ekspor</span>
              </button>
            </div>

            <button
              type="button"
              onClick={onResetDefaults}
              className="inline-flex min-h-[38px] items-center gap-1.5 rounded-lg px-2.5 py-1.5 text-xs font-medium text-zinc-600 hover:text-zinc-950 dark:text-zinc-400 dark:hover:text-zinc-100"
            >
              <RotateCcw className="h-3.5 w-3.5" />
              <span>Reset</span>
            </button>
          </div>
        </div>
      </aside>
    </div>
  );
}
