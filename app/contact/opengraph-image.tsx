import { ogImage, ogSize } from "@/lib/og";

export const alt = "Contact: Samridhi Chakravarty";
export const size = ogSize;
export const contentType = "image/png";

export default function Image() {
  return ogImage("Contact", "Say hello. Email, WhatsApp, call or book.");
}
