import { ogContentType, ogSize, renderProjectOgImage } from "@/lib/og-image";
import { projectParams } from "@/lib/projects";

export const size = ogSize;
export const contentType = ogContentType;

export const generateStaticParams = () => projectParams("hu");

export default async function OpengraphImage({ params }: { params: Promise<{ slug: string }> }) {
  return renderProjectOgImage("hu", (await params).slug);
}
