import { Moon, Sun } from 'lucide-react';
import { useEffect, useState } from 'react';
import type { ActiveSection } from '../utils/portfolio';

interface NavbarProps {
  monogram: string;
  sections: ActiveSection[];
  isDark: boolean;
  onToggleTheme: () => void;
}

export function Navbar({ monogram, sections, isDark, onToggleTheme }: NavbarProps) {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <header
      className={`sticky top-0 z-40 w-full transition-colors duration-200 ${
        scrolled
          ? 'border-b border-[#E4E4E7] bg-[#FAFAFA]/90 backdrop-blur-md dark:border-[#23232A] dark:bg-[#09090B]/90'
          : 'border-b border-transparent bg-[#FAFAFA]/80 backdrop-blur-sm dark:bg-[#09090B]/80'
      }`}
    >
      <div className="mx-auto flex h-16 max-w-5xl items-center justify-between gap-6 px-6 md:px-10">
        {/* Zone 1: Monogram wordmark */}
        <a
          href="#top"
          className="font-mono text-sm font-medium tracking-tight text-[#09090B] transition-colors duration-150 hover:text-[#9F1239] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E11D48] focus-visible:ring-offset-2 focus-visible:ring-offset-[#FAFAFA] whitespace-nowrap shrink-0 dark:text-[#F4F4F5] dark:hover:text-[#E11D48] dark:focus-visible:ring-offset-[#09090B]"
        >
          {monogram}
        </a>

        {/* Zone 2: Dynamic section links (renders only non-empty sections) */}
        {sections.length > 0 && (
          <nav
            aria-label="Primary sections"
            className="hidden items-center gap-7 sm:flex"
          >
            {sections.map((section) => (
              <a
                key={section.id}
                href={`#${section.id}`}
                className="group relative py-1 text-sm font-medium text-[#52525B] transition-colors duration-150 hover:text-[#09090B] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E11D48] focus-visible:ring-offset-2 focus-visible:ring-offset-[#FAFAFA] whitespace-nowrap shrink-0 dark:text-[#A1A1AA] dark:hover:text-[#F4F4F5] dark:focus-visible:ring-offset-[#09090B]"
              >
                {section.label}
                <span
                  aria-hidden="true"
                  className="absolute inset-x-0 bottom-0 h-px origin-left scale-x-0 bg-[#E11D48] transition-transform duration-200 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-x-100"
                />
              </a>
            ))}
          </nav>
        )}

        {/* Zone 3: Theme toggle */}
        <button
          type="button"
          onClick={onToggleTheme}
          aria-label={isDark ? 'Switch to light theme' : 'Switch to dark theme'}
          className="inline-flex h-10 w-10 items-center justify-center rounded-md border border-[#E4E4E7] bg-white text-[#52525B] transition-colors duration-150 hover:border-[#9F1239] hover:text-[#09090B] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E11D48] focus-visible:ring-offset-2 focus-visible:ring-offset-[#FAFAFA] shrink-0 dark:border-[#23232A] dark:bg-[#111115] dark:text-[#A1A1AA] dark:hover:border-[#E11D48] dark:hover:text-[#F4F4F5] dark:focus-visible:ring-offset-[#09090B] cursor-pointer"
        >
          {isDark ? <Sun className="h-4 w-4" aria-hidden="true" /> : <Moon className="h-4 w-4" aria-hidden="true" />}
        </button>
      </div>

      {/* Compact single-row mobile jump bar when active sections exist */}
      {sections.length > 0 && (
        <nav
          aria-label="Section shortcuts"
          className="flex items-center gap-5 overflow-x-auto border-t border-[#E4E4E7]/70 px-6 py-2 sm:hidden dark:border-[#23232A]/70"
        >
          {sections.map((section) => (
            <a
              key={section.id}
              href={`#${section.id}`}
              className="py-1 font-mono text-xs text-[#52525B] transition-colors duration-150 hover:text-[#09090B] whitespace-nowrap shrink-0 dark:text-[#A1A1AA] dark:hover:text-[#F4F4F5]"
            >
              {section.label}
            </a>
          ))}
        </nav>
      )}
    </header>
  );
}
