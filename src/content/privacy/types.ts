import type { Locale } from "@/content/types";

/** A tájékoztató egy fejezete: bekezdések, utána opcionális felsorolás. */
export type PrivacySection = {
  id: string;
  title: string;
  paragraphs: string[];
  items?: string[];
};

/** A látogatottságmérés hozzájárulási sávjának szövegei. */
export type ConsentCopy = {
  title: string;
  body: string;
  privacyLink: string;
  accept: string;
  decline: string;
  settings: string;
};

/** Jogi jellegű szöveges oldal (adatkezelés, akadálymentesség) egy nyelven. */
export type LegalDoc = {
  locale: Locale;
  path: string;
  metaTitle: string;
  metaDescription: string;
  eyebrow: string;
  title: string;
  updated: string;
  intro: string;
  sections: PrivacySection[];
  /** A lábléc hivatkozásának szövege. */
  footerLink: string;
};

/** Az adatkezelési tájékoztató és a hozzá tartozó felületi szövegek egy nyelven. */
export type PrivacyCopy = LegalDoc & {
  backToCv: string;
  consent: ConsentCopy;
};
