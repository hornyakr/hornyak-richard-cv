/**
 * Az oldal tartalmának típusai. Minden nyelvnek egy ilyen alakú tartalomfájlja van
 * (hu.ts, en.ts), így a komponensek nyelvtől függetlenek.
 */

export type Locale = "hu" | "en";

export type SectionKey =
  "profile" | "competencies" | "experience" | "projects" | "tools" | "education" | "contact";

export type SectionCopy = {
  /** Horgony az URL-ben (nyelvenként eltérhet). */
  id: string;
  /** Rövid név a navigációban. */
  label: string;
  eyebrow: string;
  title: string;
  intro?: string;
};

export type Link = {
  label: string;
  href: string;
};

export type Stat = {
  value: string;
  label: string;
  detail: string;
};

export type Competency = {
  title: string;
  description: string;
};

export type Experience = {
  company: string;
  role: string;
  period: string;
  summary: string;
  highlights: string[];
  references?: Link[];
};

export type EarlierExperience = {
  company: string;
  role: string;
  period: string;
  description: string;
};

export type ProjectMetric = {
  value: string;
  label: string;
};

export type Project = {
  /** Nyelvtől független azonosító: ez köti össze a magyar és az angol projektoldalt. */
  id: string;
  /** Az aloldal útvonalának utolsó tagja (nyelvenként eltérhet). */
  slug: string;
  title: string;
  tagline: string;
  /** Rövid leírás a főoldali kártyára és a keresőknek; a teljes szöveg a projektoldalon van. */
  highlight?: string;
  context: string;
  tags: string[];
  description: string;
  metrics?: ProjectMetric[];
  /** Privát repó: nincs link, csak a leírás. */
  isPrivate?: boolean;
  link?: Link;
  /** Nyitókép a futó oldalról (1280×800 WebP a `public/projects/` alatt). */
  image?: ProjectImage;
};

export type ProjectImage = {
  src: string;
  /** Screenshot of the site's dark theme; shown instead of `src` in dark mode. */
  darkSrc?: string;
  alt: string;
};

/** Egy projektoldal bővebb leírása (lásd project-details.ts). */
export type ProjectDetail = {
  metrics?: ProjectMetric[];
  /** Mikori és honnan való számok. */
  metricsNote?: string;
  sections: {
    id: string;
    title: string;
    paragraphs?: string[];
    items?: { term: string; text: string }[];
  }[];
};

export type ProjectGroup = {
  id: string;
  title: string;
  intro: string;
  featured?: boolean;
  projects: Project[];
};

export type ToolGroup = {
  title: string;
  items: string[];
  emphasis?: boolean;
};

export type Education = {
  institution: string;
  program: string;
};

export type Language = {
  name: string;
  level: string;
};

/** Felületi szövegek; a `{…}` helyőrzőket a komponensek töltik ki. */
export type UiCopy = {
  skipToContent: string;
  chaptersNav: string;
  /** `{chapter}` helyőrzővel. */
  chaptersMenu: string;
  introChapter: string;
  backToTop: string;
  headerContact: string;
  heroContact: string;
  toProfile: string;
  opensInNewTab: string;
  themeToDark: string;
  themeToLight: string;
  languageSwitcher: string;
  workflowTitle: string;
  workflowBadge: string;
  aiAsideLabel: string;
  aiAsideEyebrow: string;
  aiAsideLink: string;
  references: string;
  earlierExperience: string;
  privateRepo: string;
  tagsLabel: string;
  /** `{count}` helyőrzővel. */
  projectCount: string;
  /** Darabszámok betűvel, a 0–10 tartományban (pl. „két projekt”). */
  numberWords: string[];
  scrollHint: string;
  projectDetails: string;
  allProjects: string;
  previousProject: string;
  nextProject: string;
  /** Az előző és a következő projekt navigációjának neve. */
  projectPager: string;
  /** A projektoldal morzsamenüjének neve. */
  breadcrumb: string;
  projectContact: string;
  languagesTitle: string;
  otherTitle: string;
  contactIntro: string;
  copyEmail: string;
  copied: string;
  builtWith: string;
  /** Az animációk szüneteltetése és újraindítása (lábléc). */
  /** A lábléc jogi hivatkozásainak navigációs neve. */
  footerNav: string;
  pauseMotion: string;
  resumeMotion: string;
  /** A lábléc frissítési sora, `{date}` helyőrzővel. */
  updated: string;
};

export type CV = {
  locale: Locale;
  /** A <html lang> értéke. */
  htmlLang: string;
  /** Open Graph locale, pl. hu_HU. */
  ogLocale: string;
  /** Az oldal útvonala ezen a nyelven. */
  path: string;
  /** A projektoldalak közös útvonala ezen a nyelven. */
  projectsPath: string;
  /** A nyelv neve a nyelvváltóban (rövid és teljes). */
  languageCode: string;
  languageName: string;
  sections: Record<SectionKey, SectionCopy>;
  ui: UiCopy;
  name: string;
  role: string;
  roleParts: [string, string];
  /** A böngészőlap és a keresőtalálat címének szerep-része (a teljes cím kb. 60 karakter). */
  titleRole: string;
  /** Gyakori kérdések: önálló, idézhető válaszok (keresők és AI-asszisztensek is ezt olvassák). */
  faq: {
    id: string;
    eyebrow: string;
    title: string;
    items: { question: string; answer: string }[];
  };
  location: string;
  /** A település(ek) külön, a strukturált adathoz. */
  localities: string[];
  email: string;
  github: Link;
  cvPdf: Link & { fileName: string };
  valueProposition: string;
  /** Rövid keresőtalálati leírás (legfeljebb kb. 160 karakter). */
  metaDescription: string;
  stats: Stat[];
  workflowSteps: string[];
  profile: {
    lead: string;
    body: string[];
    aiNote: string;
  };
  competencies: Competency[];
  experience: Experience[];
  earlierExperience: EarlierExperience[];
  projectGroups: ProjectGroup[];
  tools: ToolGroup[];
  education: Education[];
  languages: Language[];
  other: string[];
  keywords: string[];
};
