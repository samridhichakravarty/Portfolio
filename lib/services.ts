export type ServiceSlug = "websites" | "saas" | "blog-writing" | "ai-integration" | "seo-management";

export type Service = {
  slug: ServiceSlug;
  name: string;
  heading: string;
  seoTitle: string;
  description: string;
  summary: string;
  deliverables: string[];
  fit: string[];
  // Options offered in the quote builder.
  features: string[];
};

export const SERVICES: Service[] = [
  {
    slug: "websites",
    name: "Websites",
    heading: "Websites that load fast and get found",
    seoTitle: "Freelance Website Developer, Remote Worldwide",
    description:
      "Business websites and landing pages in Next.js and React: fast on phones, SEO basics built in and yours to own. Freelance developer for clients anywhere.",
    summary: "Business sites and landing pages that load fast, read well on phones and are set up for search.",
    deliverables: [
      "Design and build in Next.js and React",
      "Layouts designed for phones first",
      "SEO basics built in: titles, descriptions, sitemap and structured data",
      "Enquiry, contact and booking sections",
      "Simple content editing if you want to update it yourself",
      "Deployment and a walkthrough when we hand over",
    ],
    fit: [
      "You need your first proper website",
      "Your current site is slow or hard to update",
      "You are launching something and need a landing page",
    ],
    features: ["Business website", "Landing page", "Redesign of an existing site", "Content editing", "Booking or enquiry form"],
  },
  {
    slug: "saas",
    name: "SaaS applications",
    heading: "SaaS applications, from first version to launch",
    seoTitle: "Freelance SaaS Developer for Startups",
    description:
      "SaaS apps with logins, roles, dashboards, databases and email workflows, built with Next.js and Node.js by a freelance developer for teams anywhere.",
    summary: "Web apps with accounts, dashboards and databases, built step by step with previews every week.",
    deliverables: [
      "Login and role-based access",
      "Admin dashboard for your team",
      "Database design with MongoDB, MySQL or Supabase",
      "Server APIs in Node.js",
      "Automated emails, for example with Resend",
      "File uploads, for example with Cloudinary",
      "Deployment and handover notes",
    ],
    fit: [
      "You have a product idea and need a first version",
      "Your team runs on spreadsheets and needs a proper tool",
      "You need a dashboard for leads, content or operations",
    ],
    features: ["Login and user roles", "Admin dashboard", "Database", "Automated emails", "File uploads", "Real-time chat or live updates", "Custom calculators"],
  },
  {
    slug: "blog-writing",
    name: "Source-backed blogs",
    heading: "Blog writing where every claim has a source",
    seoTitle: "Freelance Blog Writer With Cited Sources",
    description:
      "Blog articles researched from primary sources, cited line by line and written for search. No source, no publish. Freelance writer and developer, remote.",
    summary: "Articles researched from sources you can open, with numbered citations and a source list.",
    deliverables: [
      "Topic and search-intent plan",
      "Research from primary sources such as official documents",
      "Article with numbered citations and a source list",
      "Title, description and headings written for search",
      "Internal links to your pages",
      "Revisions as agreed in your quote",
    ],
    fit: [
      "Your blog is empty or out of date",
      "You want posts readers can trust and check",
      "You need content that supports your SEO",
    ],
    features: ["Single article", "Monthly articles", "Topic research", "Publishing on your site"],
  },
  {
    slug: "ai-integration",
    name: "AI features",
    heading: "AI features that help, with a human in the loop",
    seoTitle: "Freelance AI Integration Developer",
    description:
      "Chat assistants, AI drafting and automations added to your website or app through hosted model APIs, with keys kept on the server.",
    summary: "Chat assistants, drafting tools and automations connected to your site or app.",
    deliverables: [
      "Assistant or chat connected to a hosted model API",
      "AI-assisted drafting with review before anything publishes",
      "Prompt design, input limits and fallbacks",
      "API keys kept on the server",
      "Usage limits and a plain note on how it runs",
    ],
    fit: [
      "You answer the same questions every day",
      "Your team drafts repetitive content",
      "You want one focused AI feature, not a rebuild",
    ],
    features: ["Chat assistant", "Content drafting tool", "Workflow automation", "Add AI to an existing site"],
  },
  {
    slug: "seo-management",
    name: "SEO management",
    heading: "SEO management by a developer who can also fix it",
    seoTitle: "Freelance SEO Manager for Small Businesses",
    description:
      "Hire a freelance SEO manager: technical audit, on-page fixes, sourced content, Search Console, Google Business Profile and regular reports.",
    summary: "I run your SEO: audit, fixes, content and local search, with regular reports. One-off or ongoing.",
    deliverables: [
      "Technical audit: crawling, indexing, speed and structured data",
      "On-page fixes: titles, descriptions, headings and internal links",
      "Content written from sources",
      "Google Search Console setup and monitoring",
      "Google Business Profile setup or clean-up",
      "Regular reports on what changed and what moved",
    ],
    fit: [
      "Your site exists but people can't find it",
      "You want one person to handle SEO and the code fixes",
      "You are a local business that should show up in searches nearby",
    ],
    features: ["One-off SEO audit", "Ongoing SEO management", "Technical fixes", "Local SEO and Business Profile", "SEO content"],
  },
];

export const serviceBySlug = (slug: string) => SERVICES.find((s) => s.slug === slug);
