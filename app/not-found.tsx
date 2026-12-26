import type { Metadata } from "next";
import Link from "next/link";
import { Sticker } from "@/components/fun/Sticker";
import { PageTransition } from "@/components/site/PageTransition";
import { Mark } from "@/components/ui/Icons";

export const metadata: Metadata = { title: "Page not found", robots: { index: false, follow: true } };

export default function NotFound() {
  return (
    <PageTransition>
      <div className="wrap relative flex min-h-[80svh] flex-col items-center justify-center pb-16 pt-28 text-center">
        <Sticker art="wink" size={140} className="deco left-[4%] top-[18%] max-md:hidden" />
        <Sticker art="daisy" size={120} delay={1.4} className="deco bottom-[14%] right-[6%] max-md:hidden" />
        <Mark className="h-20 w-40" />
        <p className="eyebrow mt-8">404</p>
        <h1 className="h-page mt-4">
          This page is <span className="hl-pink">out of focus.</span>
        </h1>
        <p className="lead mt-4">The link may be old or mistyped. Try one of these instead.</p>
        <div className="mt-8 flex flex-wrap justify-center gap-3">
          <Link href="/" className="btn btn-pink">
            Home
          </Link>
          <Link href="/services" className="btn btn-line">
            Services
          </Link>
          <Link href="/blog" className="btn btn-line">
            Blog
          </Link>
          <Link href="/contact" className="btn btn-line">
            Contact
          </Link>
        </div>
      </div>
    </PageTransition>
  );
}
