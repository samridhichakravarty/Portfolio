import { ogImage, ogSize } from "@/lib/og";
import { PLACES, getPlace } from "@/lib/places";

export const alt = "Samridhi Chakravarty, freelance web developer";
export const size = ogSize;
export const contentType = "image/png";
export const generateStaticParams = () => PLACES.map((p) => ({ place: p.slug }));

export default async function Image({ params }: { params: Promise<{ place: string }> }) {
  const place = getPlace((await params).place)!;
  return ogImage(place.name, place.headline);
}
