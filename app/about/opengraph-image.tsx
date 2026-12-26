import { ogImage, ogSize } from "@/lib/og";

export const alt = "About: Samridhi Chakravarty";
export const size = ogSize;
export const contentType = "image/png";

export default function Image() {
  return ogImage("About", "I turn messy problems into web products.");
}
