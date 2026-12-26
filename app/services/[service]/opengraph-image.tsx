import { SERVICES, serviceBySlug } from "@/lib/services";
import { ogImage, ogSize } from "@/lib/og";

export const alt = "Samridhi Chakravarty";
export const size = ogSize;
export const contentType = "image/png";
export const generateStaticParams = () => SERVICES.map((x) => ({ service: x.slug }));

export default async function Image({ params }: { params: Promise<{ service: string }> }) {
  const item = serviceBySlug((await params).service)!;
  return ogImage(item.name, item.heading);
}
