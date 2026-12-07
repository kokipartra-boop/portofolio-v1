import { Check, Copy, Send } from 'lucide-react';
import { useEffect, useState, type FormEvent } from 'react';
import {
  ContactFormInput,
  validateContactForm,
} from '../utils/portfolioLogic';

interface ContactSectionProps {
  contactEmail: string;
  location: string;
  prefilledScope?: {
    projectType: string;
    budgetRange: string;
    messageHint: string;
    timestamp: number;
  } | null;
}

const INITIAL_FORM: ContactFormInput = {
  name: '',
  email: '',
  projectType: 'Produk Web & Desain Antarmuka',
  budgetRange: 'Rp 25 jt – Rp 45 jt',
  message: '',
};

export function ContactSection({
  contactEmail,
  location,
  prefilledScope,
}: ContactSectionProps) {
  const [form, setForm] = useState<ContactFormInput>(INITIAL_FORM);
  const [errors, setErrors] = useState<
    Partial<Record<keyof ContactFormInput, string>>
  >({});
  const [submittedData, setSubmittedData] = useState<ContactFormInput | null>(
    null
  );
  const [copiedEmail, setCopiedEmail] = useState(false);

  useEffect(() => {
    if (!prefilledScope) {
      return;
    }
    setSubmittedData(null);
    setForm((prev) => ({
      ...prev,
      projectType: prefilledScope.projectType,
      budgetRange: prefilledScope.budgetRange,
      message: prefilledScope.messageHint || prev.message,
    }));
  }, [prefilledScope]);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(contactEmail);
      setCopiedEmail(true);
      setTimeout(() => setCopiedEmail(false), 2200);
    } catch {
      setCopiedEmail(false);
    }
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const result = validateContactForm(form);
    if (!result.valid) {
      setErrors(result.errors);
      return;
    }
    setErrors({});
    setSubmittedData(form);
  };

  const handleReset = () => {
    setForm(INITIAL_FORM);
    setErrors({});
    setSubmittedData(null);
  };

  return (
    <section
      id="kontak"
      className="border-t border-zinc-200 bg-white py-16 md:py-24 dark:border-zinc-800 dark:bg-[#0B0B0E]"
    >
      <div className="mx-auto max-w-[1200px] px-6">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <p className="text-xs font-medium text-zinc-500 dark:text-zinc-400">
              Mulai Percakapan
            </p>
            <h2 className="font-display mt-2 text-3xl font-semibold tracking-tight text-zinc-950 md:text-4xl dark:text-zinc-50">
              Diskusikan Proyek Anda
            </h2>
            <p className="mt-4 max-w-md text-sm leading-relaxed text-zinc-600 dark:text-zinc-400">
              Bagikan tujuan produk, linimasa target, atau tantangan yang sedang
              Anda hadapi. Saya merespons setiap pesan kerja sama dalam 1–2 hari
              kerja.
            </p>

            <div className="mt-8 space-y-4 border-t border-zinc-200 pt-6 dark:border-zinc-800">
              <div>
                <span className="block text-xs text-zinc-500 dark:text-zinc-400">
                  Email Langsung
                </span>
                <div className="mt-1.5 flex flex-wrap items-center gap-3">
                  <a
                    href={`mailto:${contactEmail}`}
                    className="font-mono text-sm font-medium text-zinc-950 underline decoration-zinc-300 underline-offset-4 hover:decoration-[var(--accent)] dark:text-zinc-100 dark:decoration-zinc-700"
                  >
                    {contactEmail}
                  </a>
                  <button
                    type="button"
                    onClick={handleCopyEmail}
                    className="inline-flex min-h-[34px] items-center gap-1.5 rounded-lg border border-zinc-200 bg-[#FAFAFA] px-3 py-1 text-xs font-medium text-zinc-700 transition-colors hover:bg-zinc-100 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-300 dark:hover:bg-zinc-800"
                  >
                    {copiedEmail ? (
                      <>
                        <Check className="h-3.5 w-3.5 text-emerald-600" />
                        <span>Tersalin</span>
                      </>
                    ) : (
                      <>
                        <Copy className="h-3.5 w-3.5" />
                        <span>Salin Email</span>
                      </>
                    )}
                  </button>
                </div>
              </div>

              <div>
                <span className="block text-xs text-zinc-500 dark:text-zinc-400">
                  Basis Studio
                </span>
                <p className="mt-1 text-sm font-medium text-zinc-900 dark:text-zinc-200">
                  {location} · Kolaborasi jarak jauh global
                </p>
              </div>
            </div>
          </div>

          <div className="lg:col-span-7">
            <div className="rounded-2xl border border-zinc-200 bg-[#FAFAFA] p-6 md:p-8 dark:border-zinc-800 dark:bg-[#050505]">
              {submittedData ? (
                <div
                  data-testid="contact-success"
                  className="space-y-4 py-4"
                >
                  <div className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-emerald-600/10 text-emerald-600 dark:text-emerald-400">
                    <Check className="h-5 w-5" />
                  </div>
                  <h3 className="font-display text-2xl font-semibold text-zinc-950 dark:text-zinc-50">
                    Ringkasan Proyek Terkirim
                  </h3>
                  <p className="text-sm leading-relaxed text-zinc-600 dark:text-zinc-400">
                    Terima kasih,{' '}
                    <strong className="font-semibold text-zinc-900 dark:text-zinc-100">
                      {submittedData.name}
                    </strong>
                    . Ringkasan kebutuhan Anda telah dicatat untuk{' '}
                    <span className="font-mono text-xs">
                      {submittedData.email}
                    </span>
                    .
                  </p>
                  <div className="rounded-xl border border-zinc-200 bg-white p-4 text-xs text-zinc-600 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-400">
                    <div>
                      <span className="font-medium text-zinc-900 dark:text-zinc-200">
                        Jenis Proyek:
                      </span>{' '}
                      {submittedData.projectType}
                    </div>
                    <div className="mt-1">
                      <span className="font-medium text-zinc-900 dark:text-zinc-200">
                        Anggaran:
                      </span>{' '}
                      {submittedData.budgetRange}
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={handleReset}
                    className="inline-flex min-h-[42px] items-center rounded-lg border border-zinc-300 bg-white px-4 py-2 text-xs font-semibold text-zinc-900 transition-colors hover:bg-zinc-100 dark:border-zinc-700 dark:bg-zinc-900 dark:text-zinc-100 dark:hover:bg-zinc-800"
                  >
                    Kirim Pesan Lain
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} noValidate className="space-y-5">
                  <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="contact-name"
                        className="block text-xs font-medium text-zinc-700 dark:text-zinc-300"
                      >
                        Nama Lengkap
                      </label>
                      <input
                        id="contact-name"
                        type="text"
                        value={form.name}
                        onChange={(e) =>
                          setForm((prev) => ({ ...prev, name: e.target.value }))
                        }
                        placeholder="Mis. Andi Wijaya"
                        aria-invalid={Boolean(errors.name)}
                        className="mt-1.5 min-h-[42px] w-full rounded-lg border border-zinc-200 bg-white px-3.5 py-2 text-sm text-zinc-900 placeholder:text-zinc-400 focus:border-[var(--accent)] focus:outline-none dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-100"
                      />
                      {errors.name && (
                        <p className="mt-1.5 text-xs text-rose-600 dark:text-rose-400">
                          {errors.name}
                        </p>
                      )}
                    </div>

                    <div>
                      <label
                        htmlFor="contact-email"
                        className="block text-xs font-medium text-zinc-700 dark:text-zinc-300"
                      >
                        Alamat Email
                      </label>
                      <input
                        id="contact-email"
                        type="email"
                        value={form.email}
                        onChange={(e) =>
                          setForm((prev) => ({
                            ...prev,
                            email: e.target.value,
                          }))
                        }
                        placeholder="andi@perusahaan.id"
                        aria-invalid={Boolean(errors.email)}
                        className="mt-1.5 min-h-[42px] w-full rounded-lg border border-zinc-200 bg-white px-3.5 py-2 text-sm text-zinc-900 placeholder:text-zinc-400 focus:border-[var(--accent)] focus:outline-none dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-100"
                      />
                      {errors.email && (
                        <p className="mt-1.5 text-xs text-rose-600 dark:text-rose-400">
                          {errors.email}
                        </p>
                      )}
                    </div>
                  </div>

                  <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="contact-type"
                        className="block text-xs font-medium text-zinc-700 dark:text-zinc-300"
                      >
                        Jenis Proyek
                      </label>
                      <input
                        id="contact-type"
                        type="text"
                        value={form.projectType}
                        onChange={(e) =>
                          setForm((prev) => ({
                            ...prev,
                            projectType: e.target.value,
                          }))
                        }
                        aria-invalid={Boolean(errors.projectType)}
                        className="mt-1.5 min-h-[42px] w-full rounded-lg border border-zinc-200 bg-white px-3.5 py-2 text-sm text-zinc-900 focus:border-[var(--accent)] focus:outline-none dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-100"
                      />
                      {errors.projectType && (
                        <p className="mt-1.5 text-xs text-rose-600 dark:text-rose-400">
                          {errors.projectType}
                        </p>
                      )}
                    </div>

                    <div>
                      <label
                        htmlFor="contact-budget"
                        className="block text-xs font-medium text-zinc-700 dark:text-zinc-300"
                      >
                        Kisaran Anggaran
                      </label>
                      <input
                        id="contact-budget"
                        type="text"
                        value={form.budgetRange}
                        onChange={(e) =>
                          setForm((prev) => ({
                            ...prev,
                            budgetRange: e.target.value,
                          }))
                        }
                        className="mt-1.5 min-h-[42px] w-full rounded-lg border border-zinc-200 bg-white px-3.5 py-2 text-sm text-zinc-900 focus:border-[var(--accent)] focus:outline-none dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-100"
                      />
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="contact-message"
                      className="block text-xs font-medium text-zinc-700 dark:text-zinc-300"
                    >
                      Ringkasan Kebutuhan
                    </label>
                    <textarea
                      id="contact-message"
                      rows={4}
                      value={form.message}
                      onChange={(e) =>
                        setForm((prev) => ({
                          ...prev,
                          message: e.target.value,
                        }))
                      }
                      placeholder="Ceritakan konteks produk, target pengguna, dan jadwal peluncuran yang Anda rencanakan..."
                      aria-invalid={Boolean(errors.message)}
                      className="mt-1.5 w-full rounded-lg border border-zinc-200 bg-white px-3.5 py-2.5 text-sm text-zinc-900 placeholder:text-zinc-400 focus:border-[var(--accent)] focus:outline-none dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-100"
                    />
                    {errors.message && (
                      <p className="mt-1.5 text-xs text-rose-600 dark:text-rose-400">
                        {errors.message}
                      </p>
                    )}
                  </div>

                  <button
                    type="submit"
                    className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-lg bg-[var(--accent)] px-6 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[var(--accent-hover)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent)]"
                  >
                    <Send className="h-4 w-4" />
                    <span>Kirim Permintaan</span>
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
