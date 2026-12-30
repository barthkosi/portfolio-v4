import Link from "next/link";
import { WorkGallery } from "@/components/interface/WorkGallery";
import type { WorkProject } from "@/lib/work-projects";

export function WorkIndex({ projects }: { projects: WorkProject[] }) {
  return (
    <div className="min-h-svh bg-background-primary pt-[max(18px,env(safe-area-inset-top,0px))] pb-[max(40px,env(safe-area-inset-bottom,0px))] text-content-primary work-landscape:pt-0 work-landscape:pb-0 work-desktop:pt-0 work-desktop:pb-0">
      <header className="flex flex-col items-start gap-7 px-6 pb-7 sm:px-12 work-landscape:px-[clamp(48px,5.2vw,96px)] work-landscape:pt-9 work-desktop:px-[clamp(48px,5.2vw,96px)] work-desktop:pt-9">
        <Link
          href="/"
          className="inline-flex size-10 items-center justify-center rounded-full border border-border-default bg-background-secondary text-content-primary"
          aria-label="Back to home"
        >
          <svg
            aria-hidden="true"
            width="20"
            height="20"
            viewBox="0 0 20 20"
            fill="none"
          >
            <path
              d="M12.5 4.5 7 10l5.5 5.5"
              stroke="currentColor"
              strokeWidth="1.6"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </Link>
        <h1 className="m-0 font-[family-name:var(--font-family-heading)] text-[clamp(28px,7.2vw,34px)] leading-[1.15] font-medium tracking-[-0.03em]">
          Projects & Work.
        </h1>
      </header>

      <WorkGallery projects={projects} />
    </div>
  );
}
