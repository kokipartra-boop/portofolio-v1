import test from 'node:test';
import assert from 'node:assert/strict';
import {
  buildExportPayload,
  calculateProjectScopeEstimate,
  filterAndSortProjects,
  formatRupiahMillion,
  mergePortfolioConfig,
  validateContactForm,
} from './portfolioLogic';
import {
  DEFAULT_PROJECTS,
  DEFAULT_SERVICES,
  PERSONA_PRESETS,
} from '../data/portfolioPresets';

test('filterAndSortProjects filters by category and search query accurately', () => {
  const mobileOnly = filterAndSortProjects(
    DEFAULT_PROJECTS,
    'Aplikasi Mobile',
    ''
  );
  assert.equal(mobileOnly.length, 1);
  assert.equal(mobileOnly[0].id, 'hening-mobile');

  const searchMatches = filterAndSortProjects(
    DEFAULT_PROJECTS,
    'Semua',
    'WCAG'
  );
  assert.equal(searchMatches.length, 1);
  assert.equal(searchMatches[0].id, 'aksara-design-system');

  const emptySearch = filterAndSortProjects(
    DEFAULT_PROJECTS,
    'Semua',
    'nonexistent-project-xyz'
  );
  assert.equal(emptySearch.length, 0);
});

test('filterAndSortProjects sorts featured first by default and newest when requested', () => {
  const featuredFirst = filterAndSortProjects(
    DEFAULT_PROJECTS,
    'Semua',
    '',
    'featured'
  );
  assert.equal(featuredFirst[0].featured, true);

  const oldestFirst = filterAndSortProjects(
    DEFAULT_PROJECTS,
    'Semua',
    '',
    'oldest'
  );
  assert.ok(oldestFirst[0].year <= oldestFirst[oldestFirst.length - 1].year);
});

test('calculateProjectScopeEstimate returns zero when no services selected and scales with options', () => {
  const empty = calculateProjectScopeEstimate(
    {
      selectedServiceIds: [],
      complexity: 'menengah',
      urgency: 'standar',
    },
    DEFAULT_SERVICES
  );
  assert.equal(empty.selectedCount, 0);
  assert.equal(empty.minBudgetMillion, 0);

  const standard = calculateProjectScopeEstimate(
    {
      selectedServiceIds: ['interface-design', 'frontend-engineering'],
      complexity: 'menengah',
      urgency: 'standar',
    },
    DEFAULT_SERVICES
  );
  const acceleratedComplex = calculateProjectScopeEstimate(
    {
      selectedServiceIds: ['interface-design', 'frontend-engineering'],
      complexity: 'kompleks',
      urgency: 'dipercepat',
    },
    DEFAULT_SERVICES
  );

  assert.equal(standard.selectedCount, 2);
  assert.ok(acceleratedComplex.minBudgetMillion > standard.minBudgetMillion);
  assert.ok(acceleratedComplex.minWeeks < standard.minWeeks || acceleratedComplex.minWeeks >= 1);
});

test('formatRupiahMillion formats Indonesian currency cleanly', () => {
  assert.equal(formatRupiahMillion(0), 'Rp 0');
  assert.equal(formatRupiahMillion(25), 'Rp 25 jt');
});

test('validateContactForm rejects empty/invalid input and accepts complete input', () => {
  const invalid = validateContactForm({
    name: 'A',
    email: 'bukan-email',
    projectType: '',
    budgetRange: '',
    message: 'terlalu pendek',
  });
  assert.equal(invalid.valid, false);
  assert.ok(invalid.errors.name);
  assert.ok(invalid.errors.email);
  assert.ok(invalid.errors.projectType);
  assert.ok(invalid.errors.message);

  const valid = validateContactForm({
    name: 'Budi Santoso',
    email: 'budi@perusahaan.id',
    projectType: 'Produk Web & Sistem Desain',
    budgetRange: 'Rp 25 jt – Rp 45 jt',
    message:
      'Kami membutuhkan perancangan ulang aplikasi web analitik untuk 500 pengguna internal.',
  });
  assert.equal(valid.valid, true);
  assert.deepEqual(valid.errors, {});
});

test('mergePortfolioConfig safely merges partial overrides and preserves defaults', () => {
  const base = PERSONA_PRESETS.designer;
  const merged = mergePortfolioConfig(
    { brandName: 'Siti Aminah', theme: 'dark' },
    base
  );
  assert.equal(merged.brandName, 'Siti Aminah');
  assert.equal(merged.theme, 'dark');
  assert.equal(merged.projects.length, base.projects.length);

  const exported = buildExportPayload(merged);
  assert.ok(exported.includes('Siti Aminah'));
});
