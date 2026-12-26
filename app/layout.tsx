import type { Metadata, Viewport } from "next";
import { DM_Sans, Shrikhand } from "next/font/google";
import Script from "next/script";
import "./globals.css";
import { CookieNote } from "@/components/CookieNote";
import { Extras } from "@/components/fun/Extras";
import { PostBox } from "@/components/PostBox";
import { Footer } from "@/components/site/Footer";
import { Header } from "@/components/site/Header";
import { JsonLd } from "@/components/site/JsonLd";
import { MobileBar } from "@/components/site/MobileBar";
import { SmoothScroll } from "@/components/site/SmoothScroll";
import { CLARITY_SCRIPT } from "@/lib/clarity";
import { assertContent } from "@/lib/content-check";
import { PREFS_SCRIPT } from "@/lib/prefs";
import { personLd, websiteLd } from "@/lib/schema";
import { SITE } from "@/lib/site";

const shrik = Shrikhand({ subsets: ["latin", "latin-ext"], weight: "400", variable: "--font-shrik" });
const dm = DM_Sans({ subsets: ["latin"], variable: "--font-dm" });

// Fails the build if any page lacks its 10 FAQs, a blog post lacks sources or two place pages read alike.
assertContent();

export const metadata: Metadata = {
  metadataBase: new URL(SITE.url),
  title: { default: SITE.title, template: `%s | ${SITE.name}` },
  description: SITE.description,
  applicationName: SITE.name,
  authors: [{ name: SITE.name, url: SITE.url }],
  creator: SITE.name,
  publisher: SITE.name,
  keywords: SITE.keywords,
  category: "technology",
  verification: { google: SITE.googleVerification },
  formatDetection: { telephone: false },
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true, "max-image-preview": "large", "max-snippet": -1, "max-video-preview": -1 },
  },
};

export const viewport: Viewport = { themeColor: "#fff9f1", colorScheme: "light" };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${shrik.variable} ${dm.variable}`} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: PREFS_SCRIPT }} />
      </head>
      <body>
        <a href="#main" className="skip-link">
          Skip to content
        </a>
        <JsonLd data={[websiteLd(), personLd()]} />
        <Header />
        <main id="main">{children}</main>
        <Footer />
        <MobileBar />
        <CookieNote />
        <PostBox />
        <Extras />
        <SmoothScroll />
        {/* Loads once the page has finished, so it doesn't slow the first view. The id must not be "clarity":
            browsers expose ids as window properties, and the script would mistake its own tag for Clarity. */}
        <Script id="ms-clarity" strategy="lazyOnload">
          {CLARITY_SCRIPT}
        </Script>
      </body>
    </html>
  );
}
