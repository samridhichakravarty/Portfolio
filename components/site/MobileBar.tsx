import Link from "next/link";
import { Phone, WhatsApp } from "@/components/ui/Icons";
import { SITE, waLink } from "@/lib/site";

// Phone screens keep the three fastest ways to start a project in reach.
export function MobileBar() {
  return (
    <nav aria-label="Quick contact" className="quick" style={{ viewTransitionName: "mobile-bar" }}>
      <a href={`tel:${SITE.phone}`}>
        <Phone className="h-4 w-4" /> Call
      </a>
      <a href={waLink("Hi Samridhi, I'd like to talk about a project.")} target="_blank" rel="noopener noreferrer" data-burst>
        <WhatsApp className="h-4 w-4" /> WhatsApp
      </a>
      <Link href="/contact#note" className="go">
        Get a quote
      </Link>
    </nav>
  );
}
