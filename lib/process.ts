import { TERMS } from "./terms";

export const STEPS = [
  { name: "Free call", text: `We talk through what you need and who it's for. ${TERMS.firstCall}` },
  { name: "Written quote", text: "You get the scope, timeline and delivery date in writing. Nothing starts until you agree." },
  { name: "Kick-off", text: "You pay the first half and send me any text, images and logins I need." },
  { name: "Build with previews", text: TERMS.updates },
  { name: "Launch and handover", text: `We go live, I walk you through it and you pay the other half. ${TERMS.ownership}` },
  { name: "After launch", text: TERMS.bugfix },
];
