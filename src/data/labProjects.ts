export interface LabProject {
  slug: string;
  year: string;
  titleKey: string;
  titleFallback: string;
  linkKey: string;
  linkFallback: string;
  href: string;
  ariaLabel: string;
  ariaLabelKey: string;
  featured?: boolean;
  wip?: boolean;
  longRunning?: boolean;
}

export const labProjects: LabProject[] = [
  {
    slug: "steady",
    year: "2026",
    titleKey: "lab.steady.title",
    titleFallback: "Steady - Daily Life Tracker App for Neurodivergents",
    linkKey: "lab.steady.link",
    linkFallback: "Read case\u00a0→",
    href: "/steady",
    ariaLabel: "Read case: Steady",
    ariaLabelKey: "lab.steady.aria",
    featured: true,
    longRunning: true,
  },
  {
    slug: "bivi",
    year: "2026",
    titleKey: "lab.bivi.title",
    titleFallback: "Bivi - Your Little Medication Sidekick",
    linkKey: "lab.bivi.link",
    linkFallback: "Visit site/app\u00a0→",
    href: "https://web-bivi.netlify.app/",
    ariaLabel: "Visit site/app: Bivi (opens in new tab)",
    ariaLabelKey: "lab.bivi.aria",
  },
  {
    slug: "autismeguiden",
    year: "2025/2026",
    titleKey: "lab.autismeguiden.title",
    titleFallback: "AutismeGuiden - Your guide to Autism and Neurodiversity",
    linkKey: "lab.autismeguiden.link",
    linkFallback: "Visit site (DK)\u00a0→",
    href: "https://autisme-guiden.netlify.app/",
    ariaLabel: "Visit site (DK): AutismeGuiden (opens in new tab)",
    ariaLabelKey: "lab.autismeguiden.aria",
  },
];
