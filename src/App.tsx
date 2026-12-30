import { useEffect, useMemo, useState } from 'react';
import { Footer } from './components/Footer';
import { Hero } from './components/Hero';
import { Navbar } from './components/Navbar';
import { ProjectModal } from './components/ProjectModal';
import { ProjectsSection } from './components/ProjectsSection';
import { SkillsSection } from './components/SkillsSection';
import { TimelineSection } from './components/TimelineSection';
import { portfolio, type Project } from './data/portfolio';
import {
  getActiveSections,
  getValidAchievements,
  getValidExperience,
  getValidProjects,
  getValidSkillGroups,
  getValidSocials,
} from './utils/portfolio';

const THEME_STORAGE_KEY = 'portfolio-theme';

function readInitialDarkMode(): boolean {
  if (typeof window === 'undefined') return true;
  try {
    const saved = window.localStorage.getItem(THEME_STORAGE_KEY);
    if (saved === 'light') return false;
    return true;
  } catch {
    return true;
  }
}

export default function App() {
  const [isDark, setIsDark] = useState<boolean>(readInitialDarkMode);
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);

  useEffect(() => {
    const root = document.documentElement;
    if (isDark) {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
    try {
      window.localStorage.setItem(THEME_STORAGE_KEY, isDark ? 'dark' : 'light');
    } catch {
      // Ignore storage access errors in restricted iframes.
    }
  }, [isDark]);

  const activeSections = useMemo(() => getActiveSections(portfolio), []);
  const projects = useMemo(() => getValidProjects(portfolio.projects), []);
  const skills = useMemo(() => getValidSkillGroups(portfolio.skills), []);
  const experience = useMemo(() => getValidExperience(portfolio.experience), []);
  const achievements = useMemo(() => getValidAchievements(portfolio.achievements), []);
  const socials = useMemo(() => getValidSocials(portfolio.socials), []);

  const experienceEntries = useMemo(
    () =>
      experience.map((item) => ({
        title: item.role,
        subtitle: item.organization,
        period: item.period,
        details: item.details,
      })),
    [experience]
  );

  const achievementEntries = useMemo(
    () =>
      achievements.map((item) => ({
        title: item.title,
        subtitle: item.subtitle,
        period: item.year,
      })),
    [achievements]
  );

  return (
    <div className="flex min-h-screen flex-col bg-[#FAFAFA] text-[#09090B] transition-colors duration-200 dark:bg-[#09090B] dark:text-[#F4F4F5]">
      <Navbar
        monogram={portfolio.profile.monogram}
        sections={activeSections}
        isDark={isDark}
        onToggleTheme={() => setIsDark((prev) => !prev)}
      />

      <main className="flex-1">
        <Hero profile={portfolio.profile} hasProjects={projects.length > 0} />

        {activeSections.map((section) => {
          switch (section.key) {
            case 'projects':
              return (
                <ProjectsSection
                  key={section.key}
                  index={section.index}
                  projects={projects}
                  onSelectProject={setSelectedProject}
                />
              );
            case 'skills':
              return (
                <SkillsSection
                  key={section.key}
                  index={section.index}
                  groups={skills}
                />
              );
            case 'experience':
              return (
                <TimelineSection
                  key={section.key}
                  id={section.id}
                  index={section.index}
                  heading="Experience"
                  items={experienceEntries}
                />
              );
            case 'achievements':
              return (
                <TimelineSection
                  key={section.key}
                  id={section.id}
                  index={section.index}
                  heading="Achievements"
                  items={achievementEntries}
                />
              );
          }
        })}
      </main>

      <Footer name={portfolio.profile.name} socials={socials} />

      <ProjectModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
      />
    </div>
  );
}
