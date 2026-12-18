import type { LegalDoc } from "@/content/privacy/types";

export const accessibilityHu: LegalDoc = {
  locale: "hu",
  path: "/akadalymentesseg",
  metaTitle: "Akadálymentességi nyilatkozat – Hornyák Richárd",
  metaDescription:
    "Mennyire akadálymentes az oldal, hogyan ellenőriztem, mik az ismert korlátai, és hol jelezheti, ha valamit nem tud használni.",
  eyebrow: "Akadálymentesség",
  title: "Akadálymentességi nyilatkozat",
  updated: "Utolsó felülvizsgálat: 2026. december 18.",
  intro:
    "Azt szeretném, hogy az oldalt mindenki használni tudja: billentyűzettel, képernyőolvasóval, nagyítással és mozgó elemek nélkül is.",
  sections: [
    {
      id: "megfeleles",
      title: "Megfelelőség",
      paragraphs: [
        "Az oldal a Web Content Accessibility Guidelines (WCAG) 2.2 „AA” szintjének követelményei szerint készült. Az ellenőrzést önértékeléssel és automatikus vizsgálattal (axe) végeztem, világos és sötét témában, magyar és angol nyelven. Ez nem független szakértő által kiadott tanúsítás.",
      ],
    },
    {
      id: "biztositom",
      title: "Amit biztosítok",
      paragraphs: [],
      items: [
        "Minden funkció billentyűzettel is elérhető, a fókusz jól látható; az oldal elején „Ugrás a tartalomra” hivatkozás van.",
        "A szövegek kontrasztja mindkét témában legalább 4,5:1.",
        "A tartalom 320 képpont széles képernyőn és kétszeres betűméretnél is vízszintes görgetés nélkül olvasható.",
        "Az égbolt, a portré és a munkafolyamat-kártya mozgása a lábléc „Animációk szüneteltetése” gombjával leállítható; ilyenkor a téma- és a nyelvváltás is animáció nélkül, azonnal történik. Ha a készüléken be van kapcsolva a „mozgás csökkentése” beállítás, ezek az animációk el sem indulnak.",
        "A díszítő elemeket (égbolt, portré) a képernyőolvasók átugorják; a képeknek szöveges leírása van.",
        "Az oldal szerkezete címsorokkal és tájékozódási pontokkal (fejléc, menü, tartalom, lábléc) tagolt, a nyelv mindkét változatban jelölve van.",
        "A letölthető PDF-önéletrajz címkézett (tagged) PDF, a nyelv jelölésével.",
      ],
    },
    {
      id: "korlatok",
      title: "Ismert korlátok",
      paragraphs: [],
      items: [
        "Képernyőolvasóval (például VoiceOver vagy NVDA) még nem teszteltem teljes körűen az oldalt.",
        "A projektek nyitóképei a hivatkozott oldalak képernyőképei; a rajtuk lévő apró szövegek csak nagyítva olvashatók. A projektek leírása szövegesen is ott van mellettük.",
      ],
    },
    {
      id: "visszajelzes",
      title: "Visszajelzés",
      paragraphs: [
        "Ha valamit nem tud elérni vagy használni az oldalon, írjon a hornyak.richard94@gmail.com címre, és a kért tartalmat más formában is elküldöm.",
      ],
    },
  ],
  footerLink: "Akadálymentesség",
};
