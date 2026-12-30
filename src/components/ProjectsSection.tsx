import { ArrowUpRight, Code2, Server } from 'lucide-react';
import { useState } from 'react';
import type { Project } from '../data/portfolio';
import {
  filterProjectsByCategory,
  getAdaptiveGridClass,
  getProjectCategories,
  getProjectHighlights,
  getProjectLinks,
  getProjectTags,
  hasArchitectureNotes,
  hasText,
} from '../utils/portfolio';
import { Reveal } from './Reveal';

interface ProjectsSectionProps {
  index: string;
  projects: Project[];
  onSelectProject: (project: Project) => void;
}

interface ProjectImageProps {
  src: string;
  title: string;
}

function ProjectImage({ src, title }: ProjectImageProps) {
  const [failed, setFailed] = useState(false);

  if (failed) {
    return (
      <div className="mb-5 flex aspect-[16/9] w-full items-center justify-center rounded-md border border-[#E4E4E7] bg-[#F4F4F5] px-4 text-center dark:border-[#23232A] dark:bg-[#18181D]">
        <span className="font-mono text-xs text-[#71717A] dark:text-[#A1A1AA]">{title}</span>
      </div>
    );
  }

  return (
    <div className="mb-5 aspect-[16/9] w-full overflow-hidden rounded-md border border-[#E4E4E7] bg-[#F4F4F5] dark:border-[#23232A] dark:bg-[#18181D]">
      <img
        src={src}
        alt={`${title} preview`}
        referrerPolicy="no-referrer"
        onError={() => setFailed(true)}
        className="h-full w-full object-cover transition-transform duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.02]"
      />
    </div>
  );
}

