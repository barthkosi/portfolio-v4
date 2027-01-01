"use client";

import dynamic from "next/dynamic";

const DevTools =
  process.env.NODE_ENV === "development"
    ? dynamic(() => import("./DevTools"), { ssr: false })
    : null;

export default function DevToolsLoader() {
  if (!DevTools) return null;
  return <DevTools />;
}