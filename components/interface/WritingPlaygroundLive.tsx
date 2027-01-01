"use client";

import { LiveEditor, LiveError, LivePreview, LiveProvider } from "react-live";
import {
  blogPlaygroundEditorSurface,
  blogPlaygroundPrismTheme,
} from "@/lib/blog-playground-theme";

export default function WritingPlaygroundLive({ code }: { code: string }) {
  return (
    <LiveProvider code={code} noInline theme={blogPlaygroundPrismTheme}>
      <div className="blog-code-block overflow-hidden text-content-primary">
        <div className="border-b border-border-default px-4 py-3">
          <span className="blog-eyebrow text-content-primary">Playground</span>
        </div>
        <div className="grid gap-0 lg:grid-cols-2">
          <LiveEditor
            className="min-h-40 overflow-auto p-4 font-[family-name:var(--font-mono)]"
            style={{ backgroundColor: blogPlaygroundEditorSurface }}
          />
          <div className="border-t border-border-default p-4 lg:border-t-0 lg:border-l">
            <LivePreview className="blog-body text-content-primary" />
            <LiveError className="blog-body mt-3 text-content-primary" />
          </div>
        </div>
      </div>
    </LiveProvider>
  );
}
