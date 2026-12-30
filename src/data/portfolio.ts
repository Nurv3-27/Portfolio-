/**
 * Single Source of Truth for your entire portfolio.
 *
 * How this template works:
 * - Edit only this file to build out your portfolio incrementally.
 * - Any empty array (`[]`) hides that entire section, its spacing, and its nav link.
 * - Any empty string (`""`) or omitted optional field collapses cleanly with zero leftover whitespace.
 * - Sections auto-number sequentially (`01 //`, `02 //`, ...) based only on non-empty data.
 */

export interface Profile {
  /** Short corner mark shown in the navbar (e.g. "YN_", "AK_") */
  monogram: string;
  /** Full name displayed in the hero and footer copyright line */
  name: string;
  /** Primary title or specialization */
  role: string;
  /** Optional location line (e.g. "San Francisco, CA") — hidden when empty */
  location?: string;
  /** Optional short availability indicator (e.g. "Available for Summer 2027") — hidden when empty */
  status?: string;
  /** Optional concise introduction — hidden when empty */
  bio?: string;
  /** Optional contact email enabling the Copy Email button — hidden when empty */
  email?: string;
  /** Optional link to a hosted PDF or resume page — hidden when empty */
  resumeUrl?: string;
}

export interface SocialLink {
  label: string;
  url: string;
}

export interface Project {
  id: string;
  title: string;
  summary: string;
  /** Optional tech stack labels — rendered as clean inline metadata */
  tags?: string[];
  /** Optional filter category. Filter bar appears automatically when 2+ distinct categories exist. */
  category?: string;
  /** Optional preview image path or URL — zero blank frame when omitted */
  image?: string;
  /** Optional frontend / main repository link */
  repoUrl?: string;
  /** Optional separate backend or service repository link */
  backendUrl?: string;
  /** Optional deployed demo or live URL */
  liveUrl?: string;
  /** Optional concise bullet points shown on the card and modal */
  highlights?: string[];
  /** Optional deep-dive notes. Clicking the card opens a detail modal only when this is non-empty. */
  architectureNotes?: string;
}

export interface SkillGroup {
  group: string;
  items: string[];
}

export interface ExperienceItem {
  role: string;
  organization: string;
  period: string;
  details?: string;
}

export interface AchievementItem {
  title: string;
  subtitle?: string;
  year?: string;
}

export interface PortfolioConfig {
  profile: Profile;
  socials: SocialLink[];
  projects: Project[];
  skills: SkillGroup[];
  experience: ExperienceItem[];
  achievements: AchievementItem[];
}

export const portfolio: PortfolioConfig = {
  profile: {
    monogram: 'YN_',
    name: 'Your Name',
    role: 'Your Role / Specialization',
    location: '',
    status: '',
    bio: '',
    email: '',
    resumeUrl: '',
  },

  // Leave empty [] to hide social links from the footer.
  socials: [
    // { label: 'GitHub', url: 'https://github.com/your-username' },
    // { label: 'LinkedIn', url: 'https://linkedin.com/in/your-username' },
    // { label: 'X / Twitter', url: 'https://x.com/your-username' },
  ],

  // Add projects one by one. Leave optional fields empty "" or omit them to collapse them completely.
  projects: [
    {
      id: 'sample-project',
      title: 'Sample Project',
      summary:
        'A concise description of what you built, the problem it solves, and your key engineering decisions.',
      tags: ['TypeScript', 'React'],
    },
    /*
    {
      id: 'full-example-project',
      title: 'Distributed Task Scheduler',
      summary: 'Fault-tolerant job queue with priority lanes, retries, and idempotent worker leases.',
      tags: ['Go', 'PostgreSQL', 'Redis', 'React'],
      category: 'Systems',
      image: '/images/scheduler-preview.png',
      repoUrl: 'https://github.com/your-username/scheduler',
      backendUrl: 'https://github.com/your-username/scheduler-api',
      liveUrl: 'https://scheduler.example.com',
      highlights: [
        'Sub-15ms median dispatch latency across 10k queued jobs.',
        'At-least-once delivery with transactional outbox deduplication.',
      ],
      architectureNotes:
        'Workers claim leases with SELECT ... FOR UPDATE SKIP LOCKED so horizontal replicas never contend on the same partition.\n\nA lightweight reaper sweeps expired leases every 5 seconds and moves poisoned payloads to a dead-letter table after 5 exponential backoff attempts.',
    },
    */
  ],

  // Leave empty [] to hide the Skills section.
  skills: [
    {
      group: 'Core Stack',
      items: ['TypeScript', 'React', 'Node.js'],
    },
    /*
    {
      group: 'Backend & Data',
      items: ['Go', 'Python', 'PostgreSQL', 'Redis'],
    },
    {
      group: 'Infrastructure',
      items: ['Docker', 'Linux', 'GitHub Actions', 'Terraform'],
    },
    */
  ],

  // Leave empty [] to hide the Experience section and its nav link.
  experience: [
    /*
    {
      role: 'Software Engineering Intern',
      organization: 'Acme Corp',
      period: '2026 — Present',
      details: 'Built streaming ingestion workers and reduced API tail latency across core endpoints.',
    },
    */
  ],

  // Leave empty [] to hide the Achievements section and its nav link.
  achievements: [
    /*
    {
      title: 'First Place — Systems Hackathon',
      subtitle: 'Built a real-time log analyzer over WebSockets in 24 hours.',
      year: '2026',
    },
    */
  ],
};
