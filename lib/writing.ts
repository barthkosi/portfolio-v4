import type { ComponentType } from "react";
import type { MDXProps } from "mdx/types";

export type WritingFrontmatter = {
  title: string;
  description: string;
  date: string;
  coverImage?: string;
  coverWidth?: number;
  coverHeight?: number;
  genre: string[];
  draft: boolean;
  liveLink?: string;
  cardTitle?: string;
  readMinutes?: number;
};

export type WritingPostMeta = WritingFrontmatter & {
  slug: string;
};

export type WritingMdxModule = {
  default: ComponentType<MDXProps>;
  frontmatter: WritingFrontmatter;
};

// Add a loader here when a new file lands in content/writing/.
const POST_LOADERS: Record<string, () => Promise<WritingMdxModule>> = {
  "kill-the-ego": () => import("@/content/writing/kill-the-ego.mdx"),
  replacement: () => import("@/content/writing/replacement.mdx"),
  lover: () => import("@/content/writing/lover.mdx"),
  performance: () => import("@/content/writing/performance.mdx"),
  "everything-a-post-can-hold": () =>
    import("@/content/writing/everything-a-post-can-hold.mdx"),
};

function isDraftVisible(): boolean {
  return process.env.NODE_ENV !== "production";
}

function normalizeFrontmatter(
  slug: string,
  frontmatter: WritingFrontmatter,
): WritingPostMeta {
  return {
    slug,
    title: frontmatter.title,
    description: frontmatter.description,
    date: frontmatter.date,
    genre: Array.isArray(frontmatter.genre) ? frontmatter.genre : [],
    draft: Boolean(frontmatter.draft),
    ...(frontmatter.coverImage ? { coverImage: frontmatter.coverImage } : {}),
    ...(typeof frontmatter.coverWidth === "number"
      ? { coverWidth: frontmatter.coverWidth }
      : {}),
    ...(typeof frontmatter.coverHeight === "number"
      ? { coverHeight: frontmatter.coverHeight }
      : {}),
    ...(frontmatter.liveLink ? { liveLink: frontmatter.liveLink } : {}),
    ...(frontmatter.cardTitle ? { cardTitle: frontmatter.cardTitle } : {}),
    ...(typeof frontmatter.readMinutes === "number"
      ? { readMinutes: frontmatter.readMinutes }
      : {}),
  };
}

function isVisible(post: WritingPostMeta): boolean {
  return isDraftVisible() || !post.draft;
}

export function getWritingSlugs(): string[] {
  return Object.keys(POST_LOADERS);
}

export async function getWritingPost(
  slug: string,
): Promise<{ meta: WritingPostMeta; Content: ComponentType<MDXProps> } | null> {
  const load = POST_LOADERS[slug];
  if (!load) return null;

  const mdxModule = await load();
  const meta = normalizeFrontmatter(slug, mdxModule.frontmatter);
  if (!isVisible(meta)) return null;

  return { meta, Content: mdxModule.default };
}

export async function getWritingPosts(): Promise<WritingPostMeta[]> {
  const posts = await Promise.all(
    getWritingSlugs().map(async (slug) => {
      const load = POST_LOADERS[slug];
      const mdxModule = await load();
      return normalizeFrontmatter(slug, mdxModule.frontmatter);
    }),
  );

  return posts.filter(isVisible).sort((a, b) => {
    const aTime = Date.parse(a.date);
    const bTime = Date.parse(b.date);
    if (bTime !== aTime) return bTime - aTime;
    return a.title.localeCompare(b.title);
  });
}

export function formatWritingDate(date: string): string {
  const parsed = new Date(date.length === 10 ? `${date}T00:00:00Z` : date);
  if (Number.isNaN(parsed.getTime())) return date;
  return parsed.toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
    timeZone: "UTC",
  });
}

export function formatWritingEyebrowDate(date: string): string {
  const parsed = new Date(date.length === 10 ? `${date}T00:00:00Z` : date);
  if (Number.isNaN(parsed.getTime())) return date;
  return parsed.toLocaleDateString("en-GB", {
    day: "numeric",
    month: "short",
    year: "numeric",
    timeZone: "UTC",
  });
}

