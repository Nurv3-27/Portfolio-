import type {
  AchievementItem,
  ExperienceItem,
  PortfolioConfig,
  Project,
  SkillGroup,
  SocialLink,
} from '../data/portfolio';

export type SectionKey = 'projects' | 'skills' | 'experience' | 'achievements';

export interface ActiveSection {
  key: SectionKey;
  id: string;
  label: string;
  index: string;
}

export interface ProjectLinkItem {
  label: string;
  url: string;
  kind: 'live' | 'repo' | 'backend';
}

/** Returns true only when a string contains non-whitespace characters. */
export function hasText(value?: string | null): value is string {
  return typeof value === 'string' && value.trim().length > 0;
}

/** Validates URLs to prevent unsafe schemes such as javascript:. */
export function isSafeHref(value?: string | null): value is string {
  if (!hasText(value)) return false;
  const trimmed = value.trim();
  if (trimmed.startsWith('/') && !trimmed.startsWith('//')) return true;
  if (trimmed.startsWith('#')) return true;
  try {
    const parsed = new URL(trimmed);
    return (
      parsed.protocol === 'https:' ||
      parsed.protocol === 'http:' ||
      parsed.protocol === 'mailto:'
    );
  } catch {
    return false;
  }
}

export function getValidSocials(socials: SocialLink[]): SocialLink[] {
  return socials.filter((item) => hasText(item.label) && isSafeHref(item.url));
}

export function getValidSkillGroups(skills: SkillGroup[]): SkillGroup[] {
  return skills
    .map((group) => ({
      group: group.group.trim(),
      items: group.items.map((item) => item.trim()).filter((item) => item.length > 0),
    }))
    .filter((group) => group.group.length > 0 && group.items.length > 0);
}

export function getValidProjects(projects: Project[]): Project[] {
  return projects.filter((project) => hasText(project.id) && hasText(project.title));
}

export function getValidExperience(experience: ExperienceItem[]): ExperienceItem[] {
  return experience.filter(
    (item) => hasText(item.role) && hasText(item.organization) && hasText(item.period)
  );
}

export function getValidAchievements(achievements: AchievementItem[]): AchievementItem[] {
  return achievements.filter((item) => hasText(item.title));
}

/**
 * Formats sequential section numbers ("01 //", "02 //", ...) strictly
 * for sections that contain valid data—never leaving numbering gaps.
 */
export function getActiveSections(config: PortfolioConfig): ActiveSection[] {
  const candidates: Array<{ key: SectionKey; id: string; label: string; active: boolean }> = [
    {
      key: 'projects',
      id: 'projects',
      label: 'Projects',
      active: getValidProjects(config.projects).length > 0,
    },
    {
      key: 'skills',
      id: 'skills',
      label: 'Skills',
      active: getValidSkillGroups(config.skills).length > 0,
    },
    {
      key: 'experience',
      id: 'experience',
      label: 'Experience',
      active: getValidExperience(config.experience).length > 0,
    },
    {
      key: 'achievements',
      id: 'achievements',
      label: 'Achievements',
      active: getValidAchievements(config.achievements).length > 0,
    },
  ];

  return candidates
    .filter((section) => section.active)
    .map((section, idx) => ({
      key: section.key,
      id: section.id,
      label: section.label,
      index: `${String(idx + 1).padStart(2, '0')} //`,
    }));
}

/**
 * Returns ["All", ...distinctCategories] only when 2 or more distinct
 * non-empty categories exist. Otherwise returns [] to keep the filter bar hidden.
 */
export function getProjectCategories(projects: Project[]): string[] {
  const seen = new Set<string>();
  const categories: string[] = [];

  for (const project of projects) {
    if (!hasText(project.category)) continue;
    const label = project.category.trim();
    const key = label.toLowerCase();
    if (!seen.has(key)) {
      seen.add(key);
      categories.push(label);
    }
  }

  return categories.length >= 2 ? ['All', ...categories] : [];
}

export function filterProjectsByCategory(projects: Project[], category: string): Project[] {
  if (!hasText(category) || category === 'All') {
    return projects;
  }
  const target = category.trim().toLowerCase();
  return projects.filter(
    (project) => hasText(project.category) && project.category.trim().toLowerCase() === target
  );
}

/** Adapts grid columns to the exact number of visible items with zero awkward blank slots. */
export function getAdaptiveGridClass(count: number): string {
  if (count <= 1) {
    return 'grid-cols-1';
  }
  if (count === 2) {
    return 'grid-cols-1 md:grid-cols-2';
  }
  return 'grid-cols-1 md:grid-cols-2 lg:grid-cols-3';
}

export function getProjectTags(project: Project): string[] {
  if (!Array.isArray(project.tags)) return [];
  return project.tags.map((tag) => tag.trim()).filter((tag) => tag.length > 0);
}

export function getProjectHighlights(project: Project): string[] {
  if (!Array.isArray(project.highlights)) return [];
  return project.highlights.map((line) => line.trim()).filter((line) => line.length > 0);
}

export function hasArchitectureNotes(project: Project): boolean {
  return hasText(project.architectureNotes);
}

export function getProjectLinks(project: Project): ProjectLinkItem[] {
  const links: ProjectLinkItem[] = [];
  if (isSafeHref(project.liveUrl)) {
    links.push({ label: 'Live Demo', url: project.liveUrl.trim(), kind: 'live' });
  }
  if (isSafeHref(project.repoUrl)) {
    links.push({ label: 'Source', url: project.repoUrl.trim(), kind: 'repo' });
  }
  if (isSafeHref(project.backendUrl)) {
    links.push({ label: 'Backend', url: project.backendUrl.trim(), kind: 'backend' });
  }
  return links;
}

export function parseParagraphs(text?: string): string[] {
  if (!hasText(text)) return [];
  return text
    .split(/\n\s*\n/)
    .map((block) => block.trim())
    .filter((block) => block.length > 0);
}
