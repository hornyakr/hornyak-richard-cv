import type { Locale, ProjectDetail } from "@/content/types";
import { typeset } from "@/lib/typography";

/**
 * A projektoldalak bővebb leírásai, projektazonosító szerint. Külön fájlban vannak, mert csak a
 * szerveren renderelt projektoldalnak kellenek, a kliensnek átadott tartalomba nem kerülnek be.
 * Bizalmas megrendelői munkánál csak az szerepelhet itt, ami máshol is nyilvános. A két nyelv
 * szakaszainak száma és sorrendje egyezzen: nyelvváltáskor erre áll vissza az olvasási hely.
 */
const details: Record<string, Record<Locale, ProjectDetail>> = {
  "ai-workbench": {
    hu: {
      sections: [
        {
          id: "feladat",
          title: "A feladat",
          paragraphs: [
            "Ha több AI-ágens dolgozik ugyanazon a kódon, könnyen felülírják egymást, elkerülik a szabályokat, és utólag nehéz megmondani, mi miért készült. Olyan rendet akartam, amelyben minden munkának van gazdája, nyoma és ellenőrzése.",
          ],
        },
        {
          id: "mukodes",
          title: "Mit tud a rendszer?",
          items: [
            {
              term: "Jegykezelés",
              text: "Minden munka jegyhez tartozik, saját állapottal, naplóval és eredménnyel.",
            },
            {
              term: "Ütközéskezelés",
              text: "Ha egy jegyen már dolgozik valaki, a munka alfeladatokra válik, és mindenki csak a saját fájljait módosíthatja.",
            },
            {
              term: "Szabálykapuk",
              text: "A szakmai szabályok a folyamat részei: ami nem felel meg, nem jut tovább.",
            },
            {
              term: "Modellválasztás és ráfordítás",
              text: "A feladathoz illő modell dolgozik, a felhasznált keret pedig követhető.",
            },
            {
              term: "Review",
              text: "Az elkészült munkát külön ellenőrzés nézi át, mielőtt késznek számít.",
            },
            {
              term: "Tanulási hurok",
              text: "A lezárt jegyek tanulságaiból szabályjavaslat készül, amelyet én hagyok jóvá.",
            },
          ],
        },
        {
          id: "megoldas",
          title: "Hogyan készült?",
          paragraphs: [
            "Az első változat fájlokból állt: Markdown, YAML és néhány szkript. Ebből lett PostgreSQL-alapú szolgáltatás és MCP-szerver, amelyhez a fejlesztőeszközök közvetlenül kapcsolódnak.",
          ],
        },
        {
          id: "allapot",
          title: "Hol tart most?",
          paragraphs: [
            "A Winzard fejlesztése ezen fut. A következő cél, hogy a minta más szakmákban is használható legyen. A kódtár nem nyilvános.",
          ],
        },
      ],
    },
    en: {
      sections: [
        {
          id: "brief",
          title: "The brief",
          paragraphs: [
            "When several AI agents work on the same code, they easily overwrite each other, bypass the rules, and it is hard to tell later why something was made. I wanted an order in which every piece of work has an owner, a trail and a check.",
          ],
        },
        {
          id: "features",
          title: "What does the system do?",
          items: [
            {
              term: "Ticketing",
              text: "Every piece of work belongs to a ticket with its own status, log and result.",
            },
            {
              term: "Conflict handling",
              text: "If someone is already working on a ticket, it splits into subtasks, and each session may change only its own files.",
            },
            {
              term: "Rule gates",
              text: "Professional rules are part of the process: what does not comply does not move on.",
            },
            {
              term: "Model choice and effort",
              text: "A model suited to the task does the work, and the budget used can be followed.",
            },
            {
              term: "Review",
              text: "A separate check examines finished work before it counts as done.",
            },
            {
              term: "Learning loop",
              text: "Lessons from closed tickets become rule proposals, which I approve.",
            },
          ],
        },
        {
          id: "approach",
          title: "How was it built?",
          paragraphs: [
            "The first version consisted of files: Markdown, YAML and a few scripts. It grew into a PostgreSQL-based service and an MCP server to which development tools connect directly.",
          ],
        },
        {
          id: "status",
          title: "Where does it stand?",
          paragraphs: [
            "Winzard is developed on it. The next goal is to make the pattern usable in other professions. The repository is private.",
          ],
        },
      ],
    },
  },
  "winzard-platform": {
    hu: {
      sections: [
        {
          id: "specifikacio",
          title: "Specifikáció",
          paragraphs: [
            "Rövid interjúkból és a meglévő anyagokból, tizenegy fázisban áll össze, mit kell tudnia a rendszernek. Minden fázist a megrendelő hagy jóvá, a hiányokat és az ellentmondásokat pedig ellenőrzés keresi meg.",
          ],
          items: [
            {
              term: "Célok és hatókör",
              text: "Mire való a program, mire terjed ki, és ki használja.",
            },
            {
              term: "Fogalomtár",
              text: "Minden fontos szónak egyetlen, közösen elfogadott jelentése van.",
            },
            {
              term: "Folyamatok és szabályok",
              text: "A lépések a kivételekkel, az üzleti szabályok döntési táblákkal.",
            },
            {
              term: "Funkciók, adatok, képernyők",
              text: "Rangsorolt funkciólista, leírt adatmezők és képernyőtervek.",
            },
          ],
        },
        {
          id: "dokumentumok",
          title: "Dokumentumok a specifikációból",
          paragraphs: [
            "A dokumentumokat nem kell külön megírni és karbantartani: a specifikációból készülnek, és ha az változik, újra előállnak.",
          ],
          items: [
            {
              term: "Funkcionális leírás",
              text: "Minden követelmény mellett ott áll az elfogadási feltétele és a tesztje.",
            },
            { term: "Diagramok", text: "UML-ábrák, folyamatábrák és az adatmodell rajza." },
            {
              term: "Nyomtatható változat",
              text: "Ugyanez a tartalom PDF-ben, azonosítható verzióval.",
            },
          ],
        },
        {
          id: "alkalmazas",
          title: "Alkalmazás a specifikációból",
          paragraphs: [
            "A jóváhagyott specifikációból a gyártási lánc állítja elő az alkalmazást, és közben ellenőrzi, hogy az eredmény megfelel-e a leírásnak.",
          ],
          items: [
            {
              term: "Adatmodell",
              text: "Adatbázis a specifikációban leírt adatkörökből és mezőkből.",
            },
            { term: "Jogosultságok", text: "Ki mit láthat és mit tehet, szerepkörönként." },
            {
              term: "Képernyők és műveletek",
              text: "A nyilvántartások kezelőfelülete és a mögöttük futó műveletek.",
            },
            {
              term: "Workflow-k",
              text: "A jóváhagyások és az állapotváltások a leírt sorrendben.",
            },
            {
              term: "Tesztek",
              text: "Az elfogadási feltételekből készülnek, így a követelményig visszakövethetők.",
            },
            {
              term: "Kézi munka",
              text: "A nyitóoldal, a menü és a különleges szabályok egyedi fejlesztéssel készülnek.",
            },
          ],
        },
        {
          id: "peldak",
          title: "Ami már így készült",
          paragraphs: [
            "A Cégvarázs, az Ártükör, a Munkahíd és a Galerum is ezen az úton jutott el a specifikációtól a működő alkalmazásig.",
          ],
        },
        {
          id: "alrendszerek",
          title: "Az öt alrendszer",
          items: [
            { term: "Tervező", text: "Itt készül el és kap jóváhagyást a specifikáció." },
            { term: "Gyártás", text: "Itt lesz belőle alkalmazás." },
            { term: "Megrendelői portál", text: "A megrendelő a saját projektjét követi." },
            { term: "Admin", text: "A platform működtetése és a hozzáférések kezelése." },
            { term: "Jegyközpont", text: "A fejlesztési munka jegyei és állapotuk egy helyen." },
          ],
        },
        {
          id: "allapot",
          title: "Hol tart most?",
          paragraphs: [
            "A nyilvános oldal megnézhető, a kódtár nem nyilvános. A platform folyamatosan fejlődik.",
          ],
        },
      ],
    },
    en: {
      sections: [
        {
          id: "specification",
          title: "Specification",
          paragraphs: [
            "Short interviews and existing material are turned, over eleven phases, into a description of what the system must do. The client approves every phase, and checks look for gaps and contradictions.",
          ],
          items: [
            {
              term: "Goals and scope",
              text: "What the software is for, what it covers and who uses it.",
            },
            {
              term: "Glossary",
              text: "Every important word has one meaning that everyone has accepted.",
            },
            {
              term: "Processes and rules",
              text: "The steps with their exceptions, and business rules as decision tables.",
            },
            {
              term: "Functions, data, screens",
              text: "A prioritised function list, described data fields and screen designs.",
            },
          ],
        },
        {
          id: "documents",
          title: "Documents from the specification",
          paragraphs: [
            "Documents do not have to be written and maintained separately: they are generated from the specification, and generated again when it changes.",
          ],
          items: [
            {
              term: "Functional description",
              text: "Every requirement stands next to its acceptance criteria and its test.",
            },
            {
              term: "Diagrams",
              text: "UML diagrams, process diagrams and a drawing of the data model.",
            },
            {
              term: "Printable version",
              text: "The same content as a PDF with an identifiable version.",
            },
          ],
        },
        {
          id: "application",
          title: "Application from the specification",
          paragraphs: [
            "The production pipeline builds the application from the approved specification and checks along the way that the result matches the description.",
          ],
          items: [
            {
              term: "Data model",
              text: "A database built from the data sets and fields in the specification.",
            },
            { term: "Permissions", text: "Who can see and do what, role by role." },
            {
              term: "Screens and operations",
              text: "The interface for the records and the operations behind it.",
            },
            { term: "Workflows", text: "Approvals and status changes in the order described." },
            {
              term: "Tests",
              text: "Derived from the acceptance criteria, so each can be traced to its requirement.",
            },
            {
              term: "Work done by hand",
              text: "The landing page, the menu and special rules are custom development.",
            },
          ],
        },
        {
          id: "examples",
          title: "Already built this way",
          paragraphs: [
            "Cégvarázs, Ártükör, Munkahíd and Galerum all travelled this path from specification to working application.",
          ],
        },
        {
          id: "subsystems",
          title: "The five subsystems",
          items: [
            { term: "Planner", text: "Where the specification is written and approved." },
            { term: "Production", text: "Where it becomes an application." },
            { term: "Client portal", text: "Clients follow their own project." },
            { term: "Admin", text: "Running the platform and managing access." },
            { term: "Ticket centre", text: "Development tickets and their status in one place." },
          ],
        },
        {
          id: "status",
          title: "Where does it stand?",
          paragraphs: [
            "The public website can be viewed; the repository is private. The platform is under continuous development.",
          ],
        },
      ],
    },
  },
  "hatosagi-ugyviteli-rendszer": {
    hu: {
      sections: [
        {
          id: "szerepem",
          title: "Az én részem",
          items: [
            {
              term: "Feltérképezés",
              text: "Az iratkezelés folyamatát az üzleti igényekből kiindulva írtam le.",
            },
            { term: "Fejlesztés", text: "A feltérképezett iratkezelést én fejlesztettem le." },
            {
              term: "Összekapcsolás",
              text: "REST API-n kötöttem a rendszerhez, így az ügy minden alrendszeren át követhető.",
            },
          ],
        },
        {
          id: "bizalmassag",
          title: "Bizalmasság",
          paragraphs: [
            "A munka megrendelőnek készült, ezért itt képernyőkép és további részlet nem szerepel.",
          ],
        },
      ],
    },
    en: {
      sections: [
        {
          id: "my-role",
          title: "My role",
          items: [
            {
              term: "Mapping",
              text: "I described the document management process, starting from the business requirements.",
            },
            { term: "Development", text: "I then developed the document management I had mapped." },
            {
              term: "Connection",
              text: "I linked it to the system through a REST API, so each case can be followed across every subsystem.",
            },
          ],
        },
        {
          id: "confidentiality",
          title: "Confidentiality",
          paragraphs: [
            "This was client work, so no screenshots or further details are shown here.",
          ],
        },
      ],
    },
  },
  "erettsegi-nyilvantarto": {
    hu: {
      sections: [
        {
          id: "szerepem",
          title: "Az én részem",
          items: [
            {
              term: "Nyilvántartás",
              text: "A rendszert a Spartan Code low-code keretrendszerében építettem fel.",
            },
            {
              term: "Az iratkezelés feltérképezése",
              text: "Végigvettem, milyen iratkezelést kíván meg a titkos nyilvántartás és a jogszabály.",
            },
            {
              term: "Az iratkezelés fejlesztése",
              text: "A feltérképezett folyamatot teljes körűen lefejlesztettem, és a nyilvántartáshoz kapcsoltam.",
            },
          ],
        },
        {
          id: "bizalmassag",
          title: "Bizalmasság",
          paragraphs: ["Képernyőkép és működési részlet az adatok jellege miatt nem szerepel itt."],
        },
      ],
    },
    en: {
      sections: [
        {
          id: "my-role",
          title: "My role",
          items: [
            { term: "Registry", text: "I built the system in Spartan Code’s low-code framework." },
            {
              term: "Mapping document management",
              text: "I worked out what document management the secret registry and the law require.",
            },
            {
              term: "Developing document management",
              text: "I developed the mapped process in full and connected it to the registry.",
            },
          ],
        },
        {
          id: "confidentiality",
          title: "Confidentiality",
          paragraphs: [
            "Because of the nature of the data, no screenshots or operating details are shown here.",
          ],
        },
      ],
    },
  },
  "projekttervezest-tamogato-rendszer": {
    hu: {
      sections: [
        {
          id: "feladat",
          title: "A feladat",
          paragraphs: [
            "A dokumentációt ne kelljen kézzel, a nyilvántartástól külön karbantartani.",
          ],
        },
        {
          id: "mukodes",
          title: "Mit tud a rendszer?",
          items: [
            {
              term: "Összekapcsolt adatok",
              text: "Látszik, melyik alkalmazás melyik projekthez tartozik, és milyen elemekből áll.",
            },
            { term: "Automatikus dokumentáció", text: "A leírás a rögzített adatokból készül." },
            { term: "Diagramok", text: "Az ábrák ugyanezekből az adatokból állnak elő." },
          ],
        },
      ],
    },
    en: {
      sections: [
        {
          id: "brief",
          title: "The brief",
          paragraphs: [
            "Documentation should not have to be maintained by hand, separately from the records.",
          ],
        },
        {
          id: "features",
          title: "What does the system do?",
          items: [
            {
              term: "Linked data",
              text: "It shows which application belongs to which project and which components it consists of.",
            },
            {
              term: "Automatic documentation",
              text: "The description is generated from the recorded data.",
            },
            { term: "Diagrams", text: "The diagrams come from the same data." },
          ],
        },
      ],
    },
  },
  cegvarazs: {
    hu: {
      metrics: [
        { value: "361 / 373", label: "tervezett funkció teljesen kész" },
        { value: "57", label: "nyilvántartás" },
        { value: "4 400+", label: "automatikus ellenőrzés" },
        { value: "16 nap", label: "a kezdéstől eddig az állapotig" },
      ],
      metricsNote: "2026. december 24-i állapot, a Cégvarázs nyitóoldala szerint.",
      sections: [
        {
          id: "feladat",
          title: "A feladat",
          paragraphs: [
            "Ami egy szolgáltató cégnél papíron, táblázatokban és levelekben él, az kerüljön egy helyre, és minden lépésnél látszódjon, kinél van a feladat és ki döntött róla.",
            "Ehhez két dolog kellett: egy nyilvános oldal, amely érthetően bemutatja a szolgáltatásokat és fogadja az érdeklődőket, mögötte pedig egy belső rendszer, amely az első megkereséstől a projektig végigviszi a munkát.",
          ],
        },
        {
          id: "szerepem",
          title: "Az én részem",
          items: [
            {
              term: "Igényfelmérés",
              text: "Interjúkban tisztáztam, mit kell tudnia a rendszernek, ki mit láthat benne, és mi történjen, ha egy lépés elakad.",
            },
            {
              term: "Specifikáció",
              text: "Ebből készült a részletes leírás: folyamatok, adatmodell, szerepkörök és jogosultságok. Az elemeit külön-külön hagytam jóvá.",
            },
            {
              term: "Megvalósítás és ellenőrzés",
              text: "A rendszert a saját platformommal, a Winzarddal gyártottam le, majd az automatikus ellenőrzések mellett ki is próbáltam.",
            },
          ],
        },
        {
          id: "mukodes",
          title: "Mit tud a rendszer?",
          items: [
            {
              term: "Értékesítés",
              text: "Érdeklődők, igények, konzultációs időpontok, igényfelmérések és ajánlatok egy sorban, a hozzájuk tartozó üzenetekkel és feladatokkal.",
            },
            {
              term: "Pályázatok",
              text: "Figyeli a felhívásokat és a változásaikat, rögzíti a feltételeket, és megmutatja, melyik cégnek melyik pályázat felelhet meg.",
            },
            {
              term: "Vállalkozások",
              text: "Cégadatok, kapcsolattartók, hozzájárulások és digitális felmérések egy adatlapon.",
            },
            {
              term: "Marketing",
              text: "Kampányok célcsoportokkal és céloldalakkal, valamint a partnerek ajánlásai és jutalékai.",
            },
            {
              term: "Szolgáltatás és projekt",
              text: "Szerződések, projektek, dokumentumok, díjszabások és számlák.",
            },
            {
              term: "Ügyfélportál",
              text: "Az ügyfél és a partner külön belépéssel, csak a saját ügyeit látja.",
            },
          ],
        },
        {
          id: "megoldas",
          title: "Hogyan készült?",
          paragraphs: [
            "Nem a kód volt az első lépés, hanem a jóváhagyott leírás. A Winzard ebből állította elő az adatmodellt, a képernyőket, a jogosultságokat és a munkafolyamatokat, a változtatások pedig ugyanezen az úton mennek végig.",
            "A gép előkészít, a döntés emberé: jóváhagyás nélkül semmi nem kerül be a rendszerbe. A gyártott részek mellé egyedi elemek is készültek, például a nyitóoldal és az űrlapok.",
          ],
        },
        {
          id: "allapot",
          title: "Hol tart most?",
          paragraphs: [
            "A fejlesztés 2026 decemberében kezdődött, és folyamatosan bővül. A még hátralévő funkciók egy része már működik, egyet tudatosan későbbre tettem.",
            "A nyilvános oldal bárki számára megnézhető, a belső rendszerbe meghívással lehet belépni.",
          ],
        },
      ],
    },
    en: {
      metrics: [
        { value: "361 / 373", label: "planned functions fully complete" },
        { value: "57", label: "registers" },
        { value: "4,400+", label: "automated checks" },
        { value: "16 days", label: "from the start to this status" },
      ],
      metricsNote: "Status on 24 December 2026, according to the Cégvarázs landing page.",
      sections: [
        {
          id: "brief",
          title: "The brief",
          paragraphs: [
            "Bring what a service company keeps on paper, in spreadsheets and in emails into one place, and show at every step who has the task and who made the decision.",
            "This took two things: a public website that explains the services clearly and receives enquiries, and behind it an internal system that carries the work from first contact to project.",
          ],
        },
        {
          id: "my-role",
          title: "My role",
          items: [
            {
              term: "Needs assessment",
              text: "In interviews I clarified what the system has to do, who may see what, and what should happen when a step gets stuck.",
            },
            {
              term: "Specification",
              text: "This became the detailed description: processes, data model, roles and permissions. I approved its elements one by one.",
            },
            {
              term: "Implementation and verification",
              text: "I produced the system with Winzard, my own platform, then tried it out myself alongside the automated checks.",
            },
          ],
        },
        {
          id: "features",
          title: "What does the system do?",
          items: [
            {
              term: "Sales",
              text: "Leads, needs, consultation slots, assessments and offers in one flow, with the related messages and tasks.",
            },
            {
              term: "Grants",
              text: "It monitors calls and their changes, records the conditions and shows which grant may suit which company.",
            },
            {
              term: "Companies",
              text: "Company data, contacts, consents and digital assessments on one record.",
            },
            {
              term: "Marketing",
              text: "Campaigns with target groups and landing pages, plus partner referrals and commissions.",
            },
            {
              term: "Services and projects",
              text: "Contracts, projects, documents, price lists and invoices.",
            },
            {
              term: "Client portal",
              text: "Clients and partners sign in separately and see only their own matters.",
            },
          ],
        },
        {
          id: "approach",
          title: "How was it built?",
          paragraphs: [
            "The first step was not code but an approved description. From it, Winzard produced the data model, screens, permissions and workflows, and every change follows the same path.",
            "The machine prepares, people decide: nothing enters the system without approval. Custom parts were built alongside the produced ones, such as the landing page and the forms.",
          ],
        },
        {
          id: "status",
          title: "Where does it stand?",
          paragraphs: [
            "Development began in December 2026 and the system keeps growing. Some of the remaining functions already work in part, and I deliberately postponed one.",
            "Anyone can view the public website; the internal system is by invitation.",
          ],
        },
      ],
    },
  },
  artukor: {
    hu: {
      sections: [
        {
          id: "feladat",
          title: "A feladat",
          paragraphs: [
            "Egy felújításnál vagy építkezésnél az ajánlatok más-más bontásban érkeznek, ezért nehéz őket összevetni. Az Ártükörben a megbízó írja ki a tételeket, és mindenki ugyanarra ad árat.",
          ],
        },
        {
          id: "mukodes",
          title: "Mit tud a rendszer?",
          items: [
            {
              term: "Kiírás",
              text: "A megbízó összeállítja a tételeket, és eldönti, ki láthatja a megbízást.",
            },
            {
              term: "Tételes összevetés",
              text: "Az árak egymás mellett látszanak, részajánlatnál tételenként választható nyertes.",
            },
            {
              term: "Zárt ajánlat",
              text: "Az árakat csak a megbízó látja, a határidő után. A vállalkozók egymásét soha.",
            },
            {
              term: "Szerződés és teljesítés",
              text: "A kiválasztás után jóváhagyás, szerződés, átvétel és elszámolás következik.",
            },
            {
              term: "Bizalom",
              text: "Értékelés a munka végén, vitás esetben szabályozott lezárás.",
            },
            { term: "Piactér", text: "Több cég dolgozhat együtt egy közös térben, meghívással." },
          ],
        },
        {
          id: "szerepkorok",
          title: "Ki mit lát?",
          items: [
            {
              term: "Megbízó",
              text: "A saját kiírásait, a rájuk érkezett ajánlatokat és a szerződéseit.",
            },
            { term: "Vállalkozó", text: "Csak a saját ajánlatait, szerződéseit és feladatait." },
            { term: "Csapattag", text: "A saját teendőit." },
          ],
        },
        {
          id: "megoldas",
          title: "Hogyan készült?",
          paragraphs: [
            "Előbb a specifikáció készült el, és csak a jóváhagyása után indult a gyártás. A képernyőket és a műveleteket a Winzard állítja elő a leírásból; a nyitóoldal, a menü és az egyedi szabályok kézzel készülnek.",
          ],
        },
        {
          id: "allapot",
          title: "Hol tart most?",
          paragraphs: [
            "A nyitóoldal és a nyilvános megbízások belépés nélkül megnézhetők, a Piactérre egyelőre meghívással lehet belépni.",
          ],
        },
      ],
    },
    en: {
      sections: [
        {
          id: "brief",
          title: "The brief",
          paragraphs: [
            "On a renovation or construction job, quotes arrive broken down in different ways and are hard to compare. In Ártükör the client lists the items, and everyone prices the same list.",
          ],
        },
        {
          id: "features",
          title: "What does the system do?",
          items: [
            {
              term: "Request",
              text: "The client compiles the items and decides who may see the job.",
            },
            {
              term: "Item-by-item comparison",
              text: "Prices appear side by side; with partial quotes, each item can have its own winner.",
            },
            {
              term: "Sealed quotes",
              text: "Only the client sees the prices, after the deadline. Contractors never see each other’s.",
            },
            {
              term: "Contract and delivery",
              text: "Selection is followed by approval, contract, acceptance and settlement.",
            },
            {
              term: "Trust",
              text: "Ratings at the end of the work, and a regulated way to close disputes.",
            },
            {
              term: "Marketplace",
              text: "Several companies can work together in a shared space, by invitation.",
            },
          ],
        },
        {
          id: "roles",
          title: "Who sees what?",
          items: [
            {
              term: "Client",
              text: "Their own requests, the quotes received and their contracts.",
            },
            { term: "Contractor", text: "Only their own quotes, contracts and tasks." },
            { term: "Team member", text: "Their own to-dos." },
          ],
        },
        {
          id: "approach",
          title: "How was it built?",
          paragraphs: [
            "The specification came first, and production started only after it was approved. Winzard produces the screens and operations from the description; the landing page, the menu and the custom rules are made by hand.",
          ],
        },
        {
          id: "status",
          title: "Where does it stand?",
          paragraphs: [
            "The landing page and public jobs can be viewed without signing in; the Marketplace is by invitation for now.",
          ],
        },
      ],
    },
  },
  munkahid: {
    hu: {
      sections: [
        {
          id: "feladat",
          title: "A feladat",
          paragraphs: [
            "Az állás és az álláskereső gyakran néhány utcára van egymástól, mégsem találkoznak. A Munkahíd ezt az utat rövidíti le.",
          ],
        },
        {
          id: "mukodes",
          title: "Mit tud a rendszer?",
          items: [
            {
              term: "Partnerszerzés",
              text: "Az első kapcsolatfelvételtől az igényfelmérésen át az aktív partnerig.",
            },
            {
              term: "Ajánlat és szerződés",
              text: "Csomagokból épül fel, az eltérő árat az ügyvezető hagyja jóvá.",
            },
            {
              term: "Ellenőrzött állás",
              text: "Hely, idő és bruttó bér nélkül nem hirdethető, a lejárat napján magától lezárul.",
            },
            { term: "Kampány", text: "Csak a partner jóváhagyása után mehet ki." },
            {
              term: "Közzététel",
              text: "Ember posztol, a rendszer azt rögzíti, hol, mikor és ki tette.",
            },
            {
              term: "Eredmény",
              text: "A partner havi riportot kap, a költség és a díj külön látszik.",
            },
          ],
        },
        {
          id: "adatvedelem",
          title: "Amit szándékosan nem tesz",
          paragraphs: [
            "Jelentkező nevét, elérhetőségét vagy önéletrajzát sehol nem lehet rögzíteni. A jelentkezés a munkáltatónál történik, a rendszer csak a darabszámot ismeri. Automatikus posztolás sincs.",
          ],
        },
        {
          id: "megoldas",
          title: "Hogyan készült?",
          paragraphs: [
            "Előbb a specifikáció készült el, és csak a jóváhagyása után indult a gyártás. A képernyőket és a műveleteket a Winzard állítja elő a leírásból; a nyitóoldal, a menü és az egyedi szabályok kézzel készülnek.",
          ],
        },
        {
          id: "allapot",
          title: "Hol tart most?",
          paragraphs: [
            "A nyitóoldal megnézhető, a belső rendszerbe meghívóval lehet belépni. Az ajánlatkérő űrlap még készül.",
          ],
        },
      ],
    },
    en: {
      sections: [
        {
          id: "brief",
          title: "The brief",
          paragraphs: [
            "A job and a job seeker are often a few streets apart and still never meet. Munkahíd shortens that distance.",
          ],
        },
        {
          id: "features",
          title: "What does the system do?",
          items: [
            {
              term: "Finding partners",
              text: "From first contact through needs assessment to active partner.",
            },
            {
              term: "Offer and contract",
              text: "Built from packages; the managing director approves any different price.",
            },
            {
              term: "Verified vacancies",
              text: "Without place, time and gross pay a job cannot be advertised, and it closes by itself on its expiry date.",
            },
            { term: "Campaigns", text: "They go out only after the partner has approved them." },
            {
              term: "Publishing",
              text: "A person posts; the system records where, when and by whom.",
            },
            {
              term: "Results",
              text: "Partners receive a monthly report, with costs and fees shown separately.",
            },
          ],
        },
        {
          id: "privacy",
          title: "What it deliberately does not do",
          paragraphs: [
            "An applicant’s name, contact details or CV cannot be recorded anywhere. People apply directly to the employer, and the system knows only the number of applications. There is no automatic posting either.",
          ],
        },
        {
          id: "approach",
          title: "How was it built?",
          paragraphs: [
            "The specification came first, and production started only after it was approved. Winzard produces the screens and operations from the description; the landing page, the menu and the custom rules are made by hand.",
          ],
        },
        {
          id: "status",
          title: "Where does it stand?",
          paragraphs: [
            "The landing page can be viewed; the internal system is by invitation. The quote request form is still in progress.",
          ],
        },
      ],
    },
  },
  galerum: {
    hu: {
      sections: [
        {
          id: "feladat",
          title: "A feladat",
          paragraphs: [
            "Kortárs művészek munkái kerüljenek olyan helyre, ahol a látogató megbízhat a válogatásban, a művész pedig segítséget kap az eladáshoz. A Galerum egyszerre galéria és piactér.",
          ],
        },
        {
          id: "folyamat",
          title: "Az alkotás útja",
          items: [
            {
              term: "Művész felvétele",
              text: "Jelentkezés, nyilatkozatok, majd kurátori döntés és meghívás.",
            },
            { term: "Feltöltés", text: "A művész tölti fel az alkotását, és ő ad rá árat." },
            {
              term: "Kurátori jóváhagyás",
              text: "Enélkül semmi nem kerül a katalógusba. Azt is jelezni kell, volt-e szerepe MI-nek.",
            },
            {
              term: "Rendelés",
              text: "Az alkotás foglalt lesz, majd fizetés, csomagolás és szállítás következik.",
            },
            { term: "Elszámolás", text: "A jutalékot előre rögzítik, a művész kimutatást kap." },
          ],
        },
        {
          id: "szerepkorok",
          title: "Kinek mi a dolga?",
          items: [
            { term: "Látogató", text: "Belépés nélkül nézelődik és érdeklődik." },
            { term: "Kurátor", text: "Művészről és alkotásról dönt." },
            { term: "Értékesítő", text: "Válaszol az érdeklődőknek, intézi a rendelést." },
            { term: "Vezető", text: "Jutalékot állít be, elszámolást hagy jóvá." },
          ],
        },
        {
          id: "megoldas",
          title: "Hogyan készült?",
          paragraphs: [
            "Előbb a specifikáció készült el, és csak a jóváhagyása után indult a gyártás. A képernyőket és a műveleteket a Winzard állítja elő a leírásból; a nyitóoldal, a menü és az egyedi szabályok kézzel készülnek.",
            "Az MI csak a leíráshoz adhat javaslatot, a galéria munkatársának kérésére. Eredeti alkotás képét nem módosíthatja.",
          ],
        },
        {
          id: "allapot",
          title: "Hol tart most?",
          paragraphs: [
            "A nyitóoldal és a katalógus megnézhető. A katalógusban most még saját illusztrációk tartják a helyet, a művészek képei később érkeznek.",
          ],
        },
      ],
    },
    en: {
      sections: [
        {
          id: "brief",
          title: "The brief",
          paragraphs: [
            "Put the work of contemporary artists where visitors can trust the selection and artists get help with selling. Galerum is a gallery and a marketplace at once.",
          ],
        },
        {
          id: "process",
          title: "The path of an artwork",
          items: [
            {
              term: "Accepting the artist",
              text: "Application and declarations, then the curator’s decision and an invitation.",
            },
            { term: "Upload", text: "The artist uploads the work and sets its price." },
            {
              term: "Curator approval",
              text: "Nothing enters the catalogue without it. Any role AI played must also be stated.",
            },
            {
              term: "Order",
              text: "The work is reserved, followed by payment, packing and delivery.",
            },
            {
              term: "Settlement",
              text: "Commission is agreed in advance, and the artist receives a statement.",
            },
          ],
        },
        {
          id: "roles",
          title: "Who does what?",
          items: [
            { term: "Visitor", text: "Browses and enquires without signing in." },
            { term: "Curator", text: "Decides on artists and artworks." },
            { term: "Sales", text: "Answers enquiries and handles orders." },
            { term: "Manager", text: "Sets commission and approves settlements." },
          ],
        },
        {
          id: "approach",
          title: "How was it built?",
          paragraphs: [
            "The specification came first, and production started only after it was approved. Winzard produces the screens and operations from the description; the landing page, the menu and the custom rules are made by hand.",
            "AI may only suggest a description, when a gallery employee asks for one. It cannot alter the image of an original work.",
          ],
        },
        {
          id: "status",
          title: "Where does it stand?",
          paragraphs: [
            "The landing page and catalogue can be viewed. For now our own illustrations hold the places in the catalogue; the artists’ works will follow.",
          ],
        },
      ],
    },
  },
  "sipos-ferenc": {
    hu: {
      sections: [
        {
          id: "feladat",
          title: "A feladat",
          paragraphs: [
            "A költözésnél semmi nem veszhetett el, a látogatónak pedig a nézelődésen túl vásárolnia is tudnia kellett.",
          ],
        },
        {
          id: "latogato",
          title: "Amit a látogató lát",
          items: [
            {
              term: "Galéria",
              text: "Öt sorozat, mindegyik külön „szobában”, a digitális és grafikai munkák mellett.",
            },
            { term: "Vásárlás és alku", text: "A kép megvehető, vagy ajánlat tehető rá." },
            { term: "Egyedi kép", text: "Négy lépés: elképzelés, ajánlat, vázlat, festés." },
            { term: "Két nyelv", text: "Magyarul és angolul is elérhető." },
          ],
        },
        {
          id: "muterem",
          title: "Amit a festő lát",
          paragraphs: [
            "A Műterem a festő saját kezelőfelülete: itt kezeli a képeket, az árajánlatokat és a rendeléseket, fejlesztő segítsége nélkül.",
          ],
        },
        {
          id: "megoldas",
          title: "Hogyan készült?",
          paragraphs: [
            "Az összes kép a régi oldalról érkezett. A régi címek az új oldalakra irányítanak, így a korábbi linkek és keresőtalálatok sem vesznek el.",
          ],
        },
      ],
    },
    en: {
      sections: [
        {
          id: "brief",
          title: "The brief",
          paragraphs: [
            "Nothing could be lost in the move, and visitors had to be able to buy as well as browse.",
          ],
        },
        {
          id: "visitor",
          title: "What visitors see",
          items: [
            {
              term: "Gallery",
              text: "Five series, each in its own “room”, alongside digital and graphic works.",
            },
            {
              term: "Buying and bargaining",
              text: "A painting can be bought, or visitors can make an offer.",
            },
            { term: "Commissions", text: "Four steps: idea, quote, sketch, painting." },
            { term: "Two languages", text: "Available in Hungarian and English." },
          ],
        },
        {
          id: "studio",
          title: "What the painter sees",
          paragraphs: [
            "The Studio is the painter’s own back office: images, offers and orders are managed here without a developer’s help.",
          ],
        },
        {
          id: "approach",
          title: "How was it built?",
          paragraphs: [
            "Every image came from the old site. Old addresses redirect to the new pages, so earlier links and search results are not lost.",
          ],
        },
      ],
    },
  },
  cityplan: {
    hu: {
      sections: [
        {
          id: "feladat",
          title: "A feladat",
          paragraphs: [
            "A településtervező iroda oldala kapjon mai, telefonon is kényelmes megjelenést, de a játékossága maradjon meg.",
          ],
        },
        {
          id: "megujulas",
          title: "Mi újult meg?",
          items: [
            {
              term: "Övezetszínek",
              text: "A logó színeiből minden szolgáltatás saját színt kapott, amely végigkíséri az oldalon.",
            },
            { term: "Referenciák", text: "Szolgáltatás szerint szűrhetők." },
            { term: "Mobilnézet", text: "Alsó ikonsáv segíti a tájékozódást." },
            {
              term: "Akadálymentesség",
              text: "Megállítható diavetítés, megfelelő kontraszt és teljes billentyűzetes kezelés.",
            },
            {
              term: "Adatvédelem",
              text: "Nincs süti, nincs mérés, a betűk is a saját tárhelyről töltődnek.",
            },
            {
              term: "Keresők",
              text: "Saját cím és leírás minden oldalon, strukturált adatokkal és oldaltérképpel.",
            },
          ],
        },
        {
          id: "megoldas",
          title: "Hogyan készült?",
          paragraphs: [
            "Az oldal keretrendszer és külső függőség nélkül készült, így nincs mit frissíteni rajta, és a meglévő tárhelyen fut. A közös részeket egy saját buildszkript illeszti az oldalakba. Élesítés előtt mentés készül a korábbi változatról.",
          ],
        },
        {
          id: "allapot",
          title: "Hol tart most?",
          paragraphs: ["Az új oldal éles, a cityplan.hu címen érhető el."],
        },
      ],
    },
    en: {
      sections: [
        {
          id: "brief",
          title: "The brief",
          paragraphs: [
            "The urban planning studio’s website needed a modern look that is comfortable on a phone too, without losing its playfulness.",
          ],
        },
        {
          id: "renewed",
          title: "What is new?",
          items: [
            {
              term: "Zone colours",
              text: "Each service has its own colour from the logo, which follows it across the site.",
            },
            { term: "References", text: "They can be filtered by service." },
            { term: "Mobile view", text: "A bottom icon bar helps navigation." },
            {
              term: "Accessibility",
              text: "A slideshow that can be stopped, proper contrast and full keyboard use.",
            },
            {
              term: "Privacy",
              text: "No cookies, no tracking, and the fonts load from the site’s own hosting.",
            },
            {
              term: "Search engines",
              text: "Each page has its own title and description, with structured data and a sitemap.",
            },
          ],
        },
        {
          id: "approach",
          title: "How was it built?",
          paragraphs: [
            "The site uses no framework and no external dependencies, so there is nothing to keep updated, and it runs on the existing hosting. A custom build script inserts the shared parts into the pages. The previous version is backed up before each release.",
          ],
        },
        {
          id: "status",
          title: "Where does it stand?",
          paragraphs: ["The new site is live at cityplan.hu."],
        },
      ],
    },
  },
  "quiz-star": {
    hu: {
      sections: [
        {
          id: "feladat",
          title: "A feladat",
          paragraphs: [
            "Egy kvízest levezetéséhez kérdések, csapatok, pontozás és látványos eredményhirdetés kell. A Quiz Star mindezt a játékvezető gépére teszi, a résztvevőknek nem kell semmit telepíteniük.",
          ],
        },
        {
          id: "mukodes",
          title: "Mit tud a rendszer?",
          items: [
            {
              term: "Kérdések",
              text: "Négy válaszlehetőség saját pontértékkel, vagy kézzel pontozott villámkérdés.",
            },
            {
              term: "Játékmenetek",
              text: "Egy játék többször is lejátszható, más csapatokkal, színekkel és logóval.",
            },
            {
              term: "Pontozás",
              text: "A kvízmester megjelöli a válaszokat, a pontok maguktól összeadódnak.",
            },
            {
              term: "Ponttábla",
              text: "Külön lapon kivetíthető. Csak akkor frissül, amikor a kvízmester leleplezi az állást.",
            },
            {
              term: "Mentés",
              text: "Minden adat a böngészőben marad, fájlba menthető és visszatölthető.",
            },
          ],
        },
        {
          id: "szerepem",
          title: "Az én részem",
          paragraphs: [
            "Az alkalmazást én írtam meg az Echobase Kft.-nél, React, TypeScript és Vite alapon. 2026 októberében átnéztem és megújítottam: huszonhárom hibát javítottam, és új, mobilon is használható megjelenést kapott.",
          ],
        },
        {
          id: "allapot",
          title: "Hol tart most?",
          paragraphs: ["Az alkalmazás a böngészőben azonnal kipróbálható, regisztráció nélkül."],
        },
      ],
    },
    en: {
      sections: [
        {
          id: "brief",
          title: "The brief",
          paragraphs: [
            "Running a quiz night takes questions, teams, scoring and a spectacular reveal. Quiz Star puts all of this on the host’s computer; participants do not have to install anything.",
          ],
        },
        {
          id: "features",
          title: "What does the system do?",
          items: [
            {
              term: "Questions",
              text: "Four options with their own point value, or a quick-fire question scored by hand.",
            },
            {
              term: "Sessions",
              text: "A game can be played several times with different teams, colours and logos.",
            },
            {
              term: "Scoring",
              text: "The quizmaster marks the answers and the points add up by themselves.",
            },
            {
              term: "Scoreboard",
              text: "It can be projected on a separate tab. It updates only when the quizmaster reveals the standings.",
            },
            {
              term: "Backup",
              text: "All data stays in the browser and can be saved to a file and restored.",
            },
          ],
        },
        {
          id: "my-role",
          title: "My role",
          paragraphs: [
            "I wrote the application at Echobase Kft. with React, TypeScript and Vite. In October 2026 I reviewed and renewed it: I fixed twenty-three issues and gave it a new look that also works on mobile.",
          ],
        },
        {
          id: "status",
          title: "Where does it stand?",
          paragraphs: [
            "The application can be tried in the browser straight away, without registration.",
          ],
        },
      ],
    },
  },
  "ingatlan-portal": {
    hu: {
      sections: [
        {
          id: "feladat",
          title: "A feladat",
          paragraphs: [
            "Az ingatlankeresők, a hirdetők, a szakemberek és az irodák ma külön eszközöket használnak. A koncepció egy rendszerbe hozza a nyilvános keresést és a mögötte zajló munkát.",
          ],
        },
        {
          id: "mukodes",
          title: "Mit tud a rendszer?",
          items: [
            {
              term: "Ingatlankereső",
              text: "Szűrés helyszín, típus és ár szerint, eladó és kiadó ingatlanokra.",
            },
            { term: "Keresletfeladás", text: "A kereső leírhatja, milyen ingatlant szeretne." },
            { term: "Szakemberek és irodák", text: "Saját nyilvános oldalakkal mutatkoznak be." },
            {
              term: "CRM-munkatér",
              text: "Az irodák itt kezelik az érdeklődőket, az ügyfeleket és a teendőket.",
            },
          ],
        },
        {
          id: "szerepem",
          title: "Az én részem",
          paragraphs: [
            "A termék- és adatmodellt én terveztem, a működő demó React és Next.js alapon készült.",
          ],
        },
        {
          id: "allapot",
          title: "Hol tart most?",
          paragraphs: [
            "Saját, demó állapotú projekt: a nyilvános rész kipróbálható, éles szolgáltatásként nem működik.",
          ],
        },
      ],
    },
    en: {
      sections: [
        {
          id: "brief",
          title: "The brief",
          paragraphs: [
            "Home seekers, advertisers, professionals and agencies use separate tools today. The concept brings public search and the work behind it into one system.",
          ],
        },
        {
          id: "features",
          title: "What does the system do?",
          items: [
            {
              term: "Property search",
              text: "Filtering by location, type and price, for sale and for rent.",
            },
            { term: "Posting a demand", text: "Seekers can describe the property they want." },
            {
              term: "Professionals and agencies",
              text: "They present themselves on their own public pages.",
            },
            { term: "CRM workspace", text: "Agencies manage leads, clients and tasks here." },
          ],
        },
        {
          id: "my-role",
          title: "My role",
          paragraphs: [
            "I designed the product and data model; the working demo is built with React and Next.js.",
          ],
        },
        {
          id: "status",
          title: "Where does it stand?",
          paragraphs: [
            "A personal project at demo stage: the public part can be tried, but it is not run as a live service.",
          ],
        },
      ],
    },
  },
};

export const projectDetails = typeset(details);
