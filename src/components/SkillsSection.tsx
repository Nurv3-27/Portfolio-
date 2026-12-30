import type { SkillGroup } from '../data/portfolio';
import { getAdaptiveGridClass } from '../utils/portfolio';
import { Reveal } from './Reveal';

interface SkillsSectionProps {
  index: string;
  groups: SkillGroup[];
}

export function SkillsSection({ index, groups }: SkillsSectionProps) {
  if (groups.length === 0) return null;

  const gridClass = getAdaptiveGridClass(groups.length);

  return (
    <section
      id="skills"
      aria-labelledby="skills-heading"
      className="mx-auto w-full max-w-5xl border-t border-[#E4E4E7] px-6 py-16 md:px-10 md:py-20 dark:border-[#23232A]"
    >
      <Reveal>
        <div className="mb-8">
          <p className="font-mono text-xs tabular-nums text-[#9F1239] dark:text-[#E11D48]">
            {index}
          </p>
          <h2
            id="skills-heading"
            className="mt-1.5 text-2xl font-semibold tracking-tight text-[#09090B] md:text-3xl dark:text-[#F4F4F5]"
          >
            Skills
          </h2>
        </div>
      </Reveal>

      <div className={`grid gap-6 ${gridClass}`}>
        {groups.map((group, idx) => (
          <Reveal key={group.group} delayMs={Math.min(idx * 50, 200)} className="h-full">
            <div className="flex h-full flex-col rounded-lg border border-[#E4E4E7] bg-white p-6 transition-colors duration-200 hover:border-[#9F1239]/60 dark:border-[#23232A] dark:bg-[#111115] dark:hover:border-[#E11D48]/60">
              <h3 className="text-sm font-semibold tracking-tight text-[#09090B] dark:text-[#F4F4F5]">
                {group.group}
              </h3>

              <div className="mt-3 flex flex-wrap items-center gap-x-2.5 gap-y-1.5 font-mono text-xs leading-relaxed text-[#52525B] dark:text-[#A1A1AA]">
                {group.items.map((item, itemIdx) => (
                  <span key={`${item}-${itemIdx}`} className="inline-flex items-center gap-2.5">
                    {itemIdx > 0 && (
                      <span aria-hidden="true" className="text-[#D4D4D8] dark:text-[#3F3F46]">
                        /
                      </span>
                    )}
                    <span>{item}</span>
                  </span>
                ))}
              </div>
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
