import { ProjectPage } from "@/components/project-page";
import { buildProjectMetadata, projectParams } from "@/lib/projects";

type Props = { params: Promise<{ slug: string }> };

// A teljes oldal build időben generálódik; kérésidejű renderelés nem kerülhet bele.
export const ensureStatic = "navigation";

export const generateStaticParams = () => projectParams("en");

export async function generateMetadata({ params }: Props) {
  return buildProjectMetadata("en", (await params).slug);
}

export default async function Page({ params }: Props) {
  return <ProjectPage locale="en" slug={(await params).slug} />;
}
