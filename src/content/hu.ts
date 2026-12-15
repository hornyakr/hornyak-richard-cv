/**
 * Az oldal magyar tartalma (a /  útvonalon).
 * Forrás: Hornyak_Richard_CV_Technical_Business_Analyst.pdf / .docx.
 * Csak a CV-ben szereplő tények és számok kerülhetnek ide.
 * A telefonszám szándékosan hiányzik: a publikus oldalon nem jelenik meg.
 */

import type { CV } from "@/content/types";

export const hu: CV = {
  locale: "hu",
  htmlLang: "hu",
  ogLocale: "hu_HU",
  path: "/",
  languageCode: "HU",
  languageName: "Magyar",
  sections: {
    profile: {
      id: "profil",
      label: "Profil",
      eyebrow: "Profil",
      title: "Az üzleti igénytől a működő megoldásig",
    },
    competencies: {
      id: "kompetenciak",
      label: "Kompetenciák",
      eyebrow: "Fő kompetenciák",
      title: "Egy kézben az elemzés és a megvalósítás",
    },
    experience: {
      id: "tapasztalat",
      label: "Tapasztalat",
      eyebrow: "Szakmai tapasztalat",
      title: "Tapasztalat",
    },
    projects: {
      id: "projektek",
      label: "Projektek",
      eyebrow: "Kiemelt projektek",
      title: "Projektek és portfólió",
      intro:
        "A hangsúly az új irányon: szakmai szabályokra épülő, AI-vezérelt munkafolyamat és specifikációvezérelt alkalmazásgyártás.",
    },
    tools: {
      id: "eszkozok",
      label: "Eszközök",
      eyebrow: "Eszközök és technológiák",
      title: "Eszköztár",
    },
    education: {
      id: "tanulmanyok",
      label: "Tanulmányok",
      eyebrow: "Tanulmányok, nyelvtudás és egyéb",
      title: "Tanulmányok és nyelvek",
    },
    contact: { id: "kapcsolat", label: "Kapcsolat", eyebrow: "Kapcsolat", title: "Beszéljünk!" },
  },
  ui: {
    skipToContent: "Ugrás a tartalomra",
    chaptersNav: "Fejezetek",
    chaptersMenu: "Fejezetek menü – most: {chapter}",
    introChapter: "Bevezető",
    backToTop: "az oldal tetejére",
    headerContact: "Kapcsolat",
    heroContact: "Kapcsolatfelvétel",
    toProfile: "Tovább a profilhoz",
    opensInNewTab: "(új lapon nyílik)",
    themeToDark: "Váltás sötét témára",
    themeToLight: "Váltás világos témára",
    themeDarkTitle: "Sötét téma",
    themeLightTitle: "Világos téma",
    languageSwitcher: "Nyelv",
    workflowTitle: "Munkafolyamat",
    workflowBadge: "szabályvezérelt AI",
    aiAsideLabel: "AI-vezérelt munkafolyamat",
    aiAsideEyebrow: "Új irány",
    aiAsideLink: "AI Workbench és Winzard →",
    references: "Referenciák:",
    earlierExperience: "Korábbi műszaki és informatikai tapasztalat",
    privateRepo: "Privát repó",
    tagsLabel: "Technológiák és szerepek",
    projectCount: "{count} projekt",
    scrollHint: "görgessen tovább →",
    languagesTitle: "Nyelvtudás",
    otherTitle: "Egyéb",
    contactIntro: "Keressen e-mailben, vagy töltse le a teljes önéletrajzot PDF-ben.",
    copyEmail: "E-mail-cím másolása",
    copied: "Kimásolva",
    builtWith: "Next.js, TypeScript, Tailwind CSS és Motion",
  },
  name: "Hornyák Richárd",
  role: "Technical Business Analyst | Web- és low-code fejlesztő",
  roleParts: ["Technical Business Analyst", "Web- és low-code fejlesztő"],
  location: "Székesfehérvár / Budapest",
  localities: ["Székesfehérvár", "Budapest"],
  email: "hornyak.richard94@gmail.com",
  github: { label: "github.com/hornyakr", href: "https://github.com/hornyakr" },
  cvPdf: {
    label: "CV letöltése (PDF)",
    href: "/Hornyak_Richard_CV_Technical_Business_Analyst.pdf",
    fileName: "Hornyak_Richard_CV_Technical_Business_Analyst.pdf",
  },
  metaDescription:
    "Technical Business Analyst web- és low-code fejlesztői háttérrel: igényfelmérés, specifikáció, BPMN/UML-modellezés és megvalósítás. Referenciák és projektek.",
  valueProposition:
    "Felmérem és pontosítom az üzleti igényeket, funkcionális specifikációt, folyamat- és adatmodellt készítek, majd a megoldást átadom a fejlesztőcsapatnak, vagy magam valósítom meg.",
  stats: [
    {
      value: "5 év",
      label: "tapasztalat",
      detail: "ügyviteli, iratkezelési és belső vállalati rendszerek, webalkalmazások",
    },
    {
      value: "2 + 2",
      label: "ügyfél- és belső projekt",
      detail: "a Spartan Code Zrt.-nél, felméréstől az átadásig",
    },
    {
      value: "REST API",
      label: "iratkezelés-integráció",
      detail: "egy hatósági rendszer iratkezelése REST API-n keresztül",
    },
    {
      value: "4 500+",
      label: "commit a Winzard Platformon",
      detail: "670+ elfogadott PR a saját alkalmazásgyártó platformon",
    },
  ],
  workflowSteps: [
    "Igényfelmérés",
    "Specifikáció",
    "Modellezés",
    "Megvalósítás",
    "Átadás és tesztelés",
  ],
  profile: {
    lead: "Technical Business Analyst vagyok, web- és low-code fejlesztői háttérrel, öt év tapasztalattal ügyviteli, iratkezelési és belső vállalati rendszerek, valamint webalkalmazások területén.",
    body: [
      "Megrendelői interjúkon és egyeztetéseken felmérem és pontosítom az üzleti igényeket, funkcionális specifikációt, folyamat- és adatmodellt készítek, majd a megoldást átadom a fejlesztőcsapatnak, vagy magam valósítom meg: jelenleg JavaScript-alapú low-code keretrendszerben SQL-lel, MongoDB-vel és REST API-integrációkkal, korábban PHP/Symfony és JavaScript környezetben fejlesztettem.",
      "Több projektet a felméréstől az átadásig én terveztem és valósítottam meg.",
    ],
    aiNote:
      "Saját fejlesztésű, szakmai szabályokra épülő AI-vezérelt munkafolyamattal dolgozom, amely a specifikációtól a tesztelésig pontosabbá és hatékonyabbá teszi a munkámat.",
  },
  competencies: [
    {
      title: "Igényfelmérés",
      description:
        "Megrendelői interjúk és egyeztetések, követelménybontás, elfogadási kritériumok, backlog-kezelés.",
    },
    {
      title: "Specifikáció",
      description: "Funkcionális specifikáció, adatmodell-leírás és fejlesztési dokumentáció.",
    },
    {
      title: "Modellezés",
      description:
        "BPMN-folyamatmodellek, UML, domain- és relációs adatmodellek, entitáskapcsolatok.",
    },
    {
      title: "Rendszerlogika",
      description:
        "Szerepkörök, jogosultságok, státuszfolyamatok, üzleti szabályok és képernyőlogika.",
    },
    {
      title: "Megvalósítás",
      description:
        "JavaScript, SQL, MongoDB, REST API-integrációk, low-code workflow-k; korábban PHP/Symfony, React.",
    },
    {
      title: "Átadás és tesztelés",
      description: "Fejlesztői átadás, tesztelés, UAT-támogatás és megrendelői bemutatók.",
    },
  ],
  experience: [
    {
      company: "Spartan Code Zrt.",
      role: "Technical Business Analyst / Low-code fejlesztő",
      period: "2024 – 2026",
      summary:
        "Megrendelői interjúkon és egyeztetéseken mérem fel iratkezelési, ügyviteli és belső vállalati rendszerek igényeit; eddig 2 ügyfél- és 2 belső projektben dolgoztam.",
      highlights: [
        "Funkcionális specifikációt, adatmodell-leírást és elfogadási kritériumokat készítek; a feladatokat Jira-backlogban kezelem, és agilis (Scrum) keretben adom át a fejlesztőcsapatnak.",
        "Domain- és relációs adatmodelleket, státuszfolyamatokat, jogosultsági szabályokat és felhasználói felületeket tervezek (Figma, draw.io).",
        "A cég saját fejlesztésű, JavaScript-alapú low-code keretrendszerében űrlapokat, workflow-kat és üzleti logikát implementálok; SQL- és MongoDB-lekérdezéseket írok.",
        "REST API-integrációkat mérek fel, implementálok és kötök be; egy hatósági rendszerben az iratkezelést REST API-n keresztül integráltam.",
        "Tesztelem a keretrendszert, javítási és fejlesztési javaslatokat teszek rá, majd ellenőrzöm a javításokat.",
        "Megrendelői bemutatókat tartok, technikai egyeztetéseket folytatok a partnerekkel, és támogatom a tesztelést és a felhasználói elfogadást (UAT).",
      ],
    },
    {
      company: "Echobase Kft.",
      role: "Webfejlesztő és üzleti tervező",
      period: "2021 – 2024",
      summary:
        "Webalkalmazások üzleti koncepcióját és rendszertervét dolgoztam ki; az igényeket fejlesztési feladatokra bontottam és priorizáltam.",
      highlights: [
        "Fejlesztőként a megvalósításban is dolgoztam: webalkalmazások funkcióit kódoltam PHP, Symfony, Twig, JavaScript és HTML környezetben.",
        "A QuizStar pontozórendszert működő frontend-alkalmazásként fejlesztettem le ViteJS-sel, helyi környezetben futtatva.",
        "Startup- és innovációs projektekhez üzleti terveket, prototípusokat, MVP-ket és pitch anyagokat készítettem; a PropSetNet értékesítési webalkalmazás tervét egyetemi startup-program keretében 5–10 befektető előtt mutattam be.",
      ],
      references: [
        { label: "quizstar.ebtest.hu", href: "https://quizstar.ebtest.hu" },
        { label: "auto-max.hu", href: "https://auto-max.hu" },
      ],
    },
  ],
  earlierExperience: [
    {
      company: "Flex (Flextronics) – Axis-termékvonal",
      role: "Diagnosztikai operátor, technikus",
      period: "2018 – 2020",
      description:
        "Ipari és biztonsági IP-kamerák, elektronikai termékek diagnosztizálása, hibakeresése és javítása dokumentált gyártási környezetben.",
    },
    {
      company: "Gastland Flight Catering",
      role: "Informatikai ügyintéző / kapcsolattartó",
      period: "2017 – 2018",
      description:
        "Windows- és Linux-környezet támogatása, géppark-karbantartás, felhasználói segítségnyújtás, Linux-alapú levelezőszerver üzembe helyezésének és üzemeltetésének támogatása.",
    },
  ],
  projectGroups: [
    {
      id: "ai",
      title: "AI-vezérelt, szabályalapú fejlesztés",
      intro:
        "Saját projektek, amelyekben a szakmai szabályok vezetik az AI-ágensek munkáját a specifikációtól a tesztelésig.",
      featured: true,
      projects: [
        {
          title: "AI Workbench",
          tagline: "Szabályvezérelt AI-munkafolyamat",
          context: "Saját projekt, 2026 októberétől",
          tags: ["Claude Code", "Codex", "MCP", "PostgreSQL", "TypeScript"],
          description:
            "AI-ágensek munkáját szakmai szabályok mentén vezeti végig a fejlesztési folyamaton: jegykezelés, párhuzamos munkamenetek ütközéskezelése, szabálykapuk, modellválasztás, ráfordítás-könyvelés, review és tanulási hurok. A fájlalapú első változatból (Markdown, YAML, szkriptek) PostgreSQL-alapú szolgáltatást és MCP-szervert építettem; a Winzard fejlesztése ezen fut. Célom a minta kiterjesztése más szakmákra.",
          isPrivate: true,
        },
        {
          title: "Winzard Platform",
          tagline: "Specifikációvezérelt alkalmazásgyártás, a felméréstől a kiadásig",
          context: "Saját projekt, 2026 júliusától",
          tags: ["TypeScript", "Next.js", "Prisma", "PostgreSQL", "Docker"],
          description:
            "A Winzard gyártási lánca és a Tervező egy platformba egyesült, öt alrendszerrel: Tervező, Gyártás, Megrendelői portál, Admin és Jegyközpont. A Tervezőben interjúkból, tizenegy jóváhagyott fázisban készül el az üzleti specifikáció; a Gyártás ebből ellenőrzötten állítja elő az adatmodellt, a jogosultságokat, a workflow-kat és a teszteket.",
          metrics: [
            { value: "4 500+", label: "commit" },
            { value: "670+", label: "elfogadott PR" },
            { value: "5", label: "alrendszer egy platformon" },
            { value: "34 óra", label: "a leggyorsabb felmérés" },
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
      title: "Ügyfél- és belső projektek",
      intro: "A Spartan Code Zrt.-nél végzett üzleti elemzés, tervezés és megvalósítás.",
      projects: [
        {
          title: "Hatósági ügyviteli rendszer",
          tagline: "Közlekedési infrastruktúra",
          context: "Spartan Code Zrt., ügyfélprojekt",
          tags: ["Üzleti elemzés", "Iratkezelés", "REST API-integráció"],
          description:
            "Nagyméretű hatósági ügyviteli rendszer több alrendszerrel: publikus ügyfélportál (külföldi ügyfeleknek is) és belső ügyintézői rendszer. Az iratkezelést az üzleti igényekhez igazítva képeztem le, és REST API-n keresztül integráltam a rendszerbe, így minden alrendszeren végigkíséri az ügyet.",
        },
        {
          title: "Projekttervezést támogató rendszer",
          tagline: "Önálló tervezés és megvalósítás",
          context: "Spartan Code Zrt.",
          tags: ["Üzleti elemzés", "Rendszertervezés"],
          description:
            "Projektek, alkalmazások és rendszerelemek strukturált nyilvántartására szolgáló rendszer, amelyet a felméréstől az átadásig én terveztem és valósítottam meg. A megoldás a rögzített adatokból automatikusan generál dokumentációt és diagramokat.",
        },
      ],
    },
    {
      id: "referenciak",
      title: "Referenciamunkák és portfólió",
      intro: "Megrendelőknek készült és saját munkák, amelyek élőben megnézhetők.",
      projects: [
        {
          title: "Pályáztatás",
          tagline: "Pályázatfigyelő és ügyfélkezelő rendszer",
          context: "Megrendelői projekt, 2026 decemberétől",
          tags: ["Winzard", "Next.js", "Prisma", "PostgreSQL", "Tailwind CSS"],
          description:
            "Belső alkalmazás egy pályázatíró cégcsoportnak: kiírt pályázatokhoz keres illő cégeket, megkeresi őket, méri az eredményt, és projektet indít. Az üzleti specifikáció a Winzard Tervezőjében készült, az alkalmazás a Winzard moduljaiból épül; a nyilvános oldal interaktívan mutatja be, hogyan lesz a kiírásból beadott pályázat.",
          link: { label: "palyaztatas-uat.vercel.app", href: "https://palyaztatas-uat.vercel.app" },
          image: {
            src: "/projects/palyaztatas.webp",
            alt: "A Pályáztatás nyitóoldala: „Megkeressük a pályázatot, amely a cégére illik”",
          },
        },
        {
          title: "Sipos Ferenc festő",
          tagline: "Kétnyelvű galéria, webshop és saját kezelőfelület",
          context: "Megrendelői weboldal, 2026",
          tags: ["Next.js", "TypeScript", "Prisma", "PostgreSQL", "Vercel Blob"],
          description:
            "A régi statikus oldal teljes tartalmát (93 festmény és 301 további munka) új, kétnyelvű oldalra költöztettem, a régi URL-ek átirányításával. A látogató ajánlatot tehet egy képre, megvásárolhatja, vagy egyedi képet rendelhet; a festő a saját Műterem-felületén kezeli az ajánlatokat, a rendeléseket és a képeket.",
          link: { label: "siposferenc-web.vercel.app", href: "https://siposferenc-web.vercel.app" },
          image: {
            src: "/projects/sipos-ferenc.webp",
            alt: "Sipos Ferenc weboldalának nyitóképe: „Gyere be, nézz körül nálam.”",
          },
        },
        {
          title: "CityPlan",
          tagline: "Településtervező iroda megújult weboldala",
          context: "Megrendelői weboldal",
          tags: ["HTML", "CSS", "JavaScript", "Keretrendszer nélkül"],
          description:
            "Új, reszponzív oldal a régi tartalommal és URL-szerkezettel, így a régi linkek sem törnek el. Natív HTML, CSS és JavaScript, keretrendszer nélkül; saját buildszkript állítja elő az oldalakat, az oldaltérképet és a strukturált adatokat, impresszummal, adatkezelési és akadálymentességi nyilatkozattal.",
          link: { label: "cityplan.hu", href: "https://cityplan.hu" },
          image: {
            src: "/projects/cityplan.webp",
            alt: "A CityPlan nyitóoldala: „Terület- és településfejlesztés, -rendezés”",
          },
        },
        {
          title: "Quiz Star",
          tagline: "Kvízmesteri pult élő ponttáblával",
          context: "Echobase Kft.",
          tags: ["React", "TypeScript", "Vite", "Redux Toolkit", "Tailwind CSS"],
          description:
            "Böngészőben futó alkalmazás iskolai, céges és baráti kvízestekhez. A kvízmester összeállítja a kérdéseket, felveszi a csapatokat és pontoz; a ponttábla külön lapon kivetíthető, és a pontozással együtt frissül. Egy játék több játékmenetben, más-más csapatokkal is lejátszható.",
          link: { label: "quizstar.ebtest.hu", href: "https://quizstar.ebtest.hu" },
          image: {
            src: "/projects/quizstar.webp",
            alt: "A Quiz Star nyitóoldala: „Üdv a Quiz Star Világában”",
          },
        },
        {
          title: "Ingatlan Portál",
          tagline: "Publikus portál és belső CRM-koncepció",
          context: "Saját projekt",
          tags: ["Termék- és adatmodell-tervezés", "React / Next.js"],
          description:
            "Működő demó: ingatlankereső, szakember- és irodaoldalak és belső CRM-munkatér egy rendszerben.",
          link: {
            label: "ingatlan-portal-five.vercel.app",
            href: "https://ingatlan-portal-five.vercel.app",
          },
          image: {
            src: "/projects/ingatlan-portal.webp",
            alt: "Az Ingatlan Portál nyitóoldala ingatlankeresővel",
          },
        },
      ],
    },
  ],
  tools: [
    {
      title: "AI és automatizálás",
      items: [
        "Claude Code",
        "Codex",
        "MCP-szerverek",
        "AI-ágensek szabályvezérelt irányítása",
        "GitHub Actions",
      ],
      emphasis: true,
    },
    { title: "Elemzés és tervezés", items: ["Jira", "Confluence", "Figma", "draw.io"] },
    { title: "Módszertan", items: ["Agile / Scrum", "BPMN", "UML", "UAT"] },
    {
      title: "Napi fejlesztés",
      items: [
        "JavaScript",
        "SQL",
        "MongoDB",
        "REST API",
        "Saját fejlesztésű low-code keretrendszer",
        "Git",
        "Postman",
      ],
    },
    {
      title: "Saját projektekben",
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
      title: "Korábbi és kiegészítő",
      items: ["PHP", "Symfony", "Twig", "ViteJS", "Windows- és Linux-üzemeltetési alapok"],
    },
  ],
  education: [
    {
      institution: "Óbudai Egyetem, Neumann János Informatikai Kar",
      program: "Mérnökinformatikus BSc – 2017-től, nem befejezett",
    },
    {
      institution: "Kölcsey Ferenc Gimnázium, Budapest",
      program: "Francia kéttannyelvű képzés, 2009–2015; informatika érettségi",
    },
    {
      institution: "Városligeti Magyar–Angol Két Tanítási Nyelvű Általános Iskola, Budapest",
      program: "Magyar–angol két tanítási nyelvű képzés",
    },
  ],
  languages: [
    { name: "Magyar", level: "anyanyelv" },
    { name: "Angol", level: "B2 (középfok)" },
    { name: "Francia", level: "alapszint" },
  ],
  other: ["B kategóriás jogosítvány"],
  keywords: [
    "Technical Business Analyst",
    "üzleti elemzés",
    "követelménykezelés",
    "funkcionális specifikáció",
    "BPMN",
    "UML",
    "low-code",
    "JavaScript",
    "SQL",
    "REST API",
    "AI-munkafolyamat",
  ],
};
