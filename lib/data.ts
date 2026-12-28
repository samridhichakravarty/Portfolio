// Work history, education and skills. Taken from the résumé and profile; nothing invented.
// Project work is confidential, so none is listed.

export type Role = {
  slug: string;
  title: string;
  org: string;
  dates: string;
  place: string;
  summary: string;
  did: string[];
  skills: string[];
  forClients: string;
};

// Jobs and internships, newest first.
export const ROLES: Role[] = [
  {
    slug: "atlass-ai-product-support-engineer",
    title: "AI Product & Support Engineer",
    org: "Atlass Partners",
    dates: "Aug 2026 to present",
    place: "India",
    summary: "Building AI features into web products and giving technical support.",
    did: ["Build AI-powered features for web products", "Integrate AI services through their APIs", "Give technical support across products and clients"],
    skills: ["AI API integration", "Technical support", "Node.js", "Next.js"],
    forClients: "If you want an AI feature in your product, this is work I already do.",
  },
  {
    slug: "atlass-trainee-forward-deployment-engineer",
    title: "Trainee Forward Deployment Engineer",
    org: "Atlass Partners",
    dates: "May to July 2026",
    place: "India",
    summary: "Turning client requirements into product features and keeping company websites healthy.",
    did: [
      "Worked with clients to understand requirements and identify technical needs",
      "Developed features with cross-functional teams",
      "Maintained and improved company websites: interface, content and functionality",
      "Gave technical support across products and clients, covering development and business needs",
    ],
    skills: ["Requirements gathering", "Web development", "Technical support", "Collaboration"],
    forClients: "I'm used to turning a business request into a clear technical plan.",
  },
  {
    slug: "scaleneworks-intern",
    title: "Intern",
    org: "ScaleneWorks",
    dates: "May to June 2025",
    place: "Remote",
    summary: "A two-month internship building responsive web applications with database integration.",
    did: [
      "Built several web applications with HTML, CSS, JavaScript and back-end technologies",
      "Made responsive interfaces and interactions with JavaScript and the DOM",
      "Integrated MySQL databases",
      "Collaborated, debugged and followed structured development practices",
    ],
    skills: ["HTML", "CSS", "JavaScript", "MySQL", "Responsive design"],
    forClients: "The basics done properly: layouts that adapt and data that is stored correctly.",
  },
  {
    slug: "hranker-web-content-writer",
    title: "Web Content Writer",
    org: "HRanker",
    dates: "Apr 2024 to Sep 2025",
    place: "Remote",
    summary: "An internship of a year and a half writing web content.",
    did: ["Wrote web content for HRanker as a remote intern", "Kept at it for a year and a half, alongside my degree"],
    skills: ["Web content writing", "Remote work"],
    forClients: "A website needs words as well as code, and writing for the web is work I have done before.",
  },
];

// Freelance work is described on its own, and no client is ever named.
export const FREELANCE: Role = {
  slug: "freelance",
  title: "Freelance Developer & SEO Manager",
  org: "Independent",
  dates: "1+ year",
  place: "India and remote",
  summary: "Websites, SaaS applications, source-backed blogs, AI features and SEO management for clients.",
  did: [
    "Build websites and SaaS applications for clients",
    "Write blog articles from sources, with citations",
    "Manage SEO, from technical fixes to content and local search",
    "Add AI features to websites and apps",
    "Agree terms up front: free first call, 50/50 payment, weekly previews, client ownership",
  ],
  skills: ["Next.js", "React", "Node.js", "SEO", "Content research", "AI API integration"],
  forClients: "This is the work you hire me for. You talk to the person who does it.",
};

export const EDUCATION = [
  {
    school: "Poornima University",
    course: "B.Tech, Computer Science Engineering (AI & Data Science)",
    dates: "2023 to 2027",
    place: "India",
  },
] as const;

export const STRENGTHS = ["Problem solving", "Learning fast", "Collaboration"] as const;

export const SKILLS = [
  { group: "SEO", items: ["Technical SEO", "On-page SEO", "Search Console", "Google Business Profile", "Sourced content"] },
  { group: "Front end", items: ["React.js", "Next.js", "Responsive design", "DOM"] },
  { group: "Back end", items: ["Node.js", "REST APIs", "Socket.IO", "JWT"] },
  { group: "Languages", items: ["JavaScript", "TypeScript", "Python", "HTML5", "CSS3"] },
  { group: "Data", items: ["MongoDB", "MySQL", "Supabase", "Database fundamentals"] },
  { group: "AI", items: ["AI API integration", "AI fundamentals", "Data science fundamentals"] },
  { group: "Tools", items: ["Git", "GitHub", "Vercel", "Cloudinary", "Resend"] },
] as const;
