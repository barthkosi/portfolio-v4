import Link from "next/link";
import type { MDXComponents } from "mdx/types";
import {
  Children,
  isValidElement,
  type AnchorHTMLAttributes,
  type BlockquoteHTMLAttributes,
  type HTMLAttributes,
  type ImgHTMLAttributes,
  type OlHTMLAttributes,
  type ReactNode,
  type TableHTMLAttributes,
  type VideoHTMLAttributes,
} from "react";
import { WritingPlayground } from "@/components/interface/WritingPlayground";
import { resolveWritingMediaSrc } from "@/lib/writing-media";

function slugify(value: string): string {
  return value
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

function textFromChildren(children: ReactNode): string {
  return Children.toArray(children)
    .map((child) => {
      if (typeof child === "string" || typeof child === "number") {
        return String(child);
      }
      if (isValidElement<{ children?: ReactNode }>(child)) {
        return textFromChildren(child.props.children);
      }
      return "";
    })
    .join("");
}

function HeadingAnchor({
  id,
  children,
}: {
  id: string;
  children: ReactNode;
}) {
  return (
    <a href={`#${id}`} data-heading-anchor="">
      {children}
    </a>
  );
}

function BlogHeading({
  as: Tag,
  className,
  children,
  id,
  ...props
}: HTMLAttributes<HTMLHeadingElement> & {
  as: "h2" | "h3" | "h4" | "h5" | "h6";
  className: string;
}) {
  const headingId = id || slugify(textFromChildren(children)) || undefined;
  return (
    <Tag {...props} id={headingId} className={`${className} text-content-primary`}>
      {headingId ? (
        <HeadingAnchor id={headingId}>{children}</HeadingAnchor>
      ) : (
        children
      )}
    </Tag>
  );
}

export function Figure({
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
    <figure className="my-8 flex w-full flex-col gap-2 lg:-mx-8 lg:w-[calc(100%+64px)]">
      <img
        src={resolved}
        alt={alt ?? caption ?? ""}
        width={numericWidth}
        height={numericHeight}
        className="block h-auto w-full max-w-none rounded-[16px] bg-background-secondary"
      />
      {caption ? (
        <figcaption className="label-sm m-0 text-center text-content-primary">
          {caption}
        </figcaption>
      ) : null}
    </figure>
  );
}

export function Image(props: {
  src?: string;
  alt?: string;
  caption?: string;
  width?: number | string;
  height?: number | string;
}) {
  return <Figure {...props} />;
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
    <figure className="my-8 flex w-full flex-col gap-2 lg:-mx-8 lg:w-[calc(100%+64px)]">
      <video
        {...props}
        src={resolved}
        poster={resolvedPoster ?? undefined}
        controls
        playsInline
        className="block h-auto w-full max-w-none rounded-[16px] bg-background-secondary"
      />
      {caption ? (
        <figcaption className="label-sm m-0 text-center text-content-primary">
          {caption}
        </figcaption>
      ) : null}
    </figure>
  );
}

export function Callout({
  children,
  title = "Tip",
}: {
  children?: ReactNode;
  title?: string;
}) {
  return (
    <aside className="my-8 flex gap-3 rounded-xl bg-background-secondary px-5 py-4 text-content-primary">
      <span className="mt-1 shrink-0 text-content-primary" aria-hidden="true">
        <svg width="1.25rem" height="1.25rem" viewBox="0 0 24 24" fill="none">
          <path
            d="M9 21h6M12 3a6 6 0 0 0-3.5 10.9c.5.4.8 1 .8 1.6V17h5.4v-1.5c0-.6.3-1.2.8-1.6A6 6 0 0 0 12 3Z"
            stroke="currentColor"
            strokeWidth="1.6"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      </span>
      <div className="blog-body min-w-0 text-content-primary [&_p]:my-0">
        <span className="sr-only">{title}: </span>
        {children}
      </div>
    </aside>
  );
}

export function CodeBlock({
  children,
  language,
}: {
  children?: ReactNode;
  language?: string;
}) {
  return (
    <div className="my-8 lg:-mx-4 lg:w-[calc(100%+32px)]">
      <div className="rounded-[28px] border border-border-default bg-background-secondary p-6 sm:p-8 lg:p-10">
        <div className="overflow-hidden rounded-xl border border-border-default bg-background-primary">
          <div className="flex items-center gap-1.5 border-b border-border-default px-4 py-3">
            <span className="size-2.5 rounded-full bg-content-primary" />
            <span className="size-2.5 rounded-full bg-content-primary" />
            <span className="size-2.5 rounded-full bg-content-primary" />
            {language ? (
              <span className="label-sm ml-2 text-content-primary">{language}</span>
            ) : null}
          </div>
          <pre className="body-xs m-0 overflow-x-auto p-4 font-mono text-content-primary [&_code]:bg-transparent [&_code]:p-0 [&_code]:font-mono [&_code]:shadow-none">
            {children}
          </pre>
        </div>
      </div>
    </div>
  );
}

export function Playground({ code }: { code: string }) {
  return <WritingPlayground code={code} />;
}

