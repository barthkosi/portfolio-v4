import Link from "next/link";
import {
  formatWritingDate,
  type WritingPostMeta,
} from "@/lib/writing";
import { resolveWritingMediaSrc } from "@/lib/writing-media";

export function WritingIndex({ posts }: { posts: WritingPostMeta[] }) {
  return (
    <div className="min-h-svh bg-background-primary text-content-primary">
      <div className="mx-auto w-full max-w-[1200px] px-6 pt-28 pb-16 sm:px-8 sm:pt-32">
        <header className="mx-auto flex max-w-[52rem] flex-col items-center text-center">
          <p className="blog-eyebrow m-0 text-content-primary">
            <Link href="/" className="text-content-primary no-underline">
              Home
            </Link>
          </p>
          <h1 className="blog-h1 mt-7 text-content-primary">Writing</h1>
        </header>

        <ol className="mx-auto mt-14 flex w-full max-w-[720px] list-none flex-col gap-12 p-0 sm:mt-16">
          {posts.map((post) => {
            const cover = resolveWritingMediaSrc(post.coverImage);
            const title = post.cardTitle ?? post.title;
            return (
              <li key={post.slug} className="m-0">
                <Link
                  href={`/writing/${post.slug}`}
                  className="flex flex-col gap-4 text-content-primary no-underline"
                >
                  {cover ? (
                    <img
                      src={cover}
                      alt=""
                      width={post.coverWidth}
                      height={post.coverHeight}
                      className="block h-auto w-full rounded-[16px] bg-background-secondary"
                    />
                  ) : null}
                  <p className="blog-eyebrow m-0 text-content-primary">
                    <time dateTime={post.date}>{formatWritingDate(post.date)}</time>
                    {post.genre.length > 0 ? ` · ${post.genre.join(", ")}` : ""}
                    {post.draft ? " · Draft" : ""}
                  </p>
                  <h2 className="blog-h2 m-0 text-content-primary">{title}</h2>
                  {post.description ? (
                    <p className="blog-body m-0 text-pretty text-content-primary">
                      {post.description}
                    </p>
                  ) : null}
                </Link>
              </li>
            );
          })}
        </ol>
      </div>
    </div>
  );
}
