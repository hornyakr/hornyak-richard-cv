import type { LegalDoc } from "@/content/privacy/types";

export const accessibilityEn: LegalDoc = {
  locale: "en",
  path: "/en/accessibility",
  metaTitle: "Accessibility statement – Richárd Hornyák",
  metaDescription:
    "How accessible this site is, how I checked it, its known limitations, and where to report anything you cannot use.",
  eyebrow: "Accessibility",
  title: "Accessibility statement",
  updated: "Last reviewed: 18 December 2026",
  intro:
    "I want everyone to be able to use this site: with a keyboard, a screen reader, zoom, and without moving content.",
  sections: [
    {
      id: "conformance",
      title: "Conformance",
      paragraphs: [
        "The site was built to meet the Web Content Accessibility Guidelines (WCAG) 2.2 level AA. I checked it by self-assessment and automated testing (axe), in the light and dark themes and in Hungarian and English. This is not a certification by an independent expert.",
      ],
    },
    {
      id: "provided",
      title: "What the site provides",
      paragraphs: [],
      items: [
        "Every function works with a keyboard, focus is clearly visible, and a “Skip to content” link sits at the top of the page.",
        "Text contrast is at least 4.5:1 in both themes.",
        "Content reads without horizontal scrolling on a 320-pixel-wide screen and at double text size.",
        "The motion of the sky, the portrait and the workflow card can be stopped with “Pause animations” in the footer; theme and language changes then happen instantly, without animation. If “reduce motion” is turned on in your device settings, these animations do not start at all.",
        "Screen readers skip decorative elements (the sky and the portrait); images have text alternatives.",
        "The page is structured with headings and landmarks (header, navigation, main content, footer), and the language is marked in both versions.",
        "The downloadable PDF CV is a tagged PDF with its language marked.",
      ],
    },
    {
      id: "limitations",
      title: "Known limitations",
      paragraphs: [],
      items: [
        "I have not yet fully tested the site with a screen reader (such as VoiceOver or NVDA).",
        "Project cover images are screenshots of the linked sites; their small text is only readable when zoomed. Each project is also described in text next to its image.",
      ],
    },
    {
      id: "feedback",
      title: "Feedback",
      paragraphs: [
        "If you cannot reach or use something on this site, email hornyak.richard94@gmail.com and I will send you the content in another format.",
      ],
    },
  ],
  footerLink: "Accessibility",
};
