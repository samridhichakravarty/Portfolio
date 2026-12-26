import type { Post } from "./blog/types";
import { SKILLS } from "./data";
import type { Faq } from "./faqs/types";
import { placeHref, placeTitle, type Place } from "./places";
import { SERVICES, type Service } from "./services";
import { SITE } from "./site";

type Json = Record<string, unknown>;

const abs = (path: string) => `${SITE.url}${path}`;
const personId = `${SITE.url}/#person`;
const person = { "@id": personId };

export function websiteLd(): Json {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "@id": `${SITE.url}/#website`,
    url: SITE.url,
    name: SITE.name,
    alternateName: [SITE.short, `${SITE.nickname} ${SITE.familyName}`],
    description: SITE.description,
    inLanguage: "en",
    publisher: person,
  };
}

export function personLd(): Json {
  return {
    "@context": "https://schema.org",
    "@type": "Person",
    "@id": personId,
    name: SITE.name,
    givenName: SITE.givenName,
    familyName: SITE.familyName,
    alternateName: [SITE.nickname, `${SITE.nickname} ${SITE.familyName}`, ...SITE.alsoWritten],
    url: SITE.url,
    image: { "@type": "ImageObject", url: abs(SITE.photo), contentUrl: abs(SITE.photo), width: 1086, height: 1448, caption: SITE.name },
    jobTitle: SITE.role,
    email: `mailto:${SITE.email}`,
    address: { "@type": "PostalAddress", addressCountry: SITE.country },
    worksFor: { "@type": "Organization", name: "Atlass Partners" },
    knowsAbout: SKILLS.flatMap((s) => s.items),
    sameAs: [SITE.github, SITE.linkedin],
  };
}

export function profilePageLd(path: string): Json {
  return {
    "@context": "https://schema.org",
    "@type": "ProfilePage",
    url: abs(path),
    dateModified: SITE.contentDate,
    mainEntity: person,
  };
}

export function serviceLd(service: Service): Json {
  return {
    "@context": "https://schema.org",
    "@type": "Service",
    "@id": abs(`/services/${service.slug}#service`),
    name: service.name,
    serviceType: service.seoTitle,
    description: service.description,
    url: abs(`/services/${service.slug}`),
    provider: person,
    areaServed: "Worldwide",
  };
}

export function placeServiceLd(place: Place): Json {
  return {
    "@context": "https://schema.org",
    "@type": "Service",
    "@id": abs(`${placeHref(place)}#service`),
    name: placeTitle(place),
    serviceType: "Freelance web development and SEO",
    description: place.description,
    url: abs(placeHref(place)),
    provider: person,
    areaServed:
      place.kind === "city"
        ? { "@type": "City", name: place.name, containedInPlace: { "@type": "Country", name: place.country } }
        : { "@type": "Country", name: place.name },
  };
}

export function catalogLd(): Json {
  return {
    "@context": "https://schema.org",
    "@type": "OfferCatalog",
    name: "Freelance services",
    url: abs("/services"),
    itemListElement: SERVICES.map((s) => ({
      "@type": "Offer",
      itemOffered: { "@type": "Service", name: s.name, description: s.summary, url: abs(`/services/${s.slug}`), provider: person },
    })),
  };
}

export function blogPostingLd(post: Post): Json {
  const url = abs(`/blog/${post.slug}`);
  return {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    mainEntityOfPage: url,
    url,
    headline: post.title,
    description: post.description,
    datePublished: post.date,
    dateModified: post.date,
    inLanguage: "en",
    image: abs(`/blog/${post.slug}/opengraph-image`),
    author: { "@type": "Person", "@id": personId, name: SITE.name, url: abs("/about") },
    publisher: person,
    citation: post.sources.map((s) => ({ "@type": "CreativeWork", name: s.title, url: s.url, publisher: s.publisher })),
  };
}

export function breadcrumbLd(items: { name: string; path: string }[]): Json {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, i) => ({ "@type": "ListItem", position: i + 1, name: item.name, item: abs(item.path) })),
  };
}

export function faqLd(faqs: Faq[]): Json {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
  };
}
