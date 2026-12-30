"use client";

import { LiveEditor, LiveError, LivePreview, LiveProvider } from "react-live";

export default function WritingPlaygroundLive({ code }: { code: string }) {
  return (
    <LiveProvider code={code} noInline>
      <div className="blog-code-block overflow-hidden text-content-primary">
        <div className="border-b border-border-default px-4 py-3">
          <span className="blog-eyebrow text-content-primary">Playground</span>
        </div>
        <div className="grid gap-0 lg:grid-cols-2">
          <LiveEditor className="min-h-40 overflow-auto p-4 font-[family-name:var(--font-mono)] text-content-primary" />
          <div className="border-t border-border-default p-4 lg:border-t-0 lg:border-l">
            <LivePreview className="blog-body text-content-primary" />
            <LiveError className="blog-body mt-3 text-content-primary" />
          </div>
        </div>
      </div>
    </LiveProvider>
  );
}
