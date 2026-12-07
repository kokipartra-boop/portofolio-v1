import { Check, ChevronDown, ChevronUp } from 'lucide-react';
import { useMemo, useState } from 'react';
import {
  calculateProjectScopeEstimate,
  formatRupiahMillion,
  ServiceCapability,
} from '../utils/portfolioLogic';

interface ServicesAndEstimatorSectionProps {
  services: ServiceCapability[];
  onApplyEstimate: (summary: {
    projectType: string;
    budgetRange: string;
    messageHint: string;
  }) => void;
}

export function ServicesAndEstimatorSection({
  services,
  onApplyEstimate,
}: ServicesAndEstimatorSectionProps) {
  const [expandedServiceId, setExpandedServiceId] = useState<string | null>(
    services[0]?.id ?? null
  );
  const [selectedServiceIds, setSelectedServiceIds] = useState<string[]>([
    'interface-design',
    'frontend-engineering',
  ]);
  const [complexity, setComplexity] = useState<
    'ringan' | 'menengah' | 'kompleks'
  >('menengah');
  const [urgency, setUrgency] = useState<'standar' | 'dipercepat'>('standar');

  const estimate = useMemo(
    () =>
      calculateProjectScopeEstimate(
        {
          selectedServiceIds,
          complexity,
          urgency,
        },
        services
      ),
    [selectedServiceIds, complexity, urgency, services]
  );

  const toggleServiceSelection = (id: string) => {
    setSelectedServiceIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const handleUseEstimate = () => {
    const chosenTitles = services
      .filter((s) => selectedServiceIds.includes(s.id))
      .map((s) => s.title);

    const projectType =
      chosenTitles.length > 0 ? chosenTitles.join(' + ') : 'Konsultasi Produk';

    const budgetRange =
      estimate.selectedCount > 0
        ? `${formatRupiahMillion(estimate.minBudgetMillion)} – ${formatRupiahMillion(estimate.maxBudgetMillion)}`
        : 'Menyesuaikan ruang lingkup';

    const messageHint =
      estimate.selectedCount > 0
        ? `Ruang lingkup pilihan: ${chosenTitles.join(', ')} (kompleksitas ${complexity}, jadwal ${urgency}, estimasi durasi ${estimate.minWeeks}–${estimate.maxWeeks} minggu).`
        : '';

    onApplyEstimate({
      projectType,
      budgetRange,
      messageHint,
    });
  };

  return (
    <section
      id="layanan"
      className="border-t border-zinc-200 bg-white py-16 md:py-24 dark:border-zinc-800 dark:bg-[#0B0B0E]"
    >
      <div className="mx-auto max-w-[1200px] px-6">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
          {/* Left: Expandable Services List */}
          <div className="lg:col-span-7">
            <p className="text-xs font-medium text-zinc-500 dark:text-zinc-400">
              Kapabilitas & Ruang Lingkup
            </p>
            <h2 className="font-display mt-2 text-3xl font-semibold tracking-tight text-zinc-950 md:text-4xl dark:text-zinc-50">
              Layanan Terstruktur
            </h2>
            <p className="mt-3 max-w-xl text-sm leading-relaxed text-zinc-600 dark:text-zinc-400">
              Setiap kerja sama dirancang dengan tahapan yang jelas, hasil akhir
              terukur, dan serah terima kode maupun dokumentasi yang rapi.
            </p>

            <div className="mt-8 divide-y divide-zinc-200 border-y border-zinc-200 dark:divide-zinc-800 dark:border-zinc-800">
              {services.map((service) => {
                const isExpanded = expandedServiceId === service.id;
                return (
                  <div key={service.id} className="py-5">
                    <button
                      type="button"
                      aria-expanded={isExpanded}
                      onClick={() =>
                        setExpandedServiceId(isExpanded ? null : service.id)
                      }
                      className="flex w-full items-center justify-between gap-4 text-left focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--accent)]"
                    >
                      <div className="flex items-baseline gap-4">
                        <span className="font-mono text-sm tabular-nums text-zinc-400 dark:text-zinc-500">
                          {service.index}.
                        </span>
                        <span className="font-display text-lg font-semibold text-zinc-950 md:text-xl dark:text-zinc-100">
                          {service.title}
                        </span>
                      </div>

                      <div className="flex items-center gap-4 shrink-0">
                        <span className="hidden font-mono text-xs tabular-nums text-zinc-500 sm:inline dark:text-zinc-400">
                          {service.timeline}
                        </span>
                        {isExpanded ? (
                          <ChevronUp className="h-4 w-4 text-zinc-500" />
                        ) : (
                          <ChevronDown className="h-4 w-4 text-zinc-500" />
                        )}
                      </div>
                    </button>

                    {isExpanded && (
                      <div className="mt-4 pl-8 pr-2">
                        <p className="text-sm leading-relaxed text-zinc-600 dark:text-zinc-400">
                          {service.summary}
                        </p>
                        <div className="mt-4 flex flex-wrap items-center gap-x-4 gap-y-1.5 text-xs text-zinc-700 dark:text-zinc-300">
                          {service.deliverables.map((item, idx) => (
                            <span key={item} className="flex items-center gap-2">
                              {idx > 0 && (
                                <span
                                  aria-hidden="true"
                                  className="text-zinc-400"
                                >
                                  ·
                                </span>
                              )}
                              <span>{item}</span>
                            </span>
                          ))}
                        </div>
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>

          {/* Right: Interactive Project Scope Estimator */}
          <div className="lg:col-span-5">
            <div className="rounded-2xl border border-zinc-200 bg-[#FAFAFA] p-6 md:p-7 dark:border-zinc-800 dark:bg-[#050505]">
              <h3 className="font-display text-xl font-semibold tracking-tight text-zinc-950 dark:text-zinc-50">
                Kalkulator Estimasi Proyek
              </h3>
              <p className="mt-1.5 text-xs leading-relaxed text-zinc-600 dark:text-zinc-400">
                Pilih modul layanan dan skala kebutuhan untuk melihat estimasi
                investasi serta linimasa kerja.
              </p>

              <div className="mt-5 space-y-2">
                <span className="block text-xs font-medium text-zinc-700 dark:text-zinc-300">
                  Pilih Layanan
                </span>
                <div className="space-y-2">
                  {services.map((service) => {
                    const checked = selectedServiceIds.includes(service.id);
                    return (
                      <button
                        key={service.id}
                        type="button"
                        aria-pressed={checked}
                        onClick={() => toggleServiceSelection(service.id)}
                        className={`flex min-h-[42px] w-full items-center justify-between gap-3 rounded-lg border px-3.5 py-2 text-left text-xs font-medium transition-colors duration-150 ${
                          checked
                            ? 'border-[var(--accent)] bg-[var(--accent-soft)] text-zinc-950 dark:text-zinc-50'
                            : 'border-zinc-200 bg-white text-zinc-700 hover:border-zinc-300 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-300 dark:hover:border-zinc-700'
                        }`}
                      >
                        <span className="truncate">{service.title}</span>
                        <span
                          className={`flex h-4 w-4 shrink-0 items-center justify-center rounded border ${
                            checked
                              ? 'border-[var(--accent)] bg-[var(--accent)] text-white'
                              : 'border-zinc-300 dark:border-zinc-700'
                          }`}
                        >
                          {checked && <Check className="h-3 w-3" />}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>

              <div className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <span className="block text-xs font-medium text-zinc-700 dark:text-zinc-300">
                    Kompleksitas
                  </span>
                  <div className="mt-2 grid grid-cols-3 gap-1 rounded-lg bg-zinc-200/70 p-1 dark:bg-zinc-900">
                    {(['ringan', 'menengah', 'kompleks'] as const).map((level) => (
                      <button
                        key={level}
                        type="button"
                        onClick={() => setComplexity(level)}
                        className={`rounded-md py-1.5 text-[11px] font-medium capitalize transition-colors ${
                          complexity === level
                            ? 'bg-white text-zinc-950 shadow-sm dark:bg-zinc-800 dark:text-zinc-50'
                            : 'text-zinc-600 hover:text-zinc-900 dark:text-zinc-400 dark:hover:text-zinc-100'
                        }`}
                      >
                        {level}
                      </button>
                    ))}
                  </div>
                </div>

                <div>
                  <span className="block text-xs font-medium text-zinc-700 dark:text-zinc-300">
                    Linimasa
                  </span>
                  <div className="mt-2 grid grid-cols-2 gap-1 rounded-lg bg-zinc-200/70 p-1 dark:bg-zinc-900">
                    {(['standar', 'dipercepat'] as const).map((speed) => (
                      <button
                        key={speed}
                        type="button"
                        onClick={() => setUrgency(speed)}
                        className={`rounded-md py-1.5 text-[11px] font-medium capitalize transition-colors ${
                          urgency === speed
                            ? 'bg-white text-zinc-950 shadow-sm dark:bg-zinc-800 dark:text-zinc-50'
                            : 'text-zinc-600 hover:text-zinc-900 dark:text-zinc-400 dark:hover:text-zinc-100'
                        }`}
                      >
                        {speed}
                      </button>
                    ))}
                  </div>
                </div>
              </div>

              <div className="mt-6 border-t border-zinc-200 pt-5 dark:border-zinc-800">
                <div className="flex items-baseline justify-between gap-4">
                  <span className="text-xs text-zinc-500 dark:text-zinc-400">
                    Estimasi Anggaran
                  </span>
                  <span
                    data-testid="estimate-budget"
                    className="font-mono text-lg font-semibold tabular-nums text-zinc-950 dark:text-zinc-50"
                  >
                    {estimate.selectedCount > 0
                      ? `${formatRupiahMillion(estimate.minBudgetMillion)} – ${formatRupiahMillion(estimate.maxBudgetMillion)}`
                      : 'Pilih minimal 1 layanan'}
                  </span>
                </div>

                <div className="mt-2 flex items-baseline justify-between gap-4">
                  <span className="text-xs text-zinc-500 dark:text-zinc-400">
                    Perkiraan Durasi
                  </span>
                  <span
                    data-testid="estimate-duration"
                    className="font-mono text-sm font-medium tabular-nums text-zinc-700 dark:text-zinc-300"
                  >
                    {estimate.selectedCount > 0
                      ? `${estimate.minWeeks}–${estimate.maxWeeks} minggu`
                      : '—'}
                  </span>
                </div>

                <button
                  type="button"
                  disabled={estimate.selectedCount === 0}
                  onClick={handleUseEstimate}
                  className="mt-5 inline-flex min-h-[44px] w-full items-center justify-center rounded-lg bg-[var(--accent)] px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[var(--accent-hover)] disabled:cursor-not-allowed disabled:opacity-50"
                >
                  Gunakan Estimasi ke Formulir
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
