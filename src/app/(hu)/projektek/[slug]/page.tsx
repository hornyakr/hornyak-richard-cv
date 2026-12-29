import { ProjectPage } from "@/components/project-page";
import { buildProjectMetadata, projectParams } from "@/lib/projects";

type Props = { params: Promise<{ slug: string }> };

// A teljes oldal build időben generálódik; kérésidejű renderelés nem kerülhet bele.
export const ensureStatic = "navigation";

export const generateStaticParams = () => projectParams("hu");

export async function generateMetadata({ params }: Props) {
  return buildProjectMetadata("hu", (await params).slug);
}

export default async function Page({ params }: Props) {
  return <ProjectPage locale="hu" slug={(await params).slug} />;
}