export function ProjectsSection({
  index,
  projects,
  onSelectProject,
}: ProjectsSectionProps) {
  const categories = getProjectCategories(projects);
  const [activeCategory, setActiveCategory] = useState('All');

  const safeCategory = categories.includes(activeCategory) ? activeCategory : 'All';
  const visibleProjects = filterProjectsByCategory(projects, safeCategory);
  const gridClass = getAdaptiveGridClass(visibleProjects.length);

  if (projects.length === 0) return null;

  return (
    <section
      id="projects"
      aria-labelledby="projects-heading"
      className="mx-auto w-full max-w-5xl border-t border-[#E4E4E7] px-6 py-16 md:px-10 md:py-20 dark:border-[#23232A]"
    >
      <Reveal>
        <div className="mb-8 flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="font-mono text-xs tabular-nums text-[#9F1239] dark:text-[#E11D48]">
              {index}
            </p>
            <h2
              id="projects-heading"
              className="mt-1.5 text-2xl font-semibold tracking-tight text-[#09090B] md:text-3xl dark:text-[#F4F4F5]"
            >
              Projects
            </h2>
          </div>

          {categories.length >= 2 && (
            <div
              role="group"
              aria-label="Filter projects by category"
              className="flex flex-wrap items-center gap-1 rounded-md border border-[#E4E4E7] bg-white p-1 dark:border-[#23232A] dark:bg-[#111115]"
            >
              {categories.map((category) => {
                const active = safeCategory === category;
                return (
                  <button
                    key={category}
                    type="button"
                    aria-pressed={active}
                    onClick={() => setActiveCategory(category)}
                    className={`rounded px-3 py-1.5 font-mono text-xs transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E11D48] whitespace-nowrap shrink-0 cursor-pointer ${
                      active
                        ? 'bg-[#9F1239] text-[#F4F4F5] dark:bg-[#9F1239] dark:text-[#F4F4F5]'
                        : 'text-[#52525B] hover:text-[#09090B] dark:text-[#A1A1AA] dark:hover:text-[#F4F4F5]'
                    }`}
                  >
                    {category}
                  </button>
                );
              })}
            </div>
          )}
        </div>
      </Reveal>

      <div className={`grid gap-6 ${gridClass}`}>
        {visibleProjects.map((project, itemIndex) => {
          const tags = getProjectTags(project);
          const highlights = getProjectHighlights(project);
          const links = getProjectLinks(project);
          const canOpenModal = hasArchitectureNotes(project);
          const showImage = hasText(project.image);
          const showCategory = hasText(project.category);
          const showFooter = links.length > 0 || canOpenModal;

          return (
            <Reveal key={project.id} delayMs={Math.min(itemIndex * 50, 200)} className="h-full">
              <article
                onClick={canOpenModal ? () => onSelectProject(project) : undefined}
                className={`group flex h-full flex-col rounded-lg border border-[#E4E4E7] bg-white p-6 transition-colors duration-200 hover:border-[#9F1239]/70 md:p-7 dark:border-[#23232A] dark:bg-[#111115] dark:hover:border-[#E11D48]/70 ${
                  canOpenModal ? 'cursor-pointer' : ''
                }`}
              >
                <div className="flex-1">
                  {showImage && <ProjectImage src={project.image!.trim()} title={project.title} />}

                  {showCategory && (
                    <p className="mb-2 font-mono text-xs text-[#71717A] dark:text-[#A1A1AA]">
                      {project.category!.trim()}
                    </p>
                  )}

                  <h3 className="text-lg font-semibold tracking-tight text-[#09090B] md:text-xl dark:text-[#F4F4F5]">
                    {project.title}
                  </h3>

                  {hasText(project.summary) && (
                    <p className="mt-2.5 max-w-2xl text-[15px] leading-relaxed text-[#52525B] dark:text-[#A1A1AA]">
                      {project.summary.trim()}
                    </p>
                  )}

                  {highlights.length > 0 && (
                    <ul className="mt-4 space-y-1.5 text-sm leading-relaxed text-[#52525B] dark:text-[#A1A1AA]">
                      {highlights.map((line, idx) => (
                        <li key={idx} className="flex gap-2.5">
                          <span
                            aria-hidden="true"
                            className="mt-2 h-1 w-1 shrink-0 rounded-full bg-[#9F1239] dark:bg-[#E11D48]"
                          />
                          <span>{line}</span>
                        </li>
                      ))}
                    </ul>
                  )}

                  {tags.length > 0 && (
                    <div className="mt-5 flex flex-wrap items-center gap-x-2 gap-y-1 font-mono text-xs text-[#71717A] dark:text-[#A1A1AA]">
                      {tags.map((tag, idx) => (
                        <span key={`${tag}-${idx}`} className="inline-flex items-center gap-2">
                          {idx > 0 && (
                            <span aria-hidden="true" className="text-[#D4D4D8] dark:text-[#3F3F46]">
                              ·
                            </span>
                          )}
                          <span>{tag}</span>
                        </span>
                      ))}
                    </div>
                  )}
                </div>

                {showFooter && (
                  <div className="mt-6 flex flex-wrap items-center gap-x-5 gap-y-2 border-t border-[#E4E4E7] pt-5 dark:border-[#23232A]">
                    {canOpenModal && (
                      <button
                        type="button"
                        onClick={(event) => {
                          event.stopPropagation();
                          onSelectProject(project);
                        }}
                        className="inline-flex items-center gap-1.5 font-mono text-xs font-medium text-[#9F1239] transition-colors duration-150 hover:text-[#BE123C] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E11D48] whitespace-nowrap shrink-0 dark:text-[#E11D48] dark:hover:text-[#F43F5E] cursor-pointer"
                      >
                        <span>Architecture Notes</span>
                        <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                      </button>
                    )}

                    {links.map((link) => (
                      <a
                        key={`${project.id}-${link.kind}`}
                        href={link.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        onClick={(event) => event.stopPropagation()}
                        className="inline-flex items-center gap-1.5 font-mono text-xs text-[#52525B] transition-colors duration-150 hover:text-[#09090B] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E11D48] whitespace-nowrap shrink-0 dark:text-[#A1A1AA] dark:hover:text-[#F4F4F5]"
                      >
                        {link.kind === 'repo' && <Code2 className="h-3.5 w-3.5" aria-hidden="true" />}
                        {link.kind === 'backend' && <Server className="h-3.5 w-3.5" aria-hidden="true" />}
                        {link.kind === 'live' && <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />}
                        <span>{link.label}</span>
                      </a>
                    ))}
                  </div>
                )}
              </article>
            </Reveal>
          );
        })}
      </div>
    </section>
  );
}
