import { ArrowDownRight, Check, Copy, FileText } from 'lucide-react';
import { useEffect, useRef, useState } from 'react';
import type { Profile } from '../data/portfolio';
import { hasText, isSafeHref } from '../utils/portfolio';

interface HeroProps {
  profile: Profile;
  hasProjects: boolean;
}

export function Hero({ profile, hasProjects }: HeroProps) {
  const [copied, setCopied] = useState(false);
  const resetTimerRef = useRef<number | null>(null);

  const showStatus = hasText(profile.status);
  const showLocation = hasText(profile.location);
  const showBio = hasText(profile.bio);
  const showEmail = hasText(profile.email);
  const showResume = isSafeHref(profile.resumeUrl);
  const hasActions = hasProjects || showEmail || showResume;

  useEffect(() => {
    return () => {
      if (resetTimerRef.current !== null) {
        window.clearTimeout(resetTimerRef.current);
      }
    };
  }, []);

  const handleCopyEmail = async () => {
    if (!showEmail) return;
    const value = profile.email!.trim();
    try {
      await navigator.clipboard.writeText(value);
      setCopied(true);
    } catch {
      const textarea = document.createElement('textarea');
      textarea.value = value;
      textarea.setAttribute('readonly', '');
      textarea.style.position = 'fixed';
      textarea.style.opacity = '0';
      document.body.appendChild(textarea);
      textarea.select();
      document.execCommand('copy');
      document.body.removeChild(textarea);
      setCopied(true);
    }

    if (resetTimerRef.current !== null) {
      window.clearTimeout(resetTimerRef.current);
    }
    resetTimerRef.current = window.setTimeout(() => setCopied(false), 2000);
  };

  return (
    <section
      id="top"
      className="mx-auto w-full max-w-5xl px-6 pb-16 pt-20 md:px-10 md:pb-24 md:pt-28"
    >
      <div className="max-w-3xl">
        {showStatus && (
          <div className="animate-hero-in mb-6 inline-flex items-center rounded-full border border-[#9F1239]/30 bg-[#9F1239]/8 px-3.5 py-1 font-mono text-xs text-[#9F1239] dark:border-[#E11D48]/35 dark:bg-[#9F1239]/15 dark:text-[#F43F5E]">
            {profile.status!.trim()}
          </div>
        )}

        <h1
          className="animate-hero-in text-balance font-semibold tracking-tight text-[#09090B] dark:text-[#F4F4F5]"
          style={{
            fontSize: 'clamp(2.35rem, 5.2vw, 4rem)',
            lineHeight: 1.08,
            animationDelay: showStatus ? '50ms' : '0ms',
          }}
        >
          {profile.name}
        </h1>

        <p
          className="animate-hero-in mt-4 text-lg font-normal text-[#52525B] md:text-xl dark:text-[#A1A1AA]"
          style={{ animationDelay: showStatus ? '100ms' : '50ms' }}
        >
          {profile.role}
          {showLocation && (
            <>
              <span aria-hidden="true" className="mx-2.5 text-[#A1A1AA] dark:text-[#52525B]">
                ·
              </span>
              <span className="font-mono text-sm text-[#71717A] dark:text-[#A1A1AA]">
                {profile.location!.trim()}
              </span>
            </>
          )}
        </p>

        {showBio && (
          <p
            className="animate-hero-in mt-6 max-w-2xl text-[15px] leading-relaxed text-[#52525B] md:text-base dark:text-[#A1A1AA]"
            style={{ animationDelay: showStatus ? '150ms' : '100ms' }}
          >
            {profile.bio!.trim()}
          </p>
        )}

        {hasActions && (
          <div
            className="animate-hero-in mt-9 flex flex-wrap items-center gap-3"
            style={{ animationDelay: showStatus ? '200ms' : '140ms' }}
          >
            {hasProjects && (
              <a
                href="#projects"
                className="inline-flex h-11 items-center gap-2 rounded-md bg-[#9F1239] px-5 text-sm font-medium text-[#F4F4F5] transition-colors duration-150 hover:bg-[#BE123C] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E11D48] focus-visible:ring-offset-2 focus-visible:ring-offset-[#FAFAFA] whitespace-nowrap shrink-0 dark:bg-[#9F1239] dark:hover:bg-[#E11D48] dark:focus-visible:ring-offset-[#09090B]"
              >
                <span>View Projects</span>
                <ArrowDownRight className="h-4 w-4" aria-hidden="true" />
              </a>
            )}

            {showEmail && (
              <button
                type="button"
                onClick={handleCopyEmail}
                className="inline-flex h-11 items-center gap-2 rounded-md border border-[#E4E4E7] bg-white px-5 text-sm font-medium text-[#09090B] transition-colors duration-150 hover:border-[#9F1239] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E11D48] focus-visible:ring-offset-2 focus-visible:ring-offset-[#FAFAFA] whitespace-nowrap shrink-0 dark:border-[#23232A] dark:bg-[#111115] dark:text-[#F4F4F5] dark:hover:border-[#E11D48] dark:focus-visible:ring-offset-[#09090B] cursor-pointer"
              >
                {copied ? (
                  <>
                    <Check className="h-4 w-4 text-[#9F1239] dark:text-[#E11D48]" aria-hidden="true" />
                    <span>Email Copied</span>
                  </>
                ) : (
                  <>
                    <Copy className="h-4 w-4 text-[#71717A] dark:text-[#A1A1AA]" aria-hidden="true" />
                    <span>Copy Email</span>
                  </>
                )}
              </button>
            )}

            {showResume && (
              <a
                href={profile.resumeUrl!.trim()}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex h-11 items-center gap-2 rounded-md border border-[#E4E4E7] bg-white px-5 text-sm font-medium text-[#09090B] transition-colors duration-150 hover:border-[#9F1239] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E11D48] focus-visible:ring-offset-2 focus-visible:ring-offset-[#FAFAFA] whitespace-nowrap shrink-0 dark:border-[#23232A] dark:bg-[#111115] dark:text-[#F4F4F5] dark:hover:border-[#E11D48] dark:focus-visible:ring-offset-[#09090B]"
              >
                <FileText className="h-4 w-4 text-[#71717A] dark:text-[#A1A1AA]" aria-hidden="true" />
                <span>Resume</span>
              </a>
            )}
          </div>
        )}
      </div>
    </section>
  );
}
