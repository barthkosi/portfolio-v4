import type { Metadata } from "next";
import { WorkIndex } from "@/components/interface/WorkIndex";
import { WORK_PROJECTS } from "@/lib/work-projects";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Projects & Work.",
  alternates: {
    canonical: "/work",
  },
};

export default function WorkPage() {
  return <WorkIndex projects={WORK_PROJECTS} />;
}
