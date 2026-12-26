import { ogImage, ogSize } from "@/lib/og";

export const alt = "Skills: Samridhi Chakravarty";
export const size = ogSize;
export const contentType = "image/png";

export default function Image() {
  return ogImage("Skills", "SEO, Next.js, React, Node.js and AI.");
}