function MdxLink({
  href,
  children,
  ...props
}: AnchorHTMLAttributes<HTMLAnchorElement>) {
  if (href?.startsWith("/")) {
    return <Link href={href}>{children}</Link>;
  }

  const isExternal = Boolean(href && /^https?:\/\//i.test(href));
  return (
    <a
      {...props}
      href={href}
      {...(isExternal ? { target: "_blank", rel: "noopener noreferrer" } : {})}
    >
      {children}
    </a>
  );
}

function languageFromPre(children: ReactNode): string | undefined {
  const child = Children.toArray(children)[0];
  if (!isValidElement<{ className?: string; "data-language"?: string }>(child)) {
    return undefined;
  }
  if (child.props["data-language"]) return child.props["data-language"];
  const className = child.props.className ?? "";
  const match = className.match(/language-([a-z0-9-]+)/i);
  return match?.[1];
}

const components: MDXComponents = {
  h1: ({ children, id, ...props }: HTMLAttributes<HTMLHeadingElement>) => (
    <BlogHeading as="h2" className="blog-h2" id={id} {...props}>
      {children}
    </BlogHeading>
  ),
  h2: ({ children, id, ...props }: HTMLAttributes<HTMLHeadingElement>) => (
    <BlogHeading as="h2" className="blog-h2" id={id} {...props}>
      {children}
    </BlogHeading>
  ),
  h3: ({ children, id, ...props }: HTMLAttributes<HTMLHeadingElement>) => (
    <BlogHeading as="h3" className="blog-h3" id={id} {...props}>
      {children}
    </BlogHeading>
  ),
  h4: ({ children, id, ...props }: HTMLAttributes<HTMLHeadingElement>) => (
    <BlogHeading as="h4" className="blog-h4" id={id} {...props}>
      {children}
    </BlogHeading>
  ),
  h5: ({ children, id, ...props }: HTMLAttributes<HTMLHeadingElement>) => (
    <BlogHeading as="h5" className="blog-h5" id={id} {...props}>
      {children}
    </BlogHeading>
  ),
  h6: ({ children, id, ...props }: HTMLAttributes<HTMLHeadingElement>) => (
    <BlogHeading as="h6" className="blog-h6" id={id} {...props}>
      {children}
    </BlogHeading>
  ),
  p: ({ children, ...props }: HTMLAttributes<HTMLParagraphElement>) => (
    <p {...props} className="blog-body text-pretty text-content-primary">
      {children}
    </p>
  ),
  a: MdxLink,
  ul: ({ children, ...props }: HTMLAttributes<HTMLUListElement>) => (
    <ul
      {...props}
      className="blog-body list-disc pl-[1.625em] text-content-primary"
    >
      {children}
    </ul>
  ),
  ol: ({ children, ...props }: OlHTMLAttributes<HTMLOListElement>) => (
    <ol
      {...props}
      className="blog-body list-decimal pl-[1.625em] text-content-primary"
    >
      {children}
    </ol>
  ),
  li: ({ children, ...props }: HTMLAttributes<HTMLLIElement>) => (
    <li {...props} className="my-2 pl-1 text-content-primary">
      {children}
    </li>
  ),
  blockquote: ({
    children,
    ...props
  }: BlockquoteHTMLAttributes<HTMLQuoteElement>) => (
    <blockquote
      {...props}
      className="blog-body my-[1.6em] border-l border-border-default pl-4 font-normal text-content-primary not-italic [&_p]:my-0"
    >
      {children}
    </blockquote>
  ),
  hr: () => (
    <hr className="my-[3em] border-0 border-t border-border-default" />
  ),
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
  code: ({ children, className, ...props }: HTMLAttributes<HTMLElement>) => {
    const isBlock =
      typeof className === "string" &&
      (className.includes("language-") || className.includes("shiki"));
    if (isBlock) {
      return (
        <code {...props} className={className}>
          {children}
        </code>
      );
    }
    return (
      <code
        {...props}
        className="rounded-[6px] bg-background-secondary px-[0.35em] py-[0.1em] font-mono font-normal text-content-primary"
      >
        {children}
      </code>
    );
  },
  pre: ({ children }: HTMLAttributes<HTMLPreElement>) => (
    <CodeBlock language={languageFromPre(children)}>{children}</CodeBlock>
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
    <div className="my-8 overflow-x-auto">
      <table
        {...props}
        className="blog-body w-full border-collapse text-left text-content-primary"
      >
        {children}
      </table>
    </div>
  ),
  th: ({ children, ...props }: HTMLAttributes<HTMLTableCellElement>) => (
    <th
      {...props}
      className="border-b border-border-default px-3 py-2 font-medium text-content-primary"
    >
      {children}
    </th>
  ),
  td: ({ children, ...props }: HTMLAttributes<HTMLTableCellElement>) => (
    <td
      {...props}
      className="border-b border-border-default px-3 py-2 text-content-primary"
    >
      {children}
    </td>
  ),
  Figure,
  Image,
  Video,
  Callout,
  CodeBlock,
  Playground,
};

export function useMDXComponents(): MDXComponents {
  return components;
}

export default components;
