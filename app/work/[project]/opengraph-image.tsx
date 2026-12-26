import { PROJECTS, projectBySlug } from "@/lib/data";
import { ogImage, ogSize } from "@/lib/og";

export const alt = "Samridhi Chakravarty";
export const size = ogSize;
export const contentType = "image/png";
export const generateStaticParams = () => PROJECTS.map((x) => ({ project: x.slug }));

export default async function Image({ params }: { params: Promise<{ project: string }> }) {
  const item = projectBySlug((await params).project)!;
  return ogImage(item.kind, item.title);
}
