/**
 * English content of the page (served at /en).
 * Mirrors hu.ts fact for fact; nothing may appear here that is not in the CV.
 * The phone number is deliberately omitted from the public page.
 */

import type { CV } from "@/content/types";

export const en: CV = {
  locale: "en",
  htmlLang: "en",
  ogLocale: "en_GB",
  path: "/en",
  languageCode: "EN",
  languageName: "English",
  sections: {
    profile: {
      id: "profile",
      label: "Profile",
      eyebrow: "Profile",
      title: "From business need to working solution",
    },
    competencies: {
      id: "competencies",
      label: "Competencies",
      eyebrow: "Core competencies",
      title: "Analysis and implementation, combined",
    },
    experience: {
      id: "experience",
      label: "Experience",
      eyebrow: "Professional experience",
      title: "Experience",
    },
    projects: {
      id: "projects",
      label: "Projects",
      eyebrow: "Selected projects and portfolio",
      title: "Projects and portfolio",
      intro:
        "The focus is on the new direction: an AI-driven workflow grounded in professional rules, and specification-driven application production.",
    },
    tools: {
      id: "tools",
      label: "Tools",
      eyebrow: "Tools and technologies",
      title: "Toolkit",
    },
    education: {
      id: "education",
      label: "Education",
      eyebrow: "Education, languages and other",
      title: "Education and languages",
    },
    contact: { id: "contact", label: "Contact", eyebrow: "Contact", title: "Let’s talk" },
  },
  ui: {
    skipToContent: "Skip to content",
    chaptersNav: "Chapters",
    chaptersMenu: "Chapters menu – current: {chapter}",
    introChapter: "Introduction",
    backToTop: "back to top",
    headerContact: "Contact",
    heroContact: "Get in touch",
    toProfile: "Continue to profile",
    opensInNewTab: "(opens in a new tab)",
    themeToDark: "Switch to dark theme",
    themeToLight: "Switch to light theme",
    themeDarkTitle: "Dark theme",
    themeLightTitle: "Light theme",
    languageSwitcher: "Language",
    workflowTitle: "Workflow",
    workflowBadge: "rule-driven AI",
    aiAsideLabel: "AI-driven workflow",
    aiAsideEyebrow: "New direction",
    aiAsideLink: "AI Workbench and Winzard →",
    references: "References:",
    earlierExperience: "Earlier technical and IT experience",
    privateRepo: "Private repository",
    tagsLabel: "Technologies and roles",
    projectCount: "{count} projects",
    scrollHint: "keep scrolling →",
    languagesTitle: "Languages",
    otherTitle: "Other",
    contactIntro: "Get in touch by email, or download the full CV as a PDF.",
    copyEmail: "Copy email address",
    copied: "Copied",
    builtWith: "Built with Next.js, TypeScript, Tailwind CSS and Motion",
  },
  name: "Richárd Hornyák",
  role: "Technical Business Analyst | Web and Low-code Developer",
  roleParts: ["Technical Business Analyst", "Web and Low-code Developer"],
  location: "Székesfehérvár / Budapest, Hungary",
  localities: ["Székesfehérvár", "Budapest"],
  email: "hornyak.richard94@gmail.com",
  github: { label: "github.com/hornyakr", href: "https://github.com/hornyakr" },
  cvPdf: {
    label: "Download CV (PDF)",
    href: "/Hornyak_Richard_CV_Technical_Business_Analyst_EN.pdf",
    fileName: "Hornyak_Richard_CV_Technical_Business_Analyst_EN.pdf",
  },
  metaDescription:
    "Technical Business Analyst with a web and low-code background: requirements, functional specifications, BPMN/UML models and delivery. Projects and client work.",
  valueProposition:
    "I elicit and refine business requirements, produce functional specifications, process and data models, and then either hand the solution over to the development team or build it myself.",
  stats: [
    {
      value: "5 years",
      label: "of experience",
      detail:
        "business administration, document management and internal enterprise systems, web applications",
    },
    {
      value: "2 + 2",
      label: "client and internal projects",
      detail: "at Spartan Code Zrt., from discovery to handover",
    },
    {
      value: "REST API",
      label: "document management integration",
      detail: "document management integrated via a REST API in a public-authority system",
    },
    {
      value: "4,500+",
      label: "commits on Winzard Platform",
      detail: "670+ merged PRs on my own application production platform",
    },
  ],
  workflowSteps: [
    "Requirements elicitation",
    "Specification",
    "Modelling",
    "Implementation",
    "Handover and testing",
  ],
  profile: {
    lead: "Technical Business Analyst with a web and low-code development background and five years of experience in business administration, document management and internal enterprise systems, as well as web applications.",
    body: [
      "Through client interviews and meetings I elicit and refine business requirements, produce functional specifications, process and data models, and then either hand the solution over to the development team or build it myself: currently in a JavaScript-based low-code framework with SQL, MongoDB and REST API integrations, previously in PHP/Symfony and JavaScript.",
      "I have designed and delivered several projects from discovery to handover.",
    ],
    aiNote:
      "I work with a self-built, AI-driven workflow grounded in professional rules, which makes my work more accurate and efficient from specification to testing.",
  },
  competencies: [
    {
      title: "Requirements elicitation",
      description:
        "Client interviews and meetings, requirements breakdown, acceptance criteria, backlog management.",
    },
    {
      title: "Specification",
      description:
        "Functional specifications, data model descriptions and development documentation.",
    },
    {
      title: "Modelling",
      description:
        "BPMN process models, UML, domain and relational data models, entity relationships.",
    },
    {
      title: "System logic",
      description: "Roles, permissions, status workflows, business rules and screen logic.",
    },
    {
      title: "Implementation",
      description:
        "JavaScript, SQL, MongoDB, REST API integrations, low-code workflows; previously PHP/Symfony, React.",
    },
    {
      title: "Handover and testing",
      description: "Developer handover, testing, UAT support and client demos.",
    },
  ],
  experience: [
    {
      company: "Spartan Code Zrt.",
      role: "Technical Business Analyst / Low-code Developer",
      period: "2024 – 2026",
      summary:
        "Gather requirements for document management, business administration and internal enterprise systems through client interviews and meetings; worked on 2 client and 2 internal projects to date.",
      highlights: [
        "Write functional specifications, data model descriptions and acceptance criteria; manage tasks in a Jira backlog and hand them over to the development team within an agile (Scrum) framework.",
        "Design domain and relational data models, status workflows, permission rules and user interfaces (Figma, draw.io).",
        "Implement forms, workflows and business logic in the company’s in-house, JavaScript-based low-code framework, and write SQL and MongoDB queries.",
        "Assess, implement and connect REST API integrations; integrated document management via a REST API in a public-authority system.",
        "Test the framework, propose fixes and improvements to it, and verify the fixes.",
        "Run client demos, hold technical meetings with partners, and support testing and user acceptance (UAT).",
      ],
    },
    {
      company: "Echobase Kft.",
      role: "Web Developer and Business Planner",
      period: "2021 – 2024",
      summary:
        "Developed the business concept and system design of web applications; broke requirements down into development tasks and prioritised them.",
      highlights: [
        "Also worked on implementation as a developer, coding web application features in PHP, Symfony, Twig, JavaScript and HTML.",
        "Built the QuizStar scoring system as a working front-end application with ViteJS, running in a local environment.",
        "Prepared business plans, prototypes, MVPs and pitch decks for startup and innovation projects; presented the plan for PropSetNet, a sales web application, to 5–10 investors as part of a university startup programme.",
      ],
      references: [
        { label: "quizstar.ebtest.hu", href: "https://quizstar.ebtest.hu" },
        { label: "auto-max.hu", href: "https://auto-max.hu" },
      ],
    },
  ],
  earlierExperience: [
    {
      company: "Flex (Flextronics) – Axis product line",
      role: "Diagnostic Operator / Technician",
      period: "2018 – 2020",
      description:
        "Diagnosis, fault-finding and repair of industrial and security IP cameras and other electronic products in a documented manufacturing environment.",
    },
    {
      company: "Gastland Flight Catering",
      role: "IT Administrator / Point of Contact",
      period: "2017 – 2018",
      description:
        "Windows and Linux support, hardware maintenance, end-user support, and support in setting up and running a Linux-based mail server.",
    },
  ],
  projectGroups: [
    {
      id: "ai",
      title: "AI-driven, rule-based development",
      intro:
        "Personal projects in which professional rules guide the work of AI agents from specification to testing.",
      featured: true,
      projects: [
        {
          title: "AI Workbench",
          tagline: "Rule-Driven AI Workflow",
          context: "Personal project, since October 2026",
          tags: ["Claude Code", "Codex", "MCP", "PostgreSQL", "TypeScript"],
          description:
            "Guides the work of AI agents through the development process along professional rules: ticketing, conflict handling for parallel sessions, rule gates, model selection, effort tracking, review and a learning loop. I evolved the first, file-based version (Markdown, YAML, scripts) into a PostgreSQL-based service and MCP server; Winzard is developed on it. My goal is to extend the approach to other professions.",
          isPrivate: true,
        },
        {
          title: "Winzard Platform",
          tagline: "Specification-Driven Application Production, from Discovery to Release",
          context: "Personal project, since July 2026",
          tags: ["TypeScript", "Next.js", "Prisma", "PostgreSQL", "Docker"],
          description:
            "The Winzard production pipeline and the Planner have merged into one platform with five subsystems: Planner, Production, Client Portal, Admin and Ticket Centre. In the Planner, the business specification is built from interviews in eleven approved phases; Production then generates the data model, permissions, workflows and tests from it in a verified way.",
          metrics: [
            { value: "4,500+", label: "commits" },
            { value: "670+", label: "merged PRs" },
            { value: "5", label: "subsystems in one platform" },
            { value: "34 h", label: "fastest discovery" },
          ],
          isPrivate: true,
          link: {
            label: "winzard-platform.vercel.app",
            href: "https://winzard-platform.vercel.app",
          },
        },
      ],
    },
    {
      id: "client",
      title: "Client and internal projects",
      intro: "Business analysis, design and delivery at Spartan Code Zrt.",
      projects: [
        {
          title: "Public-Authority Case Management System",
          tagline: "Transport Infrastructure",
          context: "Spartan Code Zrt., client project",
          tags: ["Business analysis", "Document management", "REST API integration"],
          description:
            "Large-scale public-authority case management system with several subsystems: a public client portal (also serving clients abroad) and an internal caseworker system. I mapped document management to the business requirements and integrated it via a REST API, so it follows each case across every subsystem.",
        },
        {
          title: "Project Planning Support System",
          tagline: "Independent design and delivery",
          context: "Spartan Code Zrt.",
          tags: ["Business analysis", "System design"],
          description:
            "A system for the structured registration of projects, applications and system components, which I designed and delivered from discovery to handover. It automatically generates documentation and diagrams from the recorded data.",
        },
      ],
    },
    {
      id: "references",
      title: "Client work and portfolio",
      intro: "Work built for clients and personal projects, all viewable live.",
      projects: [
        {
          title: "Pályáztatás",
          tagline: "Grant Tracking and Client Outreach System",
          context: "Client project, since December 2026",
          tags: ["Winzard", "Next.js", "Prisma", "PostgreSQL", "Tailwind CSS"],
          description:
            "Internal application for a grant-writing group: it finds companies that fit open calls, reaches out to them, measures the results and launches projects. The business specification was built in the Winzard Planner and the application is assembled from Winzard modules; the public site shows interactively how a call becomes a submitted application.",
          link: { label: "palyaztatas-uat.vercel.app", href: "https://palyaztatas-uat.vercel.app" },
          image: {
            src: "/projects/palyaztatas.webp",
            alt: "Pályáztatás landing page: finding the grant that fits your company",
          },
        },
        {
          title: "Ferenc Sipos, Painter",
          tagline: "Bilingual Gallery, Shop and Own Back Office",
          context: "Client website, 2026",
          tags: ["Next.js", "TypeScript", "Prisma", "PostgreSQL", "Vercel Blob"],
          description:
            "I migrated the full content of the old static site (93 paintings and 301 further works) to a new bilingual site, redirecting every old URL. Visitors can make an offer on a painting, buy it or commission a new one; the painter manages offers, orders and images in his own Studio back office.",
          link: { label: "siposferenc-web.vercel.app", href: "https://siposferenc-web.vercel.app" },
          image: {
            src: "/projects/sipos-ferenc.webp",
            alt: "Ferenc Sipos website hero: a framed painting on a dark wall",
          },
        },
        {
          title: "CityPlan",
          tagline: "Redesigned Website for an Urban Planning Practice",
          context: "Client website",
          tags: ["HTML", "CSS", "JavaScript", "No framework"],
          description:
            "A new responsive site that keeps the old content and URL structure, so existing links keep working. Vanilla HTML, CSS and JavaScript without a framework; a custom build script generates the pages, the sitemap and structured data, with legal notice, privacy and accessibility statements.",
          link: { label: "cityplan.hu", href: "https://cityplan.hu" },
          image: {
            src: "/projects/cityplan.webp",
            alt: "CityPlan landing page: regional and urban development and planning",
          },
        },
        {
          title: "Quiz Star",
          tagline: "Quizmaster Console with a Live Scoreboard",
          context: "Echobase Kft.",
          tags: ["React", "TypeScript", "Vite", "Redux Toolkit", "Tailwind CSS"],
          description:
            "A browser-based app for quiz nights at schools, companies or among friends. The quizmaster prepares the questions, adds the teams and keeps score; the scoreboard can be projected from a separate tab and updates along with the scoring. A game can be replayed in several sessions with different teams.",
          link: { label: "quizstar.ebtest.hu", href: "https://quizstar.ebtest.hu" },
          image: {
            src: "/projects/quizstar.webp",
            alt: "Quiz Star landing page: welcome screen with the Quiz Star logo",
          },
        },
        {
          title: "Real Estate Portal",
          tagline: "Public Portal and Internal CRM Concept",
          context: "Personal project",
          tags: ["Product and data model design", "React / Next.js"],
          description:
            "Working demo combining property search, agent and agency pages, and an internal CRM workspace in one system.",
          link: {
            label: "ingatlan-portal-five.vercel.app",
            href: "https://ingatlan-portal-five.vercel.app",
          },
          image: {
            src: "/projects/ingatlan-portal.webp",
            alt: "Real Estate Portal landing page with property search",
          },
        },
      ],
    },
  ],
  tools: [
    {
      title: "AI and automation",
      items: [
        "Claude Code",
        "Codex",
        "MCP servers",
        "Rule-driven orchestration of AI agents",
        "GitHub Actions",
      ],
      emphasis: true,
    },
    { title: "Analysis and design", items: ["Jira", "Confluence", "Figma", "draw.io"] },
    { title: "Methodology", items: ["Agile / Scrum", "BPMN", "UML", "UAT"] },
    {
      title: "Daily development",
      items: [
        "JavaScript",
        "SQL",
        "MongoDB",
        "REST API",
        "In-house low-code framework",
        "Git",
        "Postman",
      ],
    },
    {
      title: "Personal projects",
      items: [
        "TypeScript",
        "React",
        "Next.js",
        "Prisma",
        "PostgreSQL",
        "Docker",
        "Tailwind CSS",
        "Vitest",
        "Playwright",
      ],
    },
    {
      title: "Previous and supplementary",
      items: ["PHP", "Symfony", "Twig", "ViteJS", "Windows and Linux administration basics"],
    },
  ],
  education: [
    {
      institution: "Óbuda University, John von Neumann Faculty of Informatics",
      program: "Computer Engineering BSc – from 2017, not completed",
    },
    {
      institution: "Kölcsey Ferenc Grammar School, Budapest",
      program:
        "Hungarian–French bilingual programme, 2009–2015; secondary school leaving exam in IT",
    },
    {
      institution: "Városliget Hungarian–English Bilingual Primary School, Budapest",
      program: "Hungarian–English bilingual programme",
    },
  ],
  languages: [
    { name: "Hungarian", level: "native" },
    { name: "English", level: "B2 (upper intermediate)" },
    { name: "French", level: "basic" },
  ],
  other: ["Category B driving licence"],
  keywords: [
    "Technical Business Analyst",
    "business analysis",
    "requirements elicitation",
    "functional specification",
    "BPMN",
    "UML",
    "low-code",
    "JavaScript",
    "SQL",
    "REST API",
    "AI workflow",
  ],
};
