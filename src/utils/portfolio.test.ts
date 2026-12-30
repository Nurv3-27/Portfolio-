import assert from 'node:assert/strict';
import test from 'node:test';
import type { PortfolioConfig, Project } from '../data/portfolio';
import {
  filterProjectsByCategory,
  getActiveSections,
  getAdaptiveGridClass,
  getProjectCategories,
  getProjectHighlights,
  getProjectLinks,
  getProjectTags,
  getValidSkillGroups,
  getValidSocials,
  hasArchitectureNotes,
  hasText,
  isSafeHref,
  parseParagraphs,
} from './portfolio';

const baseConfig: PortfolioConfig = {
  profile: { monogram: 'YN_', name: 'Your Name', role: 'Developer' },
  socials: [],
  projects: [],
  skills: [],
  experience: [],
  achievements: [],
};

test('getActiveSections omits empty sections and numbers sequentially without gaps', () => {
  assert.deepEqual(getActiveSections(baseConfig), []);

  const sparse = getActiveSections({
    ...baseConfig,
    projects: [{ id: 'p1', title: 'Alpha', summary: 'First' }],
    achievements: [{ title: 'Best Build' }],
  });

  assert.deepEqual(
    sparse.map((s) => ({ id: s.id, index: s.index })),
    [
      { id: 'projects', index: '01 //' },
      { id: 'achievements', index: '02 //' },
    ]
  );

  const all = getActiveSections({
    ...baseConfig,
    projects: [{ id: 'p1', title: 'Alpha', summary: 'First' }],
    skills: [{ group: 'Core', items: ['TS'] }],
    experience: [{ role: 'Eng', organization: 'Org', period: '2026' }],
    achievements: [{ title: 'Award' }],
  });

  assert.deepEqual(
    all.map((s) => s.index),
    ['01 //', '02 //', '03 //', '04 //']
  );
});

test('getProjectCategories stays hidden until at least 2 distinct non-empty categories exist', () => {
  const noCategories: Project[] = [
    { id: '1', title: 'A', summary: 'x' },
    { id: '2', title: 'B', summary: 'y', category: '   ' },
  ];
  assert.deepEqual(getProjectCategories(noCategories), []);

  const singleCategory: Project[] = [
    { id: '1', title: 'A', summary: 'x', category: 'Systems' },
    { id: '2', title: 'B', summary: 'y', category: 'systems' },
  ];
  assert.deepEqual(getProjectCategories(singleCategory), []);

  const multiCategory: Project[] = [
    { id: '1', title: 'A', summary: 'x', category: 'Systems' },
    { id: '2', title: 'B', summary: 'y', category: 'Web' },
    { id: '3', title: 'C', summary: 'z', category: 'systems' },
  ];
  assert.deepEqual(getProjectCategories(multiCategory), ['All', 'Systems', 'Web']);
});

test('filterProjectsByCategory filters accurately and handles All', () => {
  const projects: Project[] = [
    { id: '1', title: 'A', summary: 'x', category: 'Systems' },
    { id: '2', title: 'B', summary: 'y', category: 'Web' },
  ];

  assert.equal(filterProjectsByCategory(projects, 'All').length, 2);
  assert.deepEqual(
    filterProjectsByCategory(projects, 'web').map((p) => p.id),
    ['2']
  );
  assert.deepEqual(filterProjectsByCategory(projects, 'Mobile'), []);
});

test('getAdaptiveGridClass adapts cleanly to 1, 2, and 3+ items', () => {
  assert.equal(getAdaptiveGridClass(1), 'grid-cols-1');
  assert.equal(getAdaptiveGridClass(2), 'grid-cols-1 md:grid-cols-2');
  assert.equal(getAdaptiveGridClass(3), 'grid-cols-1 md:grid-cols-2 lg:grid-cols-3');
  assert.equal(getAdaptiveGridClass(6), 'grid-cols-1 md:grid-cols-2 lg:grid-cols-3');
});

test('project optional fields collapse cleanly and block unsafe URLs', () => {
  const minimal: Project = {
    id: 'm1',
    title: 'Minimal',
    summary: 'Barebones',
    tags: ['  ', 'React', ''],
    highlights: [''],
    liveUrl: 'javascript:alert(1)',
    repoUrl: 'https://github.com/example/repo',
    backendUrl: '   ',
    architectureNotes: '   ',
  };

  assert.deepEqual(getProjectTags(minimal), ['React']);
  assert.deepEqual(getProjectHighlights(minimal), []);
  assert.equal(hasArchitectureNotes(minimal), false);
  assert.deepEqual(getProjectLinks(minimal), [
    { label: 'Source', url: 'https://github.com/example/repo', kind: 'repo' },
  ]);

  assert.equal(isSafeHref('/docs/spec.pdf'), true);
  assert.equal(isSafeHref('//evil.example/x'), false);
  assert.equal(isSafeHref('javascript:void(0)'), false);
  assert.equal(isSafeHref('mailto:dev@example.com'), true);
  assert.equal(hasText('  hello '), true);
  assert.equal(hasText('   '), false);
});

test('getValidSkillGroups and getValidSocials filter empty entries', () => {
  assert.deepEqual(
    getValidSkillGroups([
      { group: ' ', items: ['Go'] },
      { group: 'Empty', items: ['  ', ''] },
      { group: 'Core', items: [' TypeScript ', '', 'React'] },
    ]),
    [{ group: 'Core', items: ['TypeScript', 'React'] }]
  );

  assert.deepEqual(
    getValidSocials([
      { label: 'Bad', url: 'javascript:alert(1)' },
      { label: '', url: 'https://github.com' },
      { label: 'GitHub', url: 'https://github.com/user' },
    ]),
    [{ label: 'GitHub', url: 'https://github.com/user' }]
  );
});

test('parseParagraphs splits multi-paragraph architecture notes cleanly', () => {
  assert.deepEqual(parseParagraphs('First paragraph.\n\nSecond paragraph.\n\n  '), [
    'First paragraph.',
    'Second paragraph.',
  ]);
  assert.deepEqual(parseParagraphs(''), []);
});
