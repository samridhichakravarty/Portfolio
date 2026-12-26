import { ogImage, ogSize } from "@/lib/og";

export const alt = "Blog: Samridhi Chakravarty";
export const size = ogSize;
export const contentType = "image/png";

export default function Image() {
  return ogImage("Blog", "Written from real sources.");
}
