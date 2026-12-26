import { ogImage, ogSize } from "@/lib/og";

export const alt = "Services: Samridhi Chakravarty";
export const size = ogSize;
export const contentType = "image/png";

export default function Image() {
  return ogImage("Services", "Build it, write it, get it found.");
}
