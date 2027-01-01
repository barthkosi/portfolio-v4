"use client";

import { useEffect, useRef, useState, type VideoHTMLAttributes } from "react";

/* Drawn on a 10px square. */
const PLAY_PATH = "M9.39 5L2.893 8.751V1.249Z";
const PAUSE_PATH =
  "M2.6 1.5H3.6A.6 .6 0 0 1 4.2 2.1V7.9A.6 .6 0 0 1 3.6 8.5H2.6A.6 .6 0 0 1 2 7.9V2.1A.6 .6 0 0 1 2.6 1.5ZM6.4 1.5H7.4A.6 .6 0 0 1 8 2.1V7.9A.6 .6 0 0 1 7.4 8.5H6.4A.6 .6 0 0 1 5.8 7.9V2.1A.6 .6 0 0 1 6.4 1.5Z";

/*
  Hidden until hover or keyboard focus on mouse-like inputs, always visible on
  touch. Goes on the pill and icon, not the button: see AdaptiveIcon.
*/
const REVEAL =
  "transition-opacity duration-150 motion-reduce:transition-none [@media(hover:hover)_and_(pointer:fine)]:opacity-0 group-hover/video:opacity-100 group-has-focus-visible/video:opacity-100";

/*
  Turns the video behind it black or white, whichever contrasts, and masks that
  to the icon. An ancestor with a backdrop-filter, opacity, or blend mode would
  cut it off from the video, so the blurred pill has to stay a sibling.
  Not clip-path: Chromium drops the filter inside a rounded overflow clip.
*/
function AdaptiveIcon({ path }: { path: string }) {
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 10 10"><path d="${path}"/></svg>`;
  const maskImage = `url("data:image/svg+xml,${encodeURIComponent(svg)}")`;

  return (
    <span
      aria-hidden="true"
      className={`relative block size-[10px] shrink-0 [backdrop-filter:blur(4px)_grayscale(1)_contrast(100)_invert(1)] ${REVEAL}`}
      style={{ maskImage, WebkitMaskImage: maskImage }}
    />
  );
}

export function WritingVideo({
  src,
  caption,
  poster,
  autoPlay = true,
  muted = true,
  loop = true,
  playsInline = true,
  preload = "auto",
  ...props
}: VideoHTMLAttributes<HTMLVideoElement> & {
  src: string;
  caption?: string;
  poster?: string;
}) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [isPlaying, setIsPlaying] = useState(Boolean(autoPlay));

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    if (autoPlay) {
      const playPromise = video.play();
      if (playPromise !== undefined) {
        playPromise
          .then(() => setIsPlaying(true))
          .catch(() => setIsPlaying(false));
      }
    } else {
      setIsPlaying(!video.paused);
    }
  }, [autoPlay, src]);

  function handleTogglePlayback() {
    const video = videoRef.current;
    if (!video) return;

    if (video.paused || video.ended) {
      const playPromise = video.play();
      if (playPromise !== undefined) {
        playPromise
          .then(() => setIsPlaying(true))
          .catch(() => setIsPlaying(false));
      }
    } else {
      video.pause();
      setIsPlaying(false);
    }
  }

  return (
    <figure className="flex w-full flex-col gap-2 lg:-mx-8 lg:w-[calc(100%+64px)]">
      <div className="group/video relative w-full overflow-hidden rounded-[16px] bg-tertiary">
        <video
          ref={videoRef}
          autoPlay={autoPlay}
          muted={muted}
          loop={loop}
          playsInline={playsInline}
          preload={preload}
          disablePictureInPicture
          disableRemotePlayback
          controlsList="nodownload nofullscreen noremoteplayback"
          {...props}
          controls={false}
          src={src}
          poster={poster}
          onPlay={(event) => {
            setIsPlaying(true);
            props.onPlay?.(event);
          }}
          onPause={(event) => {
            setIsPlaying(false);
            props.onPause?.(event);
          }}
          className="writing-video-player block h-auto w-full max-w-none"
        />

        <button
          type="button"
          onClick={handleTogglePlayback}
          aria-label={isPlaying ? "Pause video" : "Play video"}
          aria-pressed={isPlaying}
          className="absolute right-[9px] bottom-[9px] z-10 flex size-6 cursor-pointer items-center justify-center rounded-[8px] transition-transform duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand active:scale-[0.94]"
        >
          <span
            aria-hidden="true"
            className={`absolute inset-0 rounded-[8px] bg-tertiary backdrop-blur-sm ${REVEAL}`}
          />
          <AdaptiveIcon path={isPlaying ? PAUSE_PATH : PLAY_PATH} />
        </button>
      </div>

      {caption ? (
        <figcaption className="blog-caption m-0! text-center text-content-secondary">
          {caption}
        </figcaption>
      ) : null}
    </figure>
  );
}
