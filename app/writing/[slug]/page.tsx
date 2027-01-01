import type { Metadata, Viewport } from "next";
import { notFound } from "next/navigation";
import { WritingPost } from "@/components/interface/WritingPost";
import { getWritingPost, getWritingPosts } from "@/lib/writing";

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#FFFFFF" },
    { media: "(prefers-color-scheme: dark)", color: "#000000" },
  ],
};

export async function generateStaticParams() {
  const posts = await getWritingPosts();
  return posts.map((post) => ({ slug: post.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const post = await getWritingPost(slug);
  if (!post) return {};

  const coverImage = post.meta.coverImage;
  return {
    title: post.meta.title,
    description: post.meta.description || undefined,
    alternates: {
      canonical: `/writing/${post.meta.slug}`,
    },
    openGraph: {
      type: "article",
      title: post.meta.title,
      description: post.meta.description || undefined,
      ...(coverImage
        ? {
            images: [
              {
                url: coverImage,
                ...(post.meta.coverWidth && post.meta.coverHeight
                  ? {
                      width: post.meta.coverWidth,
                      height: post.meta.coverHeight,
                    }
                  : {}),
                alt: post.meta.title,
              },
            ],
          }
        : {}),
    },
  };
}

export default async function WritingPostPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const post = await getWritingPost(slug);
  if (!post) notFound();

  return (
    <WritingPost
      post={post.meta}
      Content={post.Content}
      readMinutes={post.meta.readMinutes ?? 1}
    />
  );
}
