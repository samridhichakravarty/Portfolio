import { ogImage, ogSize } from "@/lib/og";

export const alt = "Process: Samridhi Chakravarty";
export const size = ogSize;
export const contentType = "image/png";

export default function Image() {
  return ogImage("Process and terms", "No surprises, on purpose.");
}
