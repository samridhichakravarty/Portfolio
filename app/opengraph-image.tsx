import { ogImage, ogSize } from "@/lib/og";

export const alt = "Home: Samridhi Chakravarty";
export const size = ogSize;
export const contentType = "image/png";

export default function Image() {
  return ogImage("Freelance web developer & SEO", "Websites and apps that pop, and get found.");
}
