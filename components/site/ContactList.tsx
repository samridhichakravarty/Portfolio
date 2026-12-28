import { GitHub, Instagram, LinkedIn, Mail, Phone, WhatsApp } from "@/components/ui/Icons";
import { SITE, mailLink, waLink } from "@/lib/site";

const newTab = { target: "_blank", rel: "noopener noreferrer me" };

// Every way to reach Samridhi, written out. The footer and the contact page show the same list.
export function ContactList({ className = "" }: { className?: string }) {
  return (
    <ul className={`contacts ${className}`}>
      <li>
        <a href={mailLink("Project enquiry", "Hi Samridhi,\n\n")}>
          <Mail className="contact-icon" />
          {/* a long address may only wrap at the @, never inside a word */}
          <span>
            {SITE.email.split("@")[0]}
            <wbr />@{SITE.email.split("@")[1]}
          </span>
        </a>
      </li>
      <li>
        <a href={`tel:${SITE.phone}`}>
          <Phone className="contact-icon" />
          <span>{SITE.phoneShown}</span>
        </a>
      </li>
      <li>
        <a href={waLink("Hi Samridhi, I'd like to talk about a project.")} {...newTab}>
          <WhatsApp className="contact-icon" />
          <span>WhatsApp</span>
        </a>
      </li>
      <li>
        <a href={SITE.instagram} {...newTab}>
          <Instagram className="contact-icon" />
          <span>Instagram</span>
        </a>
      </li>
      <li>
        <a href={SITE.linkedin} {...newTab}>
          <LinkedIn className="contact-icon" />
          <span>LinkedIn</span>
        </a>
      </li>
      <li>
        <a href={SITE.github} {...newTab}>
          <GitHub className="contact-icon" />
          <span>GitHub</span>
        </a>
      </li>
    </ul>
  );
}
