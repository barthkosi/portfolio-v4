import Link from "next/link";
import type { ComponentType } from "react";
import type { MDXProps } from "mdx/types";
import { useMDXComponents } from "@/mdx-components";
import { formatWritingDate, type WritingPostMeta } from "@/lib/writing";
import { resolveWritingMediaSrc } from "@/lib/writing-media";

export function WritingPost({
  post,
  Content,
}: {
  post: WritingPostMeta;
  Content: ComponentType<MDXProps>;
}) {
  const cover = resolveWritingMediaSrc(post.coverImage);
  const components = useMDXComponents();

  return (
    <div className="min-h-svh bg-background-primary pt-[max(18px,env(safe-area-inset-top,0px))] pb-[max(48px,env(safe-area-inset-bottom,0px))] text-content-primary">
      <article className="mx-auto flex w-full max-w-[720px] flex-col px-6 sm:px-12 min-[1200px]:px-0">
        <Link
          href="/writing"
          className="inline-flex size-10 items-center justify-center rounded-full border border-border-default bg-background-secondary text-content-primary"
          aria-label="Back to writing"
        >
          <svg
            aria-hidden="true"
            width="20"
            height="20"
            viewBox="0 0 20 20"
            fill="none"
          >
            <path
              d="M12.5 4.5 7 10l5.5 5.5"
              stroke="currentColor"
              strokeWidth="1.6"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </Link>

        <header className="flex flex-col gap-3 pt-7">
          <p className="m-0 font-[family-name:var(--font-family-heading)] text-[12px] leading-[1.2] font-normal tracking-[-0.01em] text-content-primary/60 md:text-[13px]">
            <time dateTime={post.date}>{formatWritingDate(post.date)}</time>
            {post.genre.length > 0 ? ` · ${post.genre.join(", ")}` : ""}
            {post.draft ? " · Draft" : ""}
          </p>
          <h1 className="m-0 font-[family-name:var(--font-family-heading)] text-[clamp(28px,7.2vw,34px)] leading-[1.15] font-medium tracking-[-0.03em] text-pretty">
            {post.title}
          </h1>
          {post.description ? (
            <p className="m-0 font-[family-name:var(--font-family-body)] text-[16px] leading-[1.55] tracking-[-0.01em] text-pretty text-content-primary/70">
              {post.description}
            </p>
          ) : null}
          {post.liveLink ? (
            <p className="m-0 pt-1">
              <a
                href={post.liveLink}
                target="_blank"
                rel="noopener noreferrer"
                className="font-[family-name:var(--font-family-body)] text-[15px] leading-[1.4] text-content-primary underline decoration-border-default underline-offset-[3px]"
              >
                Open live link
              </a>
            </p>
          ) : null}
        </header>

        {cover ? (
          <img
            src={cover}
            alt={post.title}
            width={post.coverWidth}
            height={post.coverHeight}
            className="mt-8 block h-auto w-full rounded-[16px] bg-background-secondary"
          />
        ) : null}

        <div className="pt-4 pb-8">
          <Content components={components} />
        </div>
      </article>
    </div>
  );
}
