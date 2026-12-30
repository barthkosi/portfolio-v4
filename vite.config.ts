import mdx from "@mdx-js/rollup";
import { cloudflare } from "@cloudflare/vite-plugin";
import { staticAssetsAdapter } from "@vinext/cloudflare/cache/static-assets-adapter";
import { defineConfig } from "vite";
import vinext from "vinext";
import { mdxRemarkPlugins } from "./lib/mdx-plugins";

const mdxPlugin = mdx({
  remarkPlugins: mdxRemarkPlugins,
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
