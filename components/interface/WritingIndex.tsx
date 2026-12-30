import Link from "next/link";
import {
  formatWritingDate,
  type WritingPostMeta,
} from "@/lib/writing";
import { resolveWritingMediaSrc } from "@/lib/writing-media";

export function WritingIndex({ posts }: { posts: WritingPostMeta[] }) {
  return (
    <div className="min-h-svh bg-background-primary pt-[max(18px,env(safe-area-inset-top,0px))] pb-[max(40px,env(safe-area-inset-bottom,0px))] text-content-primary">
      <header className="flex flex-col items-start gap-7 px-6 pb-7 sm:px-12 min-[1200px]:px-[clamp(48px,5.2vw,96px)] min-[1200px]:pt-9">
        <Link
          href="/"
          className="inline-flex size-10 items-center justify-center rounded-full border border-border-default bg-background-secondary text-content-primary"
          aria-label="Back to home"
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
        <h1 className="m-0 font-[family-name:var(--font-family-heading)] text-[clamp(28px,7.2vw,34px)] leading-[1.15] font-medium tracking-[-0.03em]">
          Writing.
        </h1>
      </header>

      <ol className="m-0 flex list-none flex-col gap-8 px-6 sm:px-12 min-[1200px]:gap-10 min-[1200px]:px-[clamp(48px,5.2vw,96px)]">
        {posts.map((post) => {
          const cover = resolveWritingMediaSrc(post.coverImage);
          const title = post.cardTitle ?? post.title;
          return (
            <li key={post.slug} className="m-0">
              <Link
                href={`/writing/${post.slug}`}
                className="flex flex-col gap-4 text-content-primary no-underline min-[1200px]:flex-row min-[1200px]:items-start min-[1200px]:gap-8"
              >
                {cover ? (
                  <img
                    src={cover}
                    alt=""
                    width={post.coverWidth}
                    height={post.coverHeight}
                    className="block h-auto w-full rounded-[16px] bg-background-secondary min-[1200px]:w-[280px] min-[1200px]:shrink-0"
                  />
                ) : null}
                <div className="flex min-w-0 flex-1 flex-col gap-2">
                  <p className="m-0 font-[family-name:var(--font-family-heading)] text-[12px] leading-[1.2] font-normal tracking-[-0.01em] text-content-primary/60 md:text-[13px]">
                    <time dateTime={post.date}>{formatWritingDate(post.date)}</time>
                    {post.genre.length > 0 ? ` · ${post.genre.join(", ")}` : ""}
                    {post.draft ? " · Draft" : ""}
                  </p>
                  <h2 className="m-0 font-[family-name:var(--font-family-heading)] text-[22px] leading-[1.2] font-medium tracking-[-0.03em] text-pretty md:text-[24px]">
                    {title}
                  </h2>
                  {post.description ? (
                    <p className="m-0 max-w-[40em] font-[family-name:var(--font-family-body)] text-[16px] leading-[1.55] tracking-[-0.01em] text-pretty text-content-primary/70">
                      {post.description}
                    </p>
                  ) : null}
                </div>
              </Link>
            </li>
          );
        })}
      </ol>
    </div>
  );
}
