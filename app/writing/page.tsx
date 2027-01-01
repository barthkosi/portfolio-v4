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
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#FFFFFF" },
    { media: "(prefers-color-scheme: dark)", color: "#000000" },
  ],
};

export default async function WritingPage() {
  const posts = await getWritingPosts();
  return <WritingIndex posts={posts} />;
}
