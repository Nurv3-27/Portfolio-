import { ArrowUpRight } from 'lucide-react';
import type { SocialLink } from '../data/portfolio';

interface FooterProps {
  name: string;
  socials: SocialLink[];
}

export function Footer({ name, socials }: FooterProps) {
  const year = new Date().getFullYear();

  return (
    <footer className="mx-auto w-full max-w-5xl border-t border-[#E4E4E7] px-6 py-10 md:px-10 dark:border-[#23232A]">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <p className="font-mono text-xs tabular-nums text-[#71717A] dark:text-[#A1A1AA]">
          © {year} {name}
        </p>

        {socials.length > 0 && (
          <nav aria-label="Social links" className="flex flex-wrap items-center gap-6">
            {socials.map((social) => (
              <a
                key={`${social.label}-${social.url}`}
                href={social.url}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 font-mono text-xs text-[#52525B] transition-colors duration-150 hover:text-[#9F1239] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E11D48] whitespace-nowrap shrink-0 dark:text-[#A1A1AA] dark:hover:text-[#E11D48]"
              >
                <span>{social.label}</span>
                <ArrowUpRight className="h-3 w-3" aria-hidden="true" />
              </a>
            ))}
          </nav>
        )}
      </div>
    </footer>
  );
}
