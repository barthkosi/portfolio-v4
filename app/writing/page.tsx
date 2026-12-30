import type { Metadata, Viewport } from "next";
import { WritingIndex } from "@/components/interface/WritingIndex";
import { getWritingPosts } from "@/lib/writing";

export const metadata: Metadata = {
  title: "Writing.",
  alternates: {
    canonical: "/writing",
  },
};

export const viewport: Viewport = {
  themeColor: "#F5F5F5",
};

export default async function WritingPage() {
  const posts = await getWritingPosts();
  return <WritingIndex posts={posts} />;
}
