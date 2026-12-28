import { ogImage, ogSize } from "@/lib/og";

export const alt = "Freelance work: Samridhi Chakravarty";
export const size = ogSize;
export const contentType = "image/png";

export default function Image() {
  return ogImage("Freelance work", "Good work, kept private.");
}
