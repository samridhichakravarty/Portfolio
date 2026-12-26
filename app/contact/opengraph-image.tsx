import { ogImage, ogSize } from "@/lib/og";

export const alt = "Say hello: Samridhi Chakravarty";
export const size = ogSize;
export const contentType = "image/png";

export default function Image() {
  return ogImage("Say hello", "Tap a few choices and your note writes itself.");
}
