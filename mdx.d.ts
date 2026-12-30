declare module "*.mdx" {
  import type { MDXProps } from "mdx/types";
  import type { WritingFrontmatter } from "@/lib/writing";

  export const frontmatter: WritingFrontmatter;
  export default function MDXContent(props: MDXProps): React.JSX.Element;
}
