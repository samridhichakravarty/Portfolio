import { ogImage, ogSize } from "@/lib/og";

export const alt = "Get a quote: Samridhi Chakravarty";
export const size = ogSize;
export const contentType = "image/png";

export default function Image() {
  return ogImage("Free first call", "Tell me what you're building.");
}
