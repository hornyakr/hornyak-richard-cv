import { LegalPage } from "@/components/legal-page";
import { privacy } from "@/content/privacy";
import { buildLegalMetadata } from "@/lib/site";

// A teljes oldal build időben generálódik; kérésidejű renderelés nem kerülhet bele.
export const ensureStatic = "navigation";

export const metadata = buildLegalMetadata(privacy, "en");

export default function Page() {
  return <LegalPage locale="en" docs={privacy} />;
}
