"use client";

import { lazy, Suspense } from "react";

const WritingPlaygroundLive = lazy(() => import("./WritingPlaygroundLive"));

export function WritingPlayground({ code }: { code: string }) {
  return (
    <div className="my-8 lg:-mx-4 lg:w-[calc(100%+32px)]">
      <Suspense
        fallback={
          <div className="blog-body rounded-[28px] border border-border-default bg-background-secondary p-6 text-content-primary sm:p-8 lg:p-10">
            Loading playground
          </div>
        }
      >
        <WritingPlaygroundLive code={code} />
      </Suspense>
    </div>
  );
}
