import type { Metadata } from "next";
import { JsonLd } from "@/components/site/JsonLd";
import { PageTransition } from "@/components/site/PageTransition";
import { World } from "@/components/world/World";
import { profilePageLd } from "@/lib/schema";
import { pageMeta } from "@/lib/seo";
import { SITE } from "@/lib/site";

export const metadata: Metadata = pageMeta({ title: SITE.title, description: SITE.description, path: "/", absolute: true });

export default function Home() {
  return (
    <PageTransition>
      <JsonLd data={profilePageLd("/")} />
      <World />
    </PageTransition>
  );
}
