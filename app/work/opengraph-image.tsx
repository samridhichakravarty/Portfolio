import { ogImage, ogSize } from "@/lib/og";

export const alt = "Work: Samridhi Chakravarty";
export const size = ogSize;
export const contentType = "image/png";

export default function Image() {
  return ogImage("Selected work", "Look closer.");
}
