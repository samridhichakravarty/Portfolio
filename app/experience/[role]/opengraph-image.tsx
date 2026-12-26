import { ROLE_PAGES, roleBySlug } from "@/lib/data";
import { ogImage, ogSize } from "@/lib/og";

export const alt = "Samridhi Chakravarty";
export const size = ogSize;
export const contentType = "image/png";
export const generateStaticParams = () => ROLE_PAGES.map((x) => ({ role: x.slug }));

export default async function Image({ params }: { params: Promise<{ role: string }> }) {
  const item = roleBySlug((await params).role)!;
  return ogImage(item.org === "Independent" ? "Freelance" : item.org, item.title);
}
