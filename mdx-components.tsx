import Link from "next/link";
import type { MDXComponents } from "mdx/types";
import type {
  AnchorHTMLAttributes,
  BlockquoteHTMLAttributes,
  HTMLAttributes,
  ImgHTMLAttributes,
  OlHTMLAttributes,
  TableHTMLAttributes,
  VideoHTMLAttributes,
} from "react";
import { resolveWritingMediaSrc } from "@/lib/writing-media";

const headingClass =
  "m-0 font-[family-name:var(--font-family-heading)] font-medium tracking-[-0.03em] text-pretty text-content-primary";
const bodyClass =
  "m-0 font-[family-name:var(--font-family-body)] text-[16px] leading-[1.55] font-normal tracking-[-0.01em] text-pretty text-content-primary";

function Figure({
  src,
  alt,
  caption,
  width,
  height,
}: {
  src?: string;
  alt?: string;
  caption?: string;
  width?: number | string;
  height?: number | string;
}) {
  const resolved = resolveWritingMediaSrc(src);
  if (!resolved) return null;

  const numericWidth = typeof width === "number" ? width : undefined;
  const numericHeight = typeof height === "number" ? height : undefined;

  return (
    <figure className="m-0 flex w-full flex-col gap-2 pt-6">
      <img
        src={resolved}
        alt={alt ?? caption ?? ""}
        width={numericWidth}
        height={numericHeight}
        className="block h-auto w-full rounded-[16px] bg-background-secondary"
      />
      {caption ? (
        <figcaption className="m-0 text-center font-[family-name:var(--font-family-body)] text-[12px] leading-[1.4] tracking-[-0.01em] text-content-primary/60">
          {caption}
        </figcaption>
      ) : null}
    </figure>
  );
}

export function Video({
  src,
  caption,
  poster,
  ...props
}: VideoHTMLAttributes<HTMLVideoElement> & {
  caption?: string;
  poster?: string;
}) {
  const resolved = resolveWritingMediaSrc(typeof src === "string" ? src : undefined);
  const resolvedPoster = resolveWritingMediaSrc(poster);
  if (!resolved) return null;

  return (
    <figure className="m-0 flex w-full flex-col gap-2 pt-6">
      <video
        {...props}
        src={resolved}
        poster={resolvedPoster ?? undefined}
        controls
        playsInline
        className="block h-auto w-full rounded-[16px] bg-background-secondary"
      />
      {caption ? (
        <figcaption className="m-0 text-center font-[family-name:var(--font-family-body)] text-[12px] leading-[1.4] tracking-[-0.01em] text-content-primary/60">
          {caption}
        </figcaption>
      ) : null}
    </figure>
  );
}

