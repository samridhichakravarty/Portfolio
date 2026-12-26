import { mailLink, waLink } from "@/lib/site";

// For messages the visitor wrote themselves. These open from a button press, so their words never sit
// in a link address on the page, where the visit recordings would pick them up.
export const openWhatsApp = (text: string) => {
  window.open(waLink(text), "_blank", "noopener,noreferrer");
};

export const openEmail = (subject: string, body: string) => {
  window.location.href = mailLink(subject, body);
};
