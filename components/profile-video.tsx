"use client";

import { useLayoutEffect, useRef, useState } from "react";
import { Play } from "@/components/icons";

export function ProfileVideo({ src, poster, label }: { src: string; poster: string; label: string }) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [started, setStarted] = useState(false);

  // Cache Components only hides this page on navigation, so the video would keep playing.
  useLayoutEffect(() => {
    const video = videoRef.current;
    return () => video?.pause();
  }, []);

  const play = () => {
    const video = videoRef.current;
    if (!video) return;
    // The button disappears once playing, so hand keyboard focus to the player.
    video.focus();
    video.play().catch(() => setStarted(false));
  };

  return (
    <div className="relative aspect-video overflow-hidden rounded-[1.25rem] bg-ink shadow-[0_30px_60px_-30px_rgb(0_0_0/0.7)] sm:rounded-[2rem]">
      {/* preload="none": nothing but the poster downloads until the visitor presses play. */}
      <video
        ref={videoRef}
        className="size-full"
        src={src}
        poster={poster}
        preload="none"
        controls={started}
        playsInline
        tabIndex={0}
        aria-label={label}
        onPlay={() => setStarted(true)}
      >
        <a href={src}>Download the video</a>
      </video>

      {started ? null : (
        <button type="button" onClick={play} aria-label={`Play ${label}`} className="group absolute inset-0 grid place-items-center">
          <span className="grid size-16 place-items-center rounded-full bg-cream/95 text-olive shadow-lg transition-transform duration-200 group-hover:scale-110 sm:size-24">
            <Play className="size-7 translate-x-0.5 sm:size-10" />
          </span>
        </button>
      )}
    </div>
  );
}
