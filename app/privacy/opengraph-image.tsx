import { ogImage, ogSize } from "@/lib/og";

export const alt = "Privacy: Samridhi Chakravarty";
export const size = ogSize;
export const contentType = "image/png";

export default function Image() {
  return ogImage("Privacy", "What happens to your details.");
}
