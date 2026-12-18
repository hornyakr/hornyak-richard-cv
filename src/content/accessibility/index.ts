import { accessibilityEn } from "@/content/accessibility/en";
import { accessibilityHu } from "@/content/accessibility/hu";
import type { LegalDoc } from "@/content/privacy/types";
import type { Locale } from "@/content/types";

export const accessibility: Record<Locale, LegalDoc> = { hu: accessibilityHu, en: accessibilityEn };
