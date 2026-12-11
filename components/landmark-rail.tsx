"use client";

import Image from "next/image";
import Link from "next/link";
import { useRef, type ReactNode } from "react";
import { ChevronLeft, ChevronRight, MapPin } from "@/components/icons";
import { featuredProjects } from "@/lib/projects";

export function LandmarkRail({ intro }: { intro: ReactNode }) {
  const rail = useRef<HTMLUListElement>(null);

  const scroll = (dir: 1 | -1) => {
    const el = rail.current;
    if (!el) return;
    const card = el.querySelector("li");
    const step = card ? card.getBoundingClientRect().width + 20 : el.clientWidth * 0.8;
    el.scrollBy({ left: dir * step, behavior: "smooth" });
  };

  const control =
    "grid size-12 place-items-center rounded-full border border-olive/25 bg-paper text-olive transition-colors hover:border-olive hover:bg-olive hover:text-cream";

  return (
    <div className="grid gap-10 lg:grid-cols-[minmax(0,0.85fr)_minmax(0,2fr)] lg:items-end lg:gap-12">
      <div>
        {intro}
        <div className="mt-8 flex gap-2">
          <button type="button" className={control} onClick={() => scroll(-1)} aria-label="Previous landmark development">
            <ChevronLeft className="size-5" />
          </button>
          <button type="button" className={control} onClick={() => scroll(1)} aria-label="Next landmark development">
            <ChevronRight className="size-5" />
          </button>
        </div>
      </div>
      <ul
        ref={rail}
        className="rail -mx-5 flex snap-x snap-mandatory gap-5 overflow-x-auto scroll-px-5 px-5 pb-2 sm:-mx-8 sm:scroll-px-8 sm:px-8 lg:mx-0 lg:scroll-px-0 lg:px-0"
        aria-label="Landmark developments"
      >
        {featuredProjects.map((p) => (
          <li key={p.slug} className="w-[78%] shrink-0 snap-start sm:w-[44%] lg:w-[46%] xl:w-[40%]">
            <Link href={`/projects/${p.slug}`} className="group relative block aspect-[4/5] overflow-hidden rounded-[2rem] bg-olive-deep">
              <Image
                src={p.image}
                alt={`${p.name}, ${p.location}`}
                fill
                sizes="(min-width: 1280px) 28vw, (min-width: 1024px) 32vw, (min-width: 640px) 44vw, 78vw"
                className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04]"
              />
              <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-olive-deep/90 via-olive-deep/45 to-transparent p-6 pt-24 text-cream">
                <h3 className="text-2xl">{p.name}</h3>
                <p className="mt-1 flex items-center gap-1.5 text-sm text-cream/85">
                  <MapPin className="size-4 text-peach" />
                  {p.location}
                </p>
              </div>
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}
