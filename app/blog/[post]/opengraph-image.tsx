import { POSTS, postBySlug } from "@/lib/blog";
import { ogImage, ogSize } from "@/lib/og";

export const alt = "Samridhi Chakravarty";
export const size = ogSize;
export const contentType = "image/png";
export const generateStaticParams = () => POSTS.map((x) => ({ post: x.slug }));

export default async function Image({ params }: { params: Promise<{ post: string }> }) {
  const item = postBySlug((await params).post)!;
  return ogImage(item.topic, item.title);
}
