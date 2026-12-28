import type { NextConfig } from "next";

// Addresses from the earlier site at samridhichakravarty.tech, so links people already have keep working.
const MOVED: [string, string][] = [
  ["/freelance", "/services"],
  ["/freelance/start", "/contact#note"],
  ["/quote", "/contact#note"],
  ["/freelance/web-apps", "/services#saas"],
  ["/freelance/ai-features", "/services#ai-integration"],
  ["/freelance/apis-backends", "/services#saas"],
  ["/freelance/sites-dashboards", "/services#websites"],
  ["/freelance/:path*", "/services"],
  ["/recruiters", "/experience"],
  ["/play", "/"],
  ["/media/Samridhi-Chakravarty-Resume.pdf", "/resume"],
  // each service and each role is now a section of one page
  ["/services/websites", "/services#websites"],
  ["/services/saas", "/services#saas"],
  ["/services/blog-writing", "/services#blog-writing"],
  ["/services/ai-integration", "/services#ai-integration"],
  ["/services/seo-management", "/services#seo-management"],
  ["/experience/atlass-ai-product-support-engineer", "/experience#atlass-ai-product-support-engineer"],
  ["/experience/atlass-trainee-forward-deployment-engineer", "/experience#atlass-trainee-forward-deployment-engineer"],
  ["/experience/scaleneworks-intern", "/experience#scaleneworks-intern"],
  ["/experience/hranker-web-content-writer", "/experience#hranker-web-content-writer"],
  ["/experience/freelance", "/work"],
  // project pages are gone: the work is confidential
  ["/work/:project", "/work"],
];

const nextConfig: NextConfig = {
  reactStrictMode: true,
  devIndicators: false,
  agentRules: false,
  compiler: {
    // errors stay, so a mail that fails to send shows up in the server's log
    removeConsole: process.env.NODE_ENV === "production" ? { exclude: ["error"] } : false,
  },
  async redirects() {
    return MOVED.map(([source, destination]) => ({ source, destination, permanent: true }));
  },
};

export default nextConfig;
