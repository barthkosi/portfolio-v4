import type { Metadata, Viewport } from "next";
import { HomeHero } from "@/components/interface/HomeHero";

export const metadata: Metadata = {
  alternates: {
    canonical: "/",
  },
};

export const viewport: Viewport = {
  themeColor: "#F5F5F5",
};

export default function Home() {
  return <HomeHero />;
}
