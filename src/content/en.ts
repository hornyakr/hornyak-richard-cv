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
  projectsPath: "/en/projects",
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
      intro: "Client and internal projects, personal products, and client work you can view live.",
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
    languageSwitcher: "Language",
    workflowTitle: "Workflow",
    workflowBadge: "rule-driven",
    aiAsideLabel: "Rule-driven workflow",
    aiAsideEyebrow: "New direction",
    aiAsideLink: "AI Workbench and Winzard →",
    references: "References:",
    earlierExperience: "Earlier technical and IT experience",
    privateRepo: "Private repository",
    tagsLabel: "Technologies and roles",
    projectCount: "{count} projects",
    numberWords: [
      "zero",
      "one",
      "two",
      "three",
      "four",
      "five",
      "six",
      "seven",
      "eight",
      "nine",
      "ten",
    ],
    scrollHint: "keep scrolling →",
    projectDetails: "Details",
    allProjects: "All projects",
    previousProject: "Previous project",
    nextProject: "Next project",
    projectPager: "Browse projects",
    breadcrumb: "Breadcrumb",
    projectContact: "Questions about this project?",
    languagesTitle: "Languages",
    otherTitle: "Other",
    contactIntro: "Get in touch by email, or download the full CV as a PDF.",
    copyEmail: "Copy email address",
    copied: "Copied",
    builtWith: "Built with Next.js, TypeScript, Tailwind CSS and Motion",
    footerNav: "Notices and settings",
    pauseMotion: "Pause animations",
    resumeMotion: "Play animations",
    updated: "Updated: {date}",
  },
  name: "Richárd Hornyák",
  role: "Technical Business Analyst | Web and Low-code Developer",
  roleParts: ["Technical Business Analyst", "Web and Low-code Developer"],
  titleRole: "Technical Business Analyst, Low-code Developer",
  faq: {
    id: "faq",
    eyebrow: "In brief",
    title: "Frequently asked questions",
    items: [
      {
        question: "Who is Richárd Hornyák?",
        answer:
          "Richárd Hornyák (Hornyák Richárd in Hungarian name order, Richard Hornyak without accents) is a Technical Business Analyst and web and low-code developer based in Székesfehérvár and Budapest, Hungary. He has five years of experience in business administration, document management and internal enterprise systems, as well as web applications.",
      },
      {
        question: "How can he help on a project?",
        answer:
          "He uncovers business needs in client interviews and turns them into functional specifications, BPMN process models and data models. He hands the plan to the development team or builds it himself: most recently in Spartan Code’s in-house low-code framework, and in JavaScript and TypeScript in his personal projects. He also supports user acceptance testing (UAT).",
      },
      {
        question: "What professional experience does he have?",
        answer:
          "From 2024 to 2026 he was a Technical Business Analyst and low-code developer at Spartan Code Zrt., where he set up full, legally compliant document management in two public-authority systems. From 2021 to 2024 he worked as a web developer and business planner at Echobase Kft. He has worked on nineteen projects so far: seven client, five internal and seven personal.",
      },
      {
        question: "Which tools and technologies does he use?",
        answer:
          "For analysis and design: Jira, Confluence, Figma and draw.io; for methodology: Agile/Scrum, BPMN, UML and UAT. For development: JavaScript, SQL, MongoDB and REST APIs, and in his personal projects TypeScript, React, Next.js, Prisma and PostgreSQL.",
      },
    ],
  },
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
    "I turn business needs into precise specifications, process and data models, then hand the plan to the development team or build it myself.",
  stats: [
    {
      value: "5 years",
      label: "of experience",
      detail:
        "business administration, document management and internal enterprise systems, web applications",
    },
    {
      value: "19",
      label: "projects",
      detail: "seven client, five internal and seven personal",
    },
    {
      value: "REST API",
      label: "document management integration",
      detail: "in two public-authority systems, in line with the law",
    },
    {
      value: "1,100+",
      label: "merged PRs on GitHub",
      detail: "over seven thousand commits, PR-based work with CI checks",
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
      "I uncover business needs in client interviews and turn them into functional specifications, process and data models. I then hand the plan to the development team or develop it myself: most recently in my previous employer’s JavaScript-based low-code framework with SQL, MongoDB and REST APIs, previously in PHP/Symfony and JavaScript.",
      "I have taken several projects from the first interview to go-live on my own.",
    ],
    aiNote:
      "I use AI tools within a self-built workflow grounded in professional rules: they work to my rules, and I review and approve the result at every step.",
  },
  competencies: [
    {
      title: "Requirements elicitation",
      description:
        "Interviews and meetings, requirements breakdown, acceptance criteria, backlog management.",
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
        "JavaScript, SQL, MongoDB, REST APIs, low-code workflows; previously PHP/Symfony, React.",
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
        "Uncovered requirements for document management, business administration and internal enterprise systems with clients; worked on two client and two internal projects.",
      highlights: [
        "Wrote functional specifications, data model descriptions and acceptance criteria; managed tasks in a Jira backlog and handed them over to the development team within an agile (Scrum) framework.",
        "Designed domain and relational data models, status workflows, permission rules and user interfaces (Figma, draw.io).",
        "Built forms, workflows and business logic in the company’s in-house, JavaScript-based low-code framework, and wrote SQL and MongoDB queries.",
        "Designed and connected REST API links; set up full, legally compliant document management in two public-authority systems.",
        "Tested the framework, reported bugs and suggested improvements, then verified the fixes.",
        "Gave client demos, discussed technical questions with partners, and supported user acceptance testing (UAT).",
      ],
    },
    {
      company: "Echobase Kft.",
      role: "Web Developer and Business Planner",
      period: "2021 – 2024",
      summary:
        "Developed the business concept and system design of web applications, broke requirements down into development tasks and prioritised them. Took part in three client and three internal projects.",
      highlights: [
        "Also took on development, coding features in PHP, Symfony, Twig, JavaScript and HTML.",
        "Wrote the Quiz Star quiz and scoring application with React, TypeScript and Vite.",
        "Prepared business plans, prototypes, MVPs and pitch decks for startup and innovation projects; presented the plan for PropSetNet, a sales web application, to five to ten investors as part of a university startup programme.",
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
          id: "ai-workbench",
          slug: "ai-workbench",
          title: "AI Workbench",
          tagline: "Rule-Driven AI Workflow",
          highlight:
            "Guides the work of AI agents through development along professional rules, with ticketing, conflict handling and mandatory checks.",
          context: "Personal project, since October 2026",
          tags: ["Claude Code", "Codex", "MCP", "PostgreSQL", "TypeScript"],
          description:
            "Guides the work of AI agents through the development process along professional rules: ticketing, conflict handling for parallel sessions, rule gates, model selection, effort tracking, review and a learning loop.",
          isPrivate: true,
        },
        {
          id: "winzard-platform",
          slug: "winzard-platform",
          title: "Winzard Platform",
          tagline: "Specification-Driven Application Production, from Interview to Release",
          highlight:
            "Interviews become an approved specification, and from that the documentation and the application itself are generated automatically.",
          context: "Personal project, since July 2026",
          tags: ["TypeScript", "Next.js", "Prisma", "PostgreSQL", "Docker"],
          description:
            "Winzard produces everything from a single source, the approved business specification: first the documentation, then the application itself, both automatically. The production pipeline and the Planner have now merged into one platform.",
          metrics: [
            { value: "5,000+", label: "commits" },
            { value: "830+", label: "merged PRs" },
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
      intro: "Business analysis, design and development at Spartan Code Zrt.",
      projects: [
        {
          id: "hatosagi-ugyviteli-rendszer",
          slug: "public-authority-case-management",
          title: "Public-Authority Case Management System",
          tagline: "Transport Infrastructure",
          highlight:
            "A client portal and an internal caseworker interface. I mapped and developed the document management.",
          context: "Spartan Code Zrt., client project",
          tags: ["Business analysis", "Document management", "REST API integration"],
          description:
            "Large-scale public-authority case management system with several subsystems: a public client portal that also serves clients abroad, and an internal interface for caseworkers.",
        },
        {
          id: "erettsegi-nyilvantarto",
          slug: "school-leaving-exam-registry",
          title: "School-Leaving Exam Registry",
          tagline: "Education Sector, Confidential Data",
          highlight:
            "The secret registry of the Hungarian school-leaving exam. I mapped and developed its document management as the law requires.",
          context: "Spartan Code Zrt., client project",
          tags: ["Low-code", "Document management", "Legal compliance"],
          description:
            "The secret registry of the Hungarian school-leaving (matura) exam, with full document management that complies with the law.",
        },
        {
          id: "projekttervezest-tamogato-rendszer",
          slug: "project-planning-support-system",
          title: "Project Planning Support System",
          tagline: "Independent design and development",
          highlight:
            "A structured record of projects, applications and system components, from which documentation and diagrams are generated automatically.",
          context: "Spartan Code Zrt.",
          tags: ["Business analysis", "System design"],
          description:
            "A structured registry of projects, applications and system components, which I designed and built from start to finish.",
        },
      ],
    },
    {
      id: "references",
      title: "Client work and portfolio",
      intro: "Work built for clients and personal projects, all viewable live.",
      projects: [
        {
          id: "cegvarazs",
          slug: "cegvarazs",
          title: "Cégvarázs",
          tagline: "Service Website and Internal CRM, Built with Winzard",
          highlight:
            "A service website backed by a continuously growing business system that follows each client from lead through offer and contract to project.",
          context: "Personal project, since December 2026",
          tags: ["Winzard", "Next.js", "Prisma", "PostgreSQL", "Tailwind CSS"],
          description:
            "A website offering documentation, process improvement, digitalisation and custom software, backed by its own, continuously growing business system. The CRM follows each client from lead through needs assessment and offer to contract and project, with grant monitoring, company data and campaigns.",
          link: { label: "cegvarazs-uat.vercel.app", href: "https://cegvarazs-uat.vercel.app" },
          image: {
            src: "/projects/cegvarazs-light.webp",
            darkSrc: "/projects/cegvarazs-dark.webp",
            alt: "Cégvarázs landing page: from the first interview to a working system in one month",
          },
        },
        {
          id: "artukor",
          slug: "artukor",
          title: "Ártükör",
          tagline: "Requests for Quotes and Item-by-Item Price Comparison, Built with Winzard",
          context: "Personal project, since December 2026",
          tags: ["Winzard", "Next.js", "Prisma", "PostgreSQL", "Tailwind CSS"],
          description:
            "The client posts a job, requests quotes and compares prices item by item; if partial bids are allowed, each item can have a different winner. The specification covers twelve areas, from posting through approval, contracts and finance to trust features; on the invitation-only Marketplace several companies work together.",
          link: { label: "artukor-uat.vercel.app", href: "https://artukor-uat.vercel.app" },
          image: {
            src: "/projects/artukor-light.webp",
            darkSrc: "/projects/artukor-dark.webp",
            alt: "Ártükör landing page: “This becomes that”, with a finished kitchen in the middle",
          },
        },
        {
          id: "munkahid",
          slug: "munkahid",
          title: "Munkahíd",
          tagline: "Recruitment and Sales System for Employers, Built with Winzard",
          context: "Personal project, since December 2026",
          tags: ["Winzard", "Next.js", "Prisma", "PostgreSQL", "Tailwind CSS"],
          description:
            "It takes the vacancies of employers and student cooperatives to local communities, for any kind of job. The internal system guides the work from winning a partner through offer, contract and checked vacancy to an approved campaign and the monthly report.",
          link: { label: "munkahid-uat.vercel.app", href: "https://munkahid-uat.vercel.app" },
          image: {
            src: "/projects/munkahid-light.webp",
            darkSrc: "/projects/munkahid-dark.webp",
            alt: "Munkahíd landing page: an open bridge with a job seeker on one side and an employer on the other",
          },
        },
        {
          id: "galerum",
          slug: "galerum",
          title: "Galerum",
          tagline:
            "Curated Online Gallery and Marketplace for Contemporary Artists, Built with Winzard",
          context: "Personal project, since December 2026",
          tags: ["Winzard", "Next.js", "Prisma", "PostgreSQL", "Tailwind CSS"],
          description:
            "A catalogue of selected contemporary works where the gallery actively helps to sell. A curator admits each artist, who uploads the works and sets their prices; every work enters the catalogue only after curatorial approval, together with whether AI played a part in it. The specification runs from enquiry through order, payment and shipping to the artist's commission-based settlement; gallery staff can request an AI suggestion for the description.",
          link: { label: "galerum-uat.vercel.app", href: "https://galerum-uat.vercel.app" },
          image: {
            src: "/projects/galerum.webp",
            alt: "Galerum landing page: “Selected contemporary art”",
          },
        },
        {
          id: "sipos-ferenc",
          slug: "ferenc-sipos",
          title: "Ferenc Sipos, Painter",
          tagline: "Bilingual Gallery, Shop and Own Back Office",
          highlight:
            "I migrated the full content of the old site to a new bilingual one. Visitors can buy or commission a painting, and the painter manages orders and images in his own back office.",
          context: "Client website, 2026",
          tags: ["Next.js", "TypeScript", "Prisma", "PostgreSQL", "Vercel Blob"],
          description:
            "I migrated the full content of the old static site (ninety-three paintings and three hundred and one further works) to a new bilingual site, redirecting every old URL. Visitors can make an offer on a painting, buy it or commission a new one; the painter manages offers, orders and images in his own Studio back office.",
          link: { label: "siposferenc-web.vercel.app", href: "https://siposferenc-web.vercel.app" },
          image: {
            src: "/projects/sipos-ferenc.webp",
            alt: "Ferenc Sipos website hero: a framed painting on a dark wall",
          },
        },
        {
          id: "cityplan",
          slug: "cityplan",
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
          id: "quiz-star",
          slug: "quiz-star",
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
          id: "ingatlan-portal",
          slug: "real-estate-portal",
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
            src: "/projects/ingatlan-portal-light.webp",
            darkSrc: "/projects/ingatlan-portal-dark.webp",
            alt: "Real Estate Portal landing page with property search",
          },
        },
      ],
    },
  ],
  tools: [
    { title: "Analysis and design", items: ["Jira", "Confluence", "Figma", "draw.io"] },
    { title: "Methodology", items: ["Agile / Scrum", "BPMN", "UML", "UAT"] },
    {
      title: "Development at work",
      items: [
        "JavaScript",
        "SQL",
        "MongoDB",
        "REST API",
        "Spartan Code’s in-house low-code framework",
        "Git",
        "Postman",
      ],
    },
    {
      title: "AI and automation",
      items: [
        "Claude Code",
        "Codex",
        "MCP servers",
        "Rule-driven, reviewed use of AI",
        "GitHub Actions",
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
