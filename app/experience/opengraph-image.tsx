import { ogImage, ogSize } from "@/lib/og";

export const alt = "Experience: Samridhi Chakravarty";
export const size = ogSize;
export const contentType = "image/png";

export default function Image() {
  return ogImage("Experience", "Where the work happens.");
}
