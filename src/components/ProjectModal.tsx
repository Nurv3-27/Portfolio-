import { ArrowUpRight, Code2, Server, X } from 'lucide-react';
import { useEffect, useRef, useState } from 'react';
import type { Project } from '../data/portfolio';
import {
  getProjectHighlights,
  getProjectLinks,
  getProjectTags,
  hasText,
  parseParagraphs,
} from '../utils/portfolio';

interface ProjectModalProps {
  project: Project | null;
  onClose: () => void;
}

export function ProjectModal({ project, onClose }: ProjectModalProps) {
  const closeButtonRef = useRef<HTMLButtonElement | null>(null);
  const [imageFailed, setImageFailed] = useState(false);

  useEffect(() => {
    setImageFailed(false);
  }, [project?.id]);

  useEffect(() => {
    if (!project) return;
    const previousOverflow = document.body.style.overflow;
    const previousActive = document.activeElement as HTMLElement | null;
    document.body.style.overflow = 'hidden';
    closeButtonRef.current?.focus();

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };

    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', onKeyDown);
      previousActive?.focus?.();
    };
  }, [project, onClose]);

  if (!project) return null;

  const tags = getProjectTags(project);
  const highlights = getProjectHighlights(project);
  const links = getProjectLinks(project);
  const notes = parseParagraphs(project.architectureNotes);
  const showImage = hasText(project.image) && !imageFailed;

  return (
    <div
      className="animate-modal-backdrop fixed inset-0 z-50 flex items-center justify-center bg-black/70 p-4 backdrop-blur-sm md:p-6"
      role="presentation"
      onClick={(event) => {
        if (event.target === event.currentTarget) {
          onClose();
        }
      }}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="project-modal-title"
        className="animate-modal-panel relative flex max-h-[88vh] w-full max-w-2xl flex-col overflow-hidden rounded-lg border border-[#E4E4E7] bg-white shadow-2xl dark:border-[#23232A] dark:bg-[#111115]"
      >
        <div className="flex items-start justify-between gap-4 border-b border-[#E4E4E7] px-6 py-5 dark:border-[#23232A]">
          <div>
            {hasText(project.category) && (
              <p className="mb-1 font-mono text-xs text-[#9F1239] dark:text-[#E11D48]">
                {project.category!.trim()}
              </p>
            )}
            <h2
              id="project-modal-title"
              className="text-xl font-semibold tracking-tight text-[#09090B] dark:text-[#F4F4F5]"
            >
              {project.title}
            </h2>
          </div>

          <button
            ref={closeButtonRef}
            type="button"
            onClick={onClose}
            aria-label="Close project details"
            className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-md border border-[#E4E4E7] text-[#52525B] transition-colors duration-150 hover:border-[#9F1239] hover:text-[#09090B] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E11D48] dark:border-[#23232A] dark:text-[#A1A1AA] dark:hover:border-[#E11D48] dark:hover:text-[#F4F4F5] cursor-pointer"
          >
            <X className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>

        <div className="overflow-y-auto px-6 py-6">
          {showImage && (
            <div className="mb-6 aspect-[16/9] w-full overflow-hidden rounded-md border border-[#E4E4E7] bg-[#F4F4F5] dark:border-[#23232A] dark:bg-[#18181D]">
              <img
                src={project.image!.trim()}
                alt={`${project.title} preview`}
                referrerPolicy="no-referrer"
                onError={() => setImageFailed(true)}
                className="h-full w-full object-cover"
              />
            </div>
          )}

          {hasText(project.summary) && (
            <p className="text-[15px] leading-relaxed text-[#52525B] dark:text-[#A1A1AA]">
              {project.summary.trim()}
            </p>
          )}

          {tags.length > 0 && (
            <div className="mt-4 flex flex-wrap items-center gap-x-2 gap-y-1 font-mono text-xs text-[#71717A] dark:text-[#A1A1AA]">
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

          {highlights.length > 0 && (
            <div className="mt-6 border-t border-[#E4E4E7] pt-5 dark:border-[#23232A]">
              <h3 className="mb-3 font-mono text-xs text-[#71717A] dark:text-[#A1A1AA]">
                Highlights
              </h3>
              <ul className="space-y-2 text-sm leading-relaxed text-[#52525B] dark:text-[#A1A1AA]">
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
            </div>
          )}

          {notes.length > 0 && (
            <div className="mt-6 border-t border-[#E4E4E7] pt-5 dark:border-[#23232A]">
              <h3 className="mb-3 font-mono text-xs text-[#71717A] dark:text-[#A1A1AA]">
                Architecture Notes
              </h3>
              <div className="space-y-3.5 text-[15px] leading-relaxed text-[#09090B]/90 dark:text-[#E4E4E7]">
                {notes.map((paragraph, idx) => (
                  <p key={idx}>{paragraph}</p>
                ))}
              </div>
            </div>
          )}
        </div>

        {links.length > 0 && (
          <div className="flex flex-wrap items-center gap-5 border-t border-[#E4E4E7] px-6 py-4 dark:border-[#23232A]">
            {links.map((link) => (
              <a
                key={`modal-${link.kind}`}
                href={link.url}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 font-mono text-xs font-medium text-[#09090B] transition-colors duration-150 hover:text-[#9F1239] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E11D48] whitespace-nowrap shrink-0 dark:text-[#F4F4F5] dark:hover:text-[#E11D48]"
              >
                {link.kind === 'repo' && <Code2 className="h-3.5 w-3.5" aria-hidden="true" />}
                {link.kind === 'backend' && <Server className="h-3.5 w-3.5" aria-hidden="true" />}
                {link.kind === 'live' && <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />}
                <span>{link.label}</span>
              </a>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
