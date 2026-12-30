"use client";

import { lazy, Suspense } from "react";

const WritingPlaygroundLive = lazy(() => import("./WritingPlaygroundLive"));

export function WritingPlayground({ code }: { code: string }) {
  return (
    <div className="my-8 lg:-mx-4 lg:w-[calc(100%+32px)]">
      <Suspense
        fallback={
          <div className="blog-code-block p-4 text-content-primary">
            Loading playground
          </div>
        }
      >
        <WritingPlaygroundLive code={code} />
      </Suspense>
    </div>
  );
}
