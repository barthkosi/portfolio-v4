"use client";

import { LiveEditor, LiveError, LivePreview, LiveProvider } from "react-live";

export default function WritingPlaygroundLive({ code }: { code: string }) {
  return (
    <LiveProvider code={code} noInline>
      <div className="overflow-hidden rounded-[28px] border border-border-default bg-background-secondary p-6 sm:p-8 lg:p-10">
        <div className="overflow-hidden rounded-xl border border-border-default bg-background-primary">
          <div className="flex items-center gap-1.5 border-b border-border-default px-4 py-3">
            <span className="size-2.5 rounded-full bg-content-primary" />
            <span className="size-2.5 rounded-full bg-content-primary" />
            <span className="size-2.5 rounded-full bg-content-primary" />
            <span className="label-sm ml-2 text-content-primary">Playground</span>
          </div>
          <div className="grid gap-0 lg:grid-cols-2">
            <LiveEditor className="blog-body min-h-40 overflow-auto p-4 font-mono text-content-primary" />
            <div className="border-t border-border-default p-4 lg:border-t-0 lg:border-l">
              <LivePreview className="blog-body text-content-primary" />
              <LiveError className="blog-body mt-3 text-content-primary" />
            </div>
          </div>
        </div>
      </div>
    </LiveProvider>
  );
}
