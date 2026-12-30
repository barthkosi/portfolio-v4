import Link from "next/link";

const MARK_PATH =
  "M29.013 59.6826C29.0731 60.0336 29.3736 60.2893 29.7291 60.2893C30.0847 60.2893 30.3851 60.0336 30.4452 59.6826L33.8155 39.9785C34.0008 38.8905 35.1325 38.2387 36.1641 38.6248L54.8982 45.6441C55.2338 45.7694 55.6144 45.634 55.7896 45.3232C55.9649 45.0123 55.8948 44.6212 55.6244 44.3956L40.2505 31.5654C39.4042 30.8584 39.4042 29.5548 40.2555 28.8529L55.6194 16.1731C55.8948 15.9474 55.9649 15.5513 55.7896 15.2405C55.6144 14.9347 55.2388 14.7943 54.9032 14.9196L36.1591 21.8035C35.1275 22.1846 34.0008 21.5328 33.8155 20.4498L30.4452 0.730616C30.3851 0.379652 30.0847 0.123949 29.7291 0.123949C29.3736 0.123949 29.0731 0.379652 29.013 0.730616L25.6378 20.4498C25.4525 21.5328 24.3307 22.1846 23.2991 21.8035L4.55501 14.9196C4.21949 14.7943 3.84391 14.9347 3.66863 15.2405C3.48835 15.5513 3.56347 15.9474 3.8389 16.1731L19.1978 28.8529C20.0491 29.5548 20.0541 30.8584 19.2078 31.5654L3.83389 44.3956C3.55846 44.6212 3.48835 45.0123 3.66363 45.3232C3.84391 45.634 4.21949 45.7694 4.55501 45.6441L23.2891 38.6248C24.3257 38.2387 25.4575 38.8905 25.6428 39.9785L29.013 59.6826Z";

export function HomeHero() {
  return (
    <section
      className="home-hero relative isolate box-border flex w-full flex-col justify-between overflow-hidden bg-background-primary pt-[max(24px,env(safe-area-inset-top,0px))] pr-[max(24px,env(safe-area-inset-right,0px))] pb-[max(28px,env(safe-area-inset-bottom,0px))] pl-[max(24px,env(safe-area-inset-left,0px))] text-content-primary md:max-[1199px]:pt-[max(32px,env(safe-area-inset-top,0px))] md:max-[1199px]:pr-[max(36px,env(safe-area-inset-right,0px))] md:max-[1199px]:pb-[max(36px,env(safe-area-inset-bottom,0px))] md:max-[1199px]:pl-[max(36px,env(safe-area-inset-left,0px))] min-[1200px]:pt-[max(36px,env(safe-area-inset-top,0px))] min-[1200px]:pr-[max(40px,env(safe-area-inset-right,0px))] min-[1200px]:pb-[max(40px,env(safe-area-inset-bottom,0px))] min-[1200px]:pl-[max(40px,env(safe-area-inset-left,0px))]"
      aria-labelledby="hero-statement"
    >
      <Link
        href="/work"
        className="relative z-[2] block size-[22px] cursor-pointer self-start text-content-primary md:size-[26px]"
        aria-label="View work"
      >
        <svg
          aria-hidden="true"
          viewBox="0 0 60.1654 60.2893"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="block size-full"
        >
          <path d={MARK_PATH} fill="currentColor" />
        </svg>
      </Link>

      <div
        id="model-stage"
        className="pointer-events-none absolute top-0 right-0 z-[1] h-[min(68svh,640px)] w-[min(62vw,760px)]"
        data-stage="model"
        aria-hidden="true"
      />

      <div className="relative z-[2] flex max-w-[min(46rem,100%)] flex-col items-start gap-[10px] md:max-w-[min(48rem,68%)] md:gap-3">
        <p className="m-0 font-[family-name:var(--font-family-heading)] text-[12px] leading-[1.2] font-normal tracking-[-0.01em] text-content-primary md:text-[13px]">
          1. (Intro)
        </p>
        <h1
          id="hero-statement"
          className="m-0 max-w-[28em] font-[family-name:var(--font-family-heading)] text-[clamp(22px,5.4vw,28px)] leading-[1.1] font-normal tracking-[-0.03em] text-pretty text-content-primary md:max-w-[32em] md:max-[1199px]:text-[clamp(28px,2.35vw,34px)] min-[1200px]:text-[32px]"
        >
          Barth is a design engineer at Vyuba Studios, crafting intuitive
          digital products. Over 4+ years he has shaped thoughtful user
          experiences with startups, businesses, and studios.
        </h1>
      </div>
    </section>
  );
}
