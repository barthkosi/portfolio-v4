import type { Metadata } from "next";
import { HomeHero } from "@/components/interface/HomeHero";

export const metadata: Metadata = {
  alternates: {
    canonical: "/",
  },
};

export default function Home() {
  return <HomeHero />;
}
