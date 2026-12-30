const MEDIA_CDN_BASE = "https://cdn.barthkosi.com";

export type WorkShot = {
  src: string;
  kind?: "image" | "video";
  width?: number;
  height?: number;
};

export type WorkProject = {
  id: string;
  slug: string;
  title: string;
  shots: WorkShot[];
};

function mediaUrl(path: string): string {
  return `${MEDIA_CDN_BASE}/${path}`;
}

function imageShot(path: string, width: number, height: number): WorkShot {
  return { kind: "image", src: mediaUrl(path), width, height };
}

function videoShot(path: string, width: number, height: number): WorkShot {
  return {
    kind: "video",
    src: mediaUrl(path),
    width,
    height,
  };
}

export const WORK_PROJECTS: WorkProject[] = [
  {
    id: "llygant",
    slug: "llygant",
    title: "LLYGANT",
    shots: [
      imageShot("work/llygant/llygant-cover.png", 1600, 900),
      videoShot("work/llygant/llygant-glass-mark.mp4", 1080, 1350),
      imageShot("work/llygant/llygant-3d-logo.png", 1024, 1024),
    ],
  },
  {
    id: "meji-meji",
    slug: "meji-meji",
    title: "Meji Meji",
    shots: [
      imageShot("work/meji-meji/cover.png", 1200, 800),
      videoShot("work/meji-meji/meji-meji-browser-cloth.mp4", 1350, 1080),
      imageShot("work/meji-meji/moodboard-collage.png", 1600, 900),
      imageShot("work/meji-meji/hats.png", 1463, 1024),
      imageShot("work/meji-meji/milo-hat.png", 732, 1024),
      imageShot("work/meji-meji/tom-tom-hat.png", 732, 1024),
      imageShot("work/meji-meji/meji-meji-sticker.png", 820, 1024),
    ],
  },
  {
    id: "spectrapay",
    slug: "spectrapay",
    title: "SpectraPay",
    shots: [
      imageShot("work/spectrapay/cover.png", 1600, 900),
      imageShot("work/spectrapay/spectrapay.png", 1920, 1080),
    ],
  },
  {
    id: "x402",
    slug: "x402",
    title: "x402",
    shots: [
      imageShot("work/x402/x402-cover.png", 1440, 810),
      imageShot("work/x402/x402-banner.png", 1440, 540),
      imageShot("work/x402/x402-01.png", 1440, 810),
      imageShot("work/x402/x402-02.png", 1440, 810),
      imageShot("work/x402/x402-03.png", 1440, 810),
      imageShot("work/x402/x402-04.png", 1440, 810),
      imageShot("work/x402/x402-05.png", 1440, 810),
      imageShot("work/x402/x402-06.png", 1440, 810),
      imageShot("work/x402/x402-07.png", 1440, 810),
      imageShot("work/x402/x402-filtered.png", 1440, 810),
    ],
  },
  {
    id: "explrar",
    slug: "explrar",
    title: "Explrar",
    shots: [
      imageShot("work/explrar/explrar-cover.png", 1600, 1000),
      imageShot("work/explrar/explrar-banner.png", 3840, 1440),
      imageShot("work/explrar/explrar-map.png", 2160, 1215),
      imageShot("work/explrar/explrar-trip-plan.png", 2160, 1215),
      imageShot("work/explrar/explrar-activities.png", 2160, 1215),
      imageShot("work/explrar/explrar-badges.png", 2160, 1215),
      imageShot("work/explrar/explrar-homescreen.png", 1080, 608),
      imageShot("work/explrar/explrar-homescreen-2.png", 3840, 2880),
      imageShot("work/explrar/explrar-date-picker.png", 2160, 1215),
      imageShot("work/explrar/explrar-itinerary-form.png", 1080, 608),
      imageShot("work/explrar/explrar-widget-tutorial.png", 2160, 2160),
      imageShot("work/explrar/old-explrar.png", 2160, 1215),
    ],
  },
  {
    id: "bookworm",
    slug: "bookworm",
    title: "Bookworm",
    shots: [
      imageShot("work/bookworm/bw-cover.png", 1080, 608),
      imageShot("work/bookworm/bw-showcase-1.png", 2528, 2528),
      imageShot("work/bookworm/bookworm-01.png", 1440, 810),
      imageShot("work/bookworm/bookworm-02.png", 1440, 810),
      imageShot("work/bookworm/bookworm-03.png", 1440, 810),
      imageShot("work/bookworm/bw-collections-01.png", 1440, 810),
      imageShot("work/bookworm/bw-collections-02.png", 1440, 810),
    ],
  },
  {
    id: "sui-x-axelar",
    slug: "sui-x-axelar",
    title: "Sui x Axelar",
    shots: [imageShot("work/sui-axelar/sui-image-v1.png", 1080, 1520)],
  },
  {
    id: "atoms",
    slug: "atoms",
    title: "Atoms",
    shots: [
      imageShot("work/atoms/atoms-cover.png", 1920, 1080),
      imageShot("work/atoms/atoms-demo.gif", 1920, 1080),
      imageShot("work/atoms/atoms-landing-hero.png", 1920, 1366),
      imageShot("work/atoms/atoms-desktop.png", 1920, 1366),
      imageShot("work/atoms/atoms-core.png", 1920, 1080),
      imageShot("work/atoms/atoms-core-2.png", 1920, 1440),
      imageShot("work/atoms/atoms-core-3.png", 1920, 1440),
      imageShot("work/atoms/atoms-browser.png", 1920, 1080),
      imageShot("work/atoms/atoms-onboarding-1.png", 1920, 1080),
      imageShot("work/atoms/atoms-onboarding-2.png", 1920, 1080),
      imageShot("work/atoms/atoms-onboarding-3.png", 1920, 1080),
      imageShot("work/atoms/atoms-search.png", 1920, 1920),
      imageShot("work/atoms/atoms-search-2.png", 1920, 1080),
      imageShot("work/atoms/atoms-search-3.png", 1920, 1080),
      imageShot("work/atoms/atoms-profile.png", 1920, 1440),
      imageShot("work/atoms/atoms-extra-shots.png", 1920, 1440),
    ],
  },
  {
    id: "3d-to-ascii-viewer",
    slug: "3d-to-ascii-viewer",
    title: "3D to ASCII",
    shots: [
      imageShot("explorations/ascii/3d-ascii-demo-banner.png", 1920, 1080),
      videoShot("explorations/ascii/3d-ascii-demo.mp4", 1920, 1080),
    ],
  },
  {
    id: "glass",
    slug: "glass",
    title: "Liquid Glass",
    shots: [
      imageShot("explorations/glass/liquid-glass-demo-banner.png", 1920, 1080),
      videoShot("explorations/glass/liquid-glass-preview-video.webm", 1364, 768),
      imageShot("explorations/glass/liquid-glass-ring.png", 1366, 768),
      imageShot("explorations/glass/liquid-glass-preview-1.png", 1440, 1080),
      imageShot("explorations/glass/liquid-glass-preview-2.png", 1440, 1080),
      videoShot("explorations/glass/liquid-glass-demo.mp4", 1920, 1080),
    ],
  },
  {
    id: "vinyl",
    slug: "vinyl",
    title: "Vinyl Player",
    shots: [
      imageShot("explorations/vinyl/vinyl-player-cover.png", 1920, 1080),
      videoShot("explorations/vinyl/vinyl-player-demo.mp4", 1920, 1080),
      imageShot("explorations/vinyl/my-mind-vinyl.png", 1366, 768),
      imageShot("explorations/vinyl/vinyl-framer-setup.png", 1366, 768),
      imageShot("explorations/vinyl/vinyl-player.png", 1200, 800),
      videoShot("explorations/vinyl/vinyl-demo.webm", 886, 886),
    ],
  },
  {
    id: "illustrations",
    slug: "illustrations",
    title: "Illustrations",
    shots: [
      imageShot("illustrations/beckham.png", 1080, 1440),
      imageShot("illustrations/cassette-isometric.png", 1024, 1024),
      imageShot("illustrations/cassette.png", 1024, 1024),
      imageShot("illustrations/face-blue-dark.png", 1080, 1080),
      imageShot("illustrations/jake.png", 1024, 1024),
      imageShot("illustrations/landscape.png", 1082, 1444),
      imageShot("illustrations/red-building.png", 1024, 1451),
      imageShot("illustrations/tennis.png", 1024, 1539),
      imageShot("illustrations/woman.png", 1080, 1440),
    ],
  },
];
