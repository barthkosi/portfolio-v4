"use client";

import { useEffect, useRef, useState, type VideoHTMLAttributes } from "react";

function PlayIcon() {
  return (
    <svg
      aria-hidden="true"
      width="10"
      height="10"
      viewBox="0 0 10 10"
      fill="none"
      className="size-[10px] shrink-0"
    >
      <path
        d="M9.39015 4.99991L2.89343 8.75079V1.24902L9.39015 4.99991Z"
        fill="currentColor"
      />
    </svg>
  );
}

function PauseIcon() {
  return (
    <svg
      aria-hidden="true"
      width="10"
      height="10"
      viewBox="0 0 10 10"
      fill="none"
      className="size-[10px] shrink-0"
    >
      <rect x="2" y="1.5" width="2.2" height="7" rx="0.6" fill="currentColor" />
      <rect x="5.8" y="1.5" width="2.2" height="7" rx="0.6" fill="currentColor" />
    </svg>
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
      <div className="relative w-full overflow-hidden rounded-[16px] bg-background-tertiary">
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
          className="absolute right-[9px] bottom-[9px] z-10 flex size-6 cursor-pointer items-center justify-center rounded-[8px] bg-background-tertiary text-content-secondary backdrop-blur-sm transition-[color,transform,background-color] duration-150 hover:text-content-primary focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-background-brand active:scale-[0.94]"
        >
          {isPlaying ? <PauseIcon /> : <PlayIcon />}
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
