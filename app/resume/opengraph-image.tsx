import { ogImage, ogSize } from "@/lib/og";

export const alt = "Résumé: Samridhi Chakravarty";
export const size = ogSize;
export const contentType = "image/png";

export default function Image() {
  return ogImage("Résumé", "Developer, SEO manager and AI engineer.");
}
