import mdx from "@mdx-js/rollup";
import { cloudflare } from "@cloudflare/vite-plugin";
import { staticAssetsAdapter } from "@vinext/cloudflare/cache/static-assets-adapter";
import { defineConfig } from "vite";
import vinext from "vinext";
import { mdxRemarkPlugins } from "./lib/mdx-plugins";
import rehypeHighlight from "./lib/rehype-highlight.mjs";

const mdxPlugin = mdx({
  remarkPlugins: mdxRemarkPlugins,
  rehypePlugins: [rehypeHighlight],
});

export default defineConfig({
  plugins: [
    { ...mdxPlugin, enforce: "pre" },
    vinext({
      cache: { cdn: staticAssetsAdapter() },
      prerender: { routes: "*" },
    }),
    cloudflare({
      viteEnvironment: {
        name: "rsc",
        childEnvironments: ["ssr"],
      },
    }),
  ],
});
