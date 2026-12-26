import { ogImage, ogSize } from "@/lib/og";

export const alt = "Cities and countries: Samridhi Chakravarty";
export const size = ogSize;
export const contentType = "image/png";

export default function Image() {
  return ogImage("Working worldwide", "Websites, SaaS and SEO, wherever you are.");
}
