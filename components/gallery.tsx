"use client";

import Image from "next/image";
import { useCallback, useEffect, useLayoutEffect, useRef, useState } from "react";
import { ChevronLeft, ChevronRight, Close } from "@/components/icons";
import type { GalleryImage } from "@/lib/projects";

export function Gallery({ images, projectName }: { images: GalleryImage[]; projectName: string }) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const [index, setIndex] = useState(0);

  const openAt = (i: number) => {
    setIndex(i);
    dialogRef.current?.showModal();
  };
  const close = useCallback(() => dialogRef.current?.close(), []);
  const go = useCallback((d: 1 | -1) => setIndex((i) => (i + d + images.length) % images.length), [images.length]);

  // Close the lightbox if this page is hidden by a navigation (Cache Components keeps it mounted).
  useLayoutEffect(() => {
    const dialog = dialogRef.current;
    return () => dialog?.close();
  }, []);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    const onKey = (e: KeyboardEvent) => {
      if (!dialog.open) return;
      if (e.key === "ArrowRight") go(1);
      if (e.key === "ArrowLeft") go(-1);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [go]);

  const current = images[index];
  const control =
    "grid size-12 place-items-center rounded-full bg-cream/10 text-cream transition-colors hover:bg-cream hover:text-olive-deep";

  return (
    <>
      <ul className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {images.map((img, i) => (
          <li key={img.src} className={i === 0 ? "sm:col-span-2 lg:col-span-1" : undefined}>
            <button
              type="button"
              onClick={() => openAt(i)}
              className="group block w-full text-left"
              aria-label={`Open ${img.caption} full size`}
            >
              <span className="relative block aspect-[4/3] overflow-hidden rounded-[1.75rem] bg-sand">
                <Image
                  src={img.src}
                  alt={img.alt}
                  fill
                  sizes="(min-width: 1024px) 30vw, (min-width: 640px) 45vw, 92vw"
                  className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04]"
                />
              </span>
              <span className="mt-3 flex items-baseline justify-between gap-3">
                <span className="font-serif text-xl text-ink">{img.caption}</span>
                <span className="text-xs text-muted">Artist&apos;s impression</span>
              </span>
            </button>
          </li>
        ))}
      </ul>

      <dialog
        ref={dialogRef}
        aria-label={`${projectName} gallery`}
        className="lightbox m-0 h-dvh max-h-none w-screen max-w-none bg-transparent p-0"
        onClick={(e) => {
          if (e.target === e.currentTarget) close();
        }}
      >
        <div className="flex h-full flex-col items-center justify-center gap-5 p-4 sm:p-10" onClick={(e) => e.target === e.currentTarget && close()}>
          <div className="relative h-[70dvh] w-full max-w-5xl">
            {current ? (
              <Image src={current.src} alt={current.alt} fill sizes="90vw" className="object-contain" />
            ) : null}
          </div>
          <div className="flex w-full max-w-5xl items-center justify-between gap-4 text-cream">
            <p>
              <span className="font-serif text-2xl">{current?.caption}</span>
              <span className="ml-3 text-sm text-cream/60">
                {index + 1} of {images.length}
              </span>
            </p>
            <div className="flex gap-2">
              <button type="button" className={control} onClick={() => go(-1)} aria-label="Previous image">
                <ChevronLeft className="size-5" />
              </button>
              <button type="button" className={control} onClick={() => go(1)} aria-label="Next image">
                <ChevronRight className="size-5" />
              </button>
              <button type="button" className={control} onClick={close} aria-label="Close gallery">
                <Close className="size-5" />
              </button>
            </div>
          </div>
        </div>
      </dialog>
    </>
  );
}
