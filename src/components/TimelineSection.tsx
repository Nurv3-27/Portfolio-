import { hasText } from '../utils/portfolio';
import { Reveal } from './Reveal';

export interface TimelineEntry {
  title: string;
  subtitle?: string;
  period?: string;
  details?: string;
}

interface TimelineSectionProps {
  id: string;
  index: string;
  heading: string;
  items: TimelineEntry[];
}

export function TimelineSection({ id, index, heading, items }: TimelineSectionProps) {
  if (items.length === 0) return null;

  const headingId = `${id}-heading`;

  return (
    <section
      id={id}
      aria-labelledby={headingId}
      className="mx-auto w-full max-w-5xl border-t border-[#E4E4E7] px-6 py-16 md:px-10 md:py-20 dark:border-[#23232A]"
    >
      <Reveal>
        <div className="mb-8">
          <p className="font-mono text-xs tabular-nums text-[#9F1239] dark:text-[#E11D48]">
            {index}
          </p>
          <h2
            id={headingId}
            className="mt-1.5 text-2xl font-semibold tracking-tight text-[#09090B] md:text-3xl dark:text-[#F4F4F5]"
          >
            {heading}
          </h2>
        </div>
      </Reveal>

      <ol className="divide-y divide-[#E4E4E7] border-t border-b border-[#E4E4E7] dark:divide-[#23232A] dark:border-[#23232A]">
        {items.map((item, idx) => {
          const showPeriod = hasText(item.period);
          const showSubtitle = hasText(item.subtitle);
          const showDetails = hasText(item.details);

          return (
            <li key={`${item.title}-${idx}`}>
              <Reveal delayMs={Math.min(idx * 45, 180)}>
                <div className="grid gap-2 py-6 md:grid-cols-12 md:gap-8">
                  {showPeriod && (
                    <div className="font-mono text-xs tabular-nums text-[#71717A] md:col-span-3 md:pt-1 dark:text-[#A1A1AA]">
                      {item.period!.trim()}
                    </div>
                  )}

                  <div className={showPeriod ? 'md:col-span-9' : 'md:col-span-12'}>
                    <h3 className="text-base font-semibold tracking-tight text-[#09090B] md:text-lg dark:text-[#F4F4F5]">
                      {item.title}
                    </h3>

                    {showSubtitle && (
                      <p className="mt-1 text-sm font-medium text-[#52525B] dark:text-[#A1A1AA]">
                        {item.subtitle!.trim()}
                      </p>
                    )}

                    {showDetails && (
                      <p className="mt-2.5 max-w-2xl text-[15px] leading-relaxed text-[#52525B] dark:text-[#A1A1AA]">
                        {item.details!.trim()}
                      </p>
                    )}
                  </div>
                </div>
              </Reveal>
            </li>
          );
        })}
      </ol>
    </section>
  );
}
