import Link from "next/link";
import { BookCall } from "@/components/BookCall";
import { Sticker } from "@/components/fun/Sticker";
import { CallButton } from "@/components/ui/CallButton";
import { Mail, WhatsApp } from "@/components/ui/Icons";
import { mailLink, waLink } from "@/lib/site";

export function CtaBand({ title = "Have something in mind?", text = "Tell me what you're building. The first call is free." }: { title?: string; text?: string }) {
  return (
    <section className="section !pt-0" aria-labelledby="cta-title">
      <div className="wrap">
        <div className="rim unroll relative rounded-[30px] !bg-butter px-6 py-12 md:px-14 md:py-16">
          <Sticker art="smile" size={130} className="deco -right-4 -top-10 max-sm:!w-20" />
          <h2 id="cta-title" className="h-section max-w-[18ch]">
            {title}
          </h2>
          <p className="lead mt-4">{text}</p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link href="/contact#note" className="btn btn-pink">
              Get a quote
            </Link>
            <BookCall className="btn btn-line" />
            <a href={waLink("Hi Samridhi, I'd like to talk about a project.")} target="_blank" rel="noopener noreferrer" className="btn btn-line" data-burst>
              <WhatsApp /> WhatsApp
            </a>
            <a href={mailLink("Project enquiry", "Hi Samridhi,\n\n")} className="btn btn-line" data-burst>
              <Mail /> Email
            </a>
            <CallButton />
          </div>
        </div>
      </div>
    </section>
  );
}
