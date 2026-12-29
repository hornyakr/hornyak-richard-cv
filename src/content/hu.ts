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
  projectsPath: "/projektek",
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
        "Ügyfél- és belső projektek, saját fejlesztések és élőben megnézhető referenciamunkák.",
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
    languageSwitcher: "Nyelv",
    workflowTitle: "Munkafolyamat",
    workflowBadge: "szabályvezérelt",
    aiAsideLabel: "Szabályvezérelt munkafolyamat",
    aiAsideEyebrow: "Új irány",
    aiAsideLink: "AI Workbench és Winzard →",
    references: "Referenciák:",
    earlierExperience: "Korábbi műszaki és informatikai tapasztalat",
    privateRepo: "Privát repó",
    tagsLabel: "Technológiák és szerepek",
    projectCount: "{count} projekt",
    numberWords: [
      "nulla",
      "egy",
      "két",
      "három",
      "négy",
      "öt",
      "hat",
      "hét",
      "nyolc",
      "kilenc",
      "tíz",
    ],
    scrollHint: "görgessen tovább →",
    projectDetails: "Részletek",
    allProjects: "Minden projekt",
    previousProject: "Előző projekt",
    nextProject: "Következő projekt",
    projectPager: "Lapozás a projektek között",
    breadcrumb: "Morzsamenü",
    projectContact: "Kérdése van a projektről?",
    languagesTitle: "Nyelvtudás",
    otherTitle: "Egyéb",
    contactIntro: "Keressen e-mailben, vagy töltse le a teljes önéletrajzot PDF-ben.",
    copyEmail: "E-mail-cím másolása",
    copied: "Kimásolva",
    builtWith: "Next.js, TypeScript, Tailwind CSS és Motion",
    footerNav: "Tájékoztatók és beállítások",
    pauseMotion: "Animációk szüneteltetése",
    resumeMotion: "Animációk indítása",
    updated: "Frissítve: {date}",
  },
  name: "Hornyák Richárd",
  role: "Technical Business Analyst | Web- és low-code fejlesztő",
  roleParts: ["Technical Business Analyst", "Web- és low-code fejlesztő"],
  titleRole: "Technical Business Analyst, low-code fejlesztő",
  faq: {
    id: "gyik",
    eyebrow: "Röviden",
    title: "Gyakori kérdések",
    items: [
      {
        question: "Ki Hornyák Richárd?",
        answer:
          "Hornyák Richárd (angol sorrendben Richárd Hornyák, ékezetek nélkül Richard Hornyak) Technical Business Analyst, web- és low-code fejlesztő Székesfehérvárról és Budapestről. Öt éve dolgozik ügyviteli, iratkezelési és belső vállalati rendszerek, valamint webalkalmazások területén.",
      },
      {
        question: "Miben tud segíteni egy projektben?",
        answer:
          "Megrendelői interjúkon feltárja az üzleti igényeket, ezekből funkcionális specifikációt, BPMN-folyamatmodellt és adatmodellt készít. A tervet átadja a fejlesztőcsapatnak, vagy maga fejleszti le: legutóbb a Spartan Code saját low-code keretrendszerében, a saját projektjeiben JavaScript és TypeScript környezetben. A felhasználói elfogadást (UAT) is támogatja.",
      },
      {
        question: "Milyen szakmai tapasztalata van?",
        answer:
          "2024 és 2026 között a Spartan Code Zrt.-nél volt Technical Business Analyst és low-code fejlesztő; két hatósági rendszerben teljes körű, jogszabálynak megfelelő iratkezelést alakított ki. 2021 és 2024 között az Echobase Kft.-nél webfejlesztőként és üzleti tervezőként dolgozott. Eddig tizenkilenc projektben vett részt: hét megrendelői, öt belső és hét saját projektben.",
      },
      {
        question: "Milyen eszközökkel és technológiákkal dolgozik?",
        answer:
          "Elemzéshez és tervezéshez Jira, Confluence, Figma és draw.io, módszertanban Agile/Scrum, BPMN, UML és UAT. Fejlesztésben JavaScript, SQL, MongoDB és REST API, a saját projektjeiben TypeScript, React, Next.js, Prisma és PostgreSQL.",
      },
    ],
  },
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
    "Az üzleti igényekből pontos specifikációt, folyamat- és adatmodellt készítek, a kész tervet pedig átadom a fejlesztőcsapatnak, vagy magam építem meg.",
  stats: [
    {
      value: "5 év",
      label: "tapasztalat",
      detail: "ügyviteli, iratkezelési és belső vállalati rendszerek, webalkalmazások",
    },
    {
      value: "19",
      label: "projekt",
      detail: "hét megrendelői, öt belső és hét saját",
    },
    {
      value: "REST API",
      label: "iratkezelés-integráció",
      detail: "két hatósági rendszerben, a jogszabályi előírások szerint",
    },
    {
      value: "1 100+",
      label: "beolvasztott PR a GitHubon",
      detail: "több mint hétezer commit, PR-alapú munka CI-ellenőrzéssel",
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
      "Megrendelői interjúkon tárom fel az üzleti igényeket, ezekből funkcionális specifikációt, folyamat- és adatmodellt készítek. A tervet átadom a fejlesztőcsapatnak, vagy magam fejlesztem le: legutóbb az előző munkahelyem JavaScript-alapú low-code keretrendszerében, SQL-lel, MongoDB-vel és REST API-kkal, korábban PHP/Symfony és JavaScript környezetben.",
      "Több projektet az első interjútól az élesítésig egyedül vittem végig.",
    ],
    aiNote:
      "Saját fejlesztésű, szakmai szabályokra épülő munkafolyamatban használok AI-eszközöket: a szabályaim szerint dolgoznak, az eredményt minden lépésben én ellenőrzöm és hagyom jóvá.",
  },
  competencies: [
    {
      title: "Igényfelmérés",
      description:
        "Interjúk és egyeztetések, követelménybontás, elfogadási kritériumok, backlog-kezelés.",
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
        "JavaScript, SQL, MongoDB, REST API-k, low-code workflow-k; korábban PHP/Symfony, React.",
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
        "Iratkezelési, ügyviteli és belső vállalati rendszerek igényeit tártam fel a megrendelőkkel; két megrendelői és két belső projektben dolgoztam.",
      highlights: [
        "Funkcionális specifikációt, adatmodell-leírást és elfogadási kritériumokat készítettem; a feladatokat Jira-backlogban kezeltem, és agilis (Scrum) keretben adtam át a fejlesztőcsapatnak.",
        "Domain- és relációs adatmodelleket, státuszfolyamatokat, jogosultsági szabályokat és felhasználói felületeket terveztem (Figma, draw.io).",
        "A cég saját, JavaScript-alapú low-code keretrendszerében űrlapokat, workflow-kat és üzleti logikát fejlesztettem; SQL- és MongoDB-lekérdezéseket írtam.",
        "REST API-kapcsolatokat terveztem és kötöttem be; két hatósági rendszerben teljes körű, jogszabálynak megfelelő iratkezelést alakítottam ki.",
        "Teszteltem a keretrendszert, hibákat és fejlesztési javaslatokat jeleztem, majd ellenőriztem a javításokat.",
        "Bemutatókat tartottam a megrendelőknek, technikai kérdésekben egyeztettem a partnerekkel, és támogattam a felhasználói elfogadást (UAT).",
      ],
    },
    {
      company: "Echobase Kft.",
      role: "Webfejlesztő és üzleti tervező",
      period: "2021 – 2024",
      summary:
        "Webalkalmazások üzleti koncepcióját és rendszertervét dolgoztam ki, az igényeket fejlesztési feladatokra bontottam és rangsoroltam. Három megrendelői és három belső projektben vettem részt.",
      highlights: [
        "A fejlesztésből is kivettem a részem: PHP, Symfony, Twig, JavaScript és HTML környezetben kódoltam funkciókat.",
        "A Quiz Star kvíz- és pontozóalkalmazást React, TypeScript és Vite alapon írtam meg.",
        "Startup- és innovációs projektekhez üzleti terveket, prototípusokat, MVP-ket és pitch anyagokat készítettem; a PropSetNet értékesítési webalkalmazás tervét egyetemi startup-program keretében öt–tíz befektető előtt mutattam be.",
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
          id: "ai-workbench",
          slug: "ai-workbench",
          title: "AI Workbench",
          tagline: "Szabályvezérelt AI-munkafolyamat",
          highlight:
            "AI-ágensek munkáját vezeti végig szakmai szabályok mentén a fejlesztésen, jegykezeléssel, ütközéskezeléssel és kötelező ellenőrzéssel.",
          context: "Saját projekt, 2026 októberétől",
          tags: ["Claude Code", "Codex", "MCP", "PostgreSQL", "TypeScript"],
          description:
            "AI-ágensek munkáját szakmai szabályok mentén vezeti végig a fejlesztési folyamaton: jegykezelés, párhuzamos munkamenetek ütközéskezelése, szabálykapuk, modellválasztás, ráfordítás-könyvelés, review és tanulási hurok.",
          isPrivate: true,
        },
        {
          id: "winzard-platform",
          slug: "winzard-platform",
          title: "Winzard Platform",
          tagline: "Specifikációvezérelt alkalmazásgyártás az interjútól a kiadásig",
          highlight:
            "Interjúkból jóváhagyott specifikáció készül, abból pedig automatikusan a dokumentáció és maga az alkalmazás.",
          context: "Saját projekt, 2026 júliusától",
          tags: ["TypeScript", "Next.js", "Prisma", "PostgreSQL", "Docker"],
          description:
            "A Winzard mindent egyetlen forrásból, a jóváhagyott üzleti specifikációból állít elő: automatikusan készül belőle a dokumentáció, majd maga az alkalmazás is. A gyártási lánc és a Tervező mára egy platformba egyesült.",
          metrics: [
            { value: "5 000+", label: "commit" },
            { value: "830+", label: "beolvasztott PR" },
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
      intro: "Üzleti elemzés, tervezés és fejlesztés a Spartan Code Zrt.-nél.",
      projects: [
        {
          id: "hatosagi-ugyviteli-rendszer",
          slug: "hatosagi-ugyviteli-rendszer",
          title: "Hatósági ügyviteli rendszer",
          tagline: "Közlekedési infrastruktúra",
          highlight:
            "Publikus ügyfélportál és belső ügyintézői felület több alrendszerrel. Az iratkezelést én térképeztem fel és fejlesztettem le.",
          context: "Spartan Code Zrt., ügyfélprojekt",
          tags: ["Üzleti elemzés", "Iratkezelés", "REST API-integráció"],
          description:
            "Nagyméretű hatósági ügyviteli rendszer több alrendszerrel: publikus ügyfélportál, amelyet külföldi ügyfelek is használhatnak, és belső felület az ügyintézőknek.",
        },
        {
          id: "erettsegi-nyilvantarto",
          slug: "erettsegi-nyilvantarto",
          title: "Érettségi-nyilvántartó rendszer",
          tagline: "Oktatási ágazat, bizalmas adatkezelés",
          highlight:
            "A magyar érettségi titkos nyilvántartása. Az iratkezelést a jogszabályok szerint én térképeztem fel és fejlesztettem le.",
          context: "Spartan Code Zrt., ügyfélprojekt",
          tags: ["Low-code", "Iratkezelés", "Jogszabályi megfelelés"],
          description:
            "A magyar érettségi titkos nyilvántartása, a jogszabályoknak megfelelő, teljes körű iratkezeléssel.",
        },
        {
          id: "projekttervezest-tamogato-rendszer",
          slug: "projekttervezest-tamogato-rendszer",
          title: "Projekttervezést támogató rendszer",
          tagline: "Önálló tervezés és fejlesztés",
          highlight:
            "Projektek, alkalmazások és rendszerelemek nyilvántartása, amelyből a dokumentáció és a diagramok maguktól készülnek.",
          context: "Spartan Code Zrt.",
          tags: ["Üzleti elemzés", "Rendszertervezés"],
          description:
            "Projektek, alkalmazások és rendszerelemek strukturált nyilvántartása, amelyet elejétől végéig én terveztem és fejlesztettem.",
        },
      ],
    },
    {
      id: "referenciak",
      title: "Referenciamunkák és portfólió",
      intro: "Megrendelőknek készült és saját munkák, amelyek élőben megnézhetők.",
      projects: [
        {
          id: "cegvarazs",
          slug: "cegvarazs",
          title: "Cégvarázs",
          tagline: "Szolgáltatói oldal és belső CRM, Winzarddal gyártva",
          highlight:
            "Szolgáltatói oldal, mögötte folyamatosan bővülő ügyviteli rendszerrel, amely az érdeklődőtől az ajánlaton és a szerződésen át a projektig követi az ügyfelet.",
          context: "Saját projekt, 2026 decemberétől",
          tags: ["Winzard", "Next.js", "Prisma", "PostgreSQL", "Tailwind CSS"],
          description:
            "Dokumentációt, folyamatfejlesztést, digitalizációt és egyedi szoftvert kínáló oldal, mögötte saját, folyamatosan bővülő ügyviteli rendszerrel. A CRM az érdeklődőtől az igényfelmérésen és az ajánlaton át a szerződésig és a projektig követi az ügyfelet, pályázatfigyeléssel, cégadatokkal és kampányokkal.",
          link: { label: "cegvarazs-uat.vercel.app", href: "https://cegvarazs-uat.vercel.app" },
          image: {
            src: "/projects/cegvarazs-light.webp",
            darkSrc: "/projects/cegvarazs-dark.webp",
            alt: "A Cégvarázs nyitóoldala: „Az első interjútól a működő rendszerig egy hónap”",
          },
        },
        {
          id: "artukor",
          slug: "artukor",
          title: "Ártükör",
          tagline: "Ajánlatkérés és tételes árösszehasonlítás, Winzarddal gyártva",
          context: "Saját projekt, 2026 decemberétől",
          tags: ["Winzard", "Next.js", "Prisma", "PostgreSQL", "Tailwind CSS"],
          description:
            "A megbízó kiírja a munkát, ajánlatot kér rá, és tételenként hasonlítja össze az árakat; ha részajánlatot is enged, tételenként más-más nyertest választhat. A specifikáció tizenkét területet fed le a kiírástól a jóváhagyáson, a szerződésen és a pénzügyön át a bizalmi funkciókig; a meghívásos Piactéren több cég dolgozik együtt.",
          link: { label: "artukor-uat.vercel.app", href: "https://artukor-uat.vercel.app" },
          image: {
            src: "/projects/artukor-light.webp",
            darkSrc: "/projects/artukor-dark.webp",
            alt: "Az Ártükör nyitóoldala: „Ebből ez lesz.”, középen egy kész konyha képével",
          },
        },
        {
          id: "munkahid",
          slug: "munkahid",
          title: "Munkahíd",
          tagline: "Toborzási és értékesítési rendszer munkáltatóknak, Winzarddal gyártva",
          context: "Saját projekt, 2026 decemberétől",
          tags: ["Winzard", "Next.js", "Prisma", "PostgreSQL", "Tailwind CSS"],
          description:
            "Munkáltatók és diákszövetkezetek állásait viszi el helyi közösségekbe, bármilyen munkakörre. A belső rendszer a partnerszerzéstől az ajánlaton, a szerződésen és az ellenőrzött álláson át a jóváhagyott kampányig és a havi riportig vezeti a munkát.",
          link: { label: "munkahid-uat.vercel.app", href: "https://munkahid-uat.vercel.app" },
          image: {
            src: "/projects/munkahid-light.webp",
            darkSrc: "/projects/munkahid-dark.webp",
            alt: "A Munkahíd nyitóoldala: felnyitott híd, egyik oldalán álláskereső, a másikon munkáltató",
          },
        },
        {
          id: "galerum",
          slug: "galerum",
          title: "Galerum",
          tagline: "Kurált online galéria és piactér kortárs művészeknek, Winzarddal gyártva",
          context: "Saját projekt, 2026 decemberétől",
          tags: ["Winzard", "Next.js", "Prisma", "PostgreSQL", "Tailwind CSS"],
          description:
            "Válogatott kortárs alkotások katalógusa, ahol a galéria aktívan segít eladni. A művészt kurátor veszi fel, az alkotásait ő tölti fel és ő ad rájuk árat; a katalógusba minden mű kurátori jóváhagyás után kerül, azzal együtt, hogy volt-e szerepe benne MI-nek. A specifikáció az érdeklődéstől a rendelésen, a fizetésen és a szállításon át a művész jutalékos elszámolásáig tart; a leírásra a galéria munkatársa kérhet MI-javaslatot.",
          link: { label: "galerum-uat.vercel.app", href: "https://galerum-uat.vercel.app" },
          image: {
            src: "/projects/galerum.webp",
            alt: "A Galerum nyitóoldala: „Válogatott kortárs művészet”",
          },
        },
        {
          id: "sipos-ferenc",
          slug: "sipos-ferenc",
          title: "Sipos Ferenc festő",
          tagline: "Kétnyelvű galéria, webshop és saját kezelőfelület",
          highlight:
            "A régi oldal teljes tartalmát új, kétnyelvű oldalra költöztettem. A látogató vásárolhat vagy egyedi képet rendelhet, a festő a saját felületén kezeli a rendeléseket és a képeket.",
          context: "Megrendelői weboldal, 2026",
          tags: ["Next.js", "TypeScript", "Prisma", "PostgreSQL", "Vercel Blob"],
          description:
            "A régi statikus oldal teljes tartalmát (kilencvenhárom festmény és háromszázegy további munka) új, kétnyelvű oldalra költöztettem, a régi URL-ek átirányításával. A látogató ajánlatot tehet egy képre, megvásárolhatja, vagy egyedi képet rendelhet; a festő a saját Műterem-felületén kezeli az ajánlatokat, a rendeléseket és a képeket.",
          link: { label: "siposferenc-web.vercel.app", href: "https://siposferenc-web.vercel.app" },
          image: {
            src: "/projects/sipos-ferenc.webp",
            alt: "Sipos Ferenc weboldalának nyitóképe: „Gyere be, nézz körül nálam.”",
          },
        },
        {
          id: "cityplan",
          slug: "cityplan",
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
          id: "quiz-star",
          slug: "quiz-star",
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
          id: "ingatlan-portal",
          slug: "ingatlan-portal",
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
            src: "/projects/ingatlan-portal-light.webp",
            darkSrc: "/projects/ingatlan-portal-dark.webp",
            alt: "Az Ingatlan Portál nyitóoldala ingatlankeresővel",
          },
        },
      ],
    },
  ],
  tools: [
    { title: "Elemzés és tervezés", items: ["Jira", "Confluence", "Figma", "draw.io"] },
    { title: "Módszertan", items: ["Agile / Scrum", "BPMN", "UML", "UAT"] },
    {
      title: "Munkahelyi fejlesztés",
      items: [
        "JavaScript",
        "SQL",
        "MongoDB",
        "REST API",
        "Spartan Code saját low-code keretrendszere",
        "Git",
        "Postman",
      ],
    },
    {
      title: "AI és automatizálás",
      items: [
        "Claude Code",
        "Codex",
        "MCP-szerverek",
        "Szabályvezérelt, ellenőrzött AI-használat",
        "GitHub Actions",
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
