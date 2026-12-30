import remarkFrontmatter from "remark-frontmatter";
import remarkGfm from "remark-gfm";
import remarkMdxFrontmatter from "remark-mdx-frontmatter";
import type { PluggableList } from "unified";
import remarkReadMinutes from "./remark-read-minutes.mjs";

export const mdxRemarkPlugins: PluggableList = [
  remarkFrontmatter,
  remarkReadMinutes,
  [remarkMdxFrontmatter, { name: "frontmatter" }],
  remarkGfm,
];
