import { LegalPage } from "@/components/legal-page";
import { accessibility } from "@/content/accessibility";
import { buildLegalMetadata } from "@/lib/site";

// A teljes oldal build időben generálódik; kérésidejű renderelés nem kerülhet bele.
export const ensureStatic = "navigation";

export const metadata = buildLegalMetadata(accessibility, "hu");

export default function Page() {
  return <LegalPage locale="hu" docs={accessibility} />;
}
