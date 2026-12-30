import Link from "next/link";
import type { ComponentType } from "react";
import type { MDXProps } from "mdx/types";
import { useMDXComponents } from "@/mdx-components";
import {
  formatWritingEyebrowDate,
  type WritingPostMeta,
} from "@/lib/writing";
import { resolveWritingMediaSrc } from "@/lib/writing-media";

export function WritingPost({
  post,
  Content,
  readMinutes,
}: {
  post: WritingPostMeta;
  Content: ComponentType<MDXProps>;
  readMinutes: number;
}) {
  const cover = resolveWritingMediaSrc(post.coverImage);
  const components = useMDXComponents();

  return (
    <div className="min-h-svh bg-background-primary text-content-primary">
      <article className="relative mx-auto w-full max-w-[1200px] px-6 pt-28 pb-16 sm:px-8 sm:pt-32">
        <header className="mx-auto flex max-w-[52rem] flex-col items-center text-center">
          <p className="blog-eyebrow m-0 flex flex-wrap items-center justify-center gap-x-2 gap-y-3 text-content-primary">
            {post.genre.length > 0 ? (
              <span className="uppercase tracking-[0.02em]">
                {post.genre.join(", ")}
              </span>
            ) : null}
            <Link
              href="/writing"
              className="ml-2 border-l border-border-default pl-4 text-content-primary no-underline"
            >
              Writing
            </Link>
            <span className="ml-2 border-l border-border-default pl-4">
              <time dateTime={post.date}>
                {formatWritingEyebrowDate(post.date)}
              </time>
              {` · ${readMinutes} min`}
              {post.draft ? " · Draft" : ""}
            </span>
          </p>
          <h1 className="blog-h1 mt-7 text-content-primary">{post.title}</h1>
          {post.description ? (
            <p className="blog-body mt-5 max-w-[58ch] text-pretty text-content-primary">
              {post.description}
            </p>
          ) : null}
          {post.liveLink ? (
            <p className="blog-body mt-4">
              <a
                href={post.liveLink}
                target="_blank"
                rel="noopener noreferrer"
                className="text-content-primary"
              >
                Open live link
              </a>
            </p>
          ) : null}
        </header>

        <div className="mx-auto mt-14 w-full max-w-[720px] sm:mt-16">
          {cover ? (
            <img
              src={cover}
              alt={post.title}
              width={post.coverWidth}
              height={post.coverHeight}
              className="mb-8 block h-auto w-full max-w-none rounded-[16px] bg-background-secondary lg:-mx-8 lg:w-[calc(100%+64px)]"
            />
          ) : null}
          <Content components={components} />
        </div>
      </article>
    </div>
  );
}
