// Site-wide facts. Change them here and every page, link and SEO file follows.

export const SITE = {
  name: "Samridhi Chakravarty",
  short: "Samridhi",
  givenName: "Samridhi",
  familyName: "Chakravarty",
  nickname: "Sam",
  // Other spellings people type. Used in the data for search engines and in one About question.
  alsoWritten: ["Samriddhi Chakravarty", "Samridhi Chakraborty", "Samridhi Chakrabarty", "Samridhi Chakravarthy", "Samridhi Chakravarti"],
  url: (process.env.NEXT_PUBLIC_SITE_URL ?? "https://www.samridhichakravarty.tech").replace(/\/$/, ""),
  title: "Samridhi Chakravarty (Sam) | Freelance Web Developer & SEO",
  description:
    "Freelance web developer for clients anywhere: websites, SaaS apps, source-backed blogs and SEO management. Free first call. Request a quote.",
  role: "Freelance web developer & SEO manager",
  experienceLabel: "1+ year freelancing",
  email: "chakravartysamridhi@gmail.com",
  // `phone` goes in tel: links, `phoneShown` is what the footer and contact page print.
  phone: "+917073436807",
  phoneShown: "+91 70734 36807",
  whatsapp: "917073436807",
  github: "https://github.com/samridhichakravarty",
  linkedin: "https://www.linkedin.com/in/samridhi-chakravarty-45a5172a7/",
  instagram: "https://www.instagram.com/samridhi.chakravarty/",
  // The "Book a time" button opens this calendar in a window on the page.
  bookingUrl: process.env.NEXT_PUBLIC_BOOKING_URL ?? "https://cal.com/samridhi-chakravarty-n5csng/30min",
  // For example "Mon to Sat, 6pm to 9pm IST". Shown only when filled in.
  callHours: "",
  // The illustrated character used in the home page opening.
  character: "/media/samridhi-portrait.webp",
  // A real photo, shown formally on the home, About, Contact and Résumé pages.
  photo: "/media/samridhi-chakravarty.webp",
  // Where the work is done from, as shown on pages.
  base: "India",
  country: "IN",
  timeZone: "Asia/Kolkata",
  // When the pages last changed, and when the sources on the country and city pages were read.
  contentDate: "2026-12-28",
  sourcesRead: "2026-12-27",
  // Proves ownership to Google Search Console. Keep it, or Google removes the access.
  googleVerification: "B9nFmgf8fBK8uKdQl2NrksGNqJmFIbu35Uy8Vn9EhGo",
  // Microsoft Clarity project that receives the visit recordings (see lib/clarity.ts).
  clarityId: "zz8mimkzx9",
  keywords: [
    "freelance web developer",
    "hire freelance web developer",
    "freelance SEO manager",
    "SaaS developer for startups",
    "Next.js freelancer",
    "freelance website designer and developer",
    "source-backed blog writer",
    "AI integration developer",
    "Samridhi Chakravarty",
  ],
};

// The main pages, named at the top of every page but Home.
export const NAV = [
  { href: "/services", label: "Services" },
  { href: "/work", label: "Work" },
  { href: "/experience", label: "Experience" },
  { href: "/about", label: "About" },
  { href: "/blog", label: "Blog" },
] as const;

export const waLink = (text: string) => `https://wa.me/${SITE.whatsapp}?text=${encodeURIComponent(text)}`;

export const mailLink = (subject: string, body: string) =>
  `mailto:${SITE.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