function MdxLink({
  href,
  children,
  ...props
}: AnchorHTMLAttributes<HTMLAnchorElement>) {
  const className =
    "text-content-primary underline decoration-border-default underline-offset-[3px]";

  if (href?.startsWith("/")) {
    return (
      <Link href={href} className={className}>
        {children}
      </Link>
    );
  }

  const isExternal = Boolean(href && /^https?:\/\//i.test(href));
  return (
    <a
      {...props}
      href={href}
      className={className}
      {...(isExternal
        ? { target: "_blank", rel: "noopener noreferrer" }
        : {})}
    >
      {children}
    </a>
  );
}

const components: MDXComponents = {
  h1: ({ children, ...props }: HTMLAttributes<HTMLHeadingElement>) => (
    <h1
      {...props}
      className={`${headingClass} pt-10 pb-2 text-[clamp(28px,7.2vw,34px)] leading-[1.15]`}
    >
      {children}
    </h1>
  ),
  h2: ({ children, ...props }: HTMLAttributes<HTMLHeadingElement>) => (
    <h2
      {...props}
      className={`${headingClass} pt-10 pb-2 text-[clamp(22px,5.4vw,28px)] leading-[1.2]`}
    >
      {children}
    </h2>
  ),
  h3: ({ children, ...props }: HTMLAttributes<HTMLHeadingElement>) => (
    <h3
      {...props}
      className={`${headingClass} pt-8 pb-2 text-[20px] leading-[1.25]`}
    >
      {children}
    </h3>
  ),
  h4: ({ children, ...props }: HTMLAttributes<HTMLHeadingElement>) => (
    <h4 {...props} className={`${headingClass} pt-7 pb-2 text-[18px] leading-[1.3]`}>
      {children}
    </h4>
  ),
  h5: ({ children, ...props }: HTMLAttributes<HTMLHeadingElement>) => (
    <h5 {...props} className={`${headingClass} pt-6 pb-2 text-[16px] leading-[1.3]`}>
      {children}
    </h5>
  ),
  h6: ({ children, ...props }: HTMLAttributes<HTMLHeadingElement>) => (
    <h6 {...props} className={`${headingClass} pt-6 pb-2 text-[15px] leading-[1.3]`}>
      {children}
    </h6>
  ),
  p: ({ children, ...props }: HTMLAttributes<HTMLParagraphElement>) => (
    <p {...props} className={`${bodyClass} pt-3`}>
      {children}
    </p>
  ),
  a: MdxLink,
  ul: ({ children, ...props }: HTMLAttributes<HTMLUListElement>) => (
    <ul
      {...props}
      className={`${bodyClass} mt-3 list-disc space-y-2 pl-5`}
    >
      {children}
    </ul>
  ),
  ol: ({ children, ...props }: OlHTMLAttributes<HTMLOListElement>) => (
    <ol
      {...props}
      className={`${bodyClass} mt-3 list-decimal space-y-2 pl-5`}
    >
      {children}
    </ol>
  ),
  li: ({ children, ...props }: HTMLAttributes<HTMLLIElement>) => (
    <li {...props} className="pl-1">
      {children}
    </li>
  ),
  blockquote: ({
    children,
    ...props
  }: BlockquoteHTMLAttributes<HTMLQuoteElement>) => (
    <blockquote
      {...props}
      className="mt-3 border-l border-border-default pl-4 font-[family-name:var(--font-family-heading)] text-[20px] leading-[1.35] font-normal tracking-[-0.02em] text-pretty text-content-primary"
    >
      {children}
    </blockquote>
  ),
  hr: () => <hr className="mt-8 border-0 border-t border-border-default" />,
  strong: ({ children, ...props }: HTMLAttributes<HTMLElement>) => (
    <strong {...props} className="font-medium text-content-primary">
      {children}
    </strong>
  ),
  em: ({ children, ...props }: HTMLAttributes<HTMLElement>) => (
    <em {...props} className="italic">
      {children}
    </em>
  ),
  code: ({ children, ...props }: HTMLAttributes<HTMLElement>) => (
    <code
      {...props}
      className="rounded-[6px] bg-background-secondary px-[5px] py-[1px] font-mono text-[0.9em] text-content-primary"
    >
      {children}
    </code>
  ),
  pre: ({ children, ...props }: HTMLAttributes<HTMLPreElement>) => (
    <pre
      {...props}
      className="mt-4 overflow-x-auto rounded-[16px] border border-border-default bg-background-secondary p-4 font-mono text-[13px] leading-[1.55] text-content-primary [&_code]:bg-transparent [&_code]:p-0"
    >
      {children}
    </pre>
  ),
  img: ({
    src,
    alt,
    title,
    width,
    height,
  }: ImgHTMLAttributes<HTMLImageElement>) => (
    <Figure
      src={typeof src === "string" ? src : undefined}
      alt={alt}
      caption={title}
      width={width}
      height={height}
    />
  ),
  table: ({ children, ...props }: TableHTMLAttributes<HTMLTableElement>) => (
    <div className="mt-4 overflow-x-auto">
      <table
        {...props}
        className="w-full border-collapse text-left font-[family-name:var(--font-family-body)] text-[15px] leading-[1.5] text-content-primary"
      >
        {children}
      </table>
    </div>
  ),
  th: ({ children, ...props }: HTMLAttributes<HTMLTableCellElement>) => (
    <th
      {...props}
      className="border-b border-border-default px-3 py-2 font-medium"
    >
      {children}
    </th>
  ),
  td: ({ children, ...props }: HTMLAttributes<HTMLTableCellElement>) => (
    <td {...props} className="border-b border-border-default px-3 py-2">
      {children}
    </td>
  ),
  Figure,
  Video,
};

export function useMDXComponents(): MDXComponents {
  return components;
}

export default components;
