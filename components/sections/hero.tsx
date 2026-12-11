import Image from "next/image";
import Link from "next/link";
import type { CSSProperties } from "react";
import { EnquireButton } from "@/components/enquiry/enquiry-provider";
import { Roofline, Sprig, Wash, WaveEdge } from "@/components/decor";
import { ArrowRight } from "@/components/icons";
import { Container, buttonClass } from "@/components/ui";
import { site } from "@/lib/site";

const step = (i: number) => ({ "--i": i }) as CSSProperties;

export function Hero() {
  const [first, second, third] = site.heroTitle;
  return (
    <section id="top" aria-labelledby="hero-title" className="relative -mt-20 overflow-hidden pt-20">
      <Wash variant={2} className="pointer-events-none absolute -bottom-16 -left-36 w-72 text-peach-soft sm:w-96" />
      <Wash variant={3} className="pointer-events-none absolute top-24 -right-40 hidden w-[34rem] text-sand lg:block" />
      <Sprig className="pointer-events-none absolute top-40 -left-3 hidden w-16 text-sage/80 md:block xl:left-4 xl:w-20" />

      <Container className="relative grid items-center gap-y-12 pt-8 pb-28 lg:grid-cols-[0.95fr_1.15fr] lg:gap-x-6 lg:pt-12 lg:pb-36">
        <div className="relative z-10 md:pl-10 lg:pl-12 xl:pl-6">
          <p className="hero-rise font-script text-3xl font-semibold text-copper" style={step(0)}>
            Since 2009
          </p>
          <h1 id="hero-title" className="mt-4 text-[3.25rem] leading-[1] text-ink sm:text-7xl xl:text-[5.5rem]">
            <span className="hero-rise block" style={step(1)}>
              {first}
            </span>
            <span className="hero-rise block" style={step(2)}>
              {second}
            </span>
            <span
              className="hero-rise mt-1 block -rotate-2 font-script text-[1.18em] leading-[0.95] font-semibold text-olive"
              style={step(3)}
            >
              {third.toLowerCase()}.
            </span>
          </h1>
          <p className="hero-rise mt-7 max-w-md text-lg text-muted sm:text-xl" style={step(4)}>
            {site.heroSubtitle}
          </p>
          <div className="hero-rise mt-9 flex flex-wrap gap-3" style={step(5)}>
            <Link href="#projects" className={buttonClass("primary")}>
              Explore projects
              <ArrowRight className="size-4.5" />
            </Link>
            <EnquireButton source="Hero" className={buttonClass("outline")}>
              Enquire now
            </EnquireButton>
          </div>
        </div>

        <div className="relative mx-auto w-full max-w-2xl lg:max-w-none">
          <Roofline draw className="relative z-10 mx-auto -mb-2 w-[88%] text-olive sm:-mb-6" />
          <div className="hero-settle relative">
            <div className="blob-a absolute inset-x-[3%] top-[6%] bottom-[4%] bg-peach-soft" aria-hidden="true" />
            <div className="blob-c absolute top-[30%] right-[2%] size-28 bg-peach/70 sm:size-36" aria-hidden="true" />
            <Image
              src="/images/hero-island.webp"
              alt="The KM monogram set in a green island of trees, with city towers rising behind"
              width={1321}
              height={781}
              sizes="(min-width: 1024px) 55vw, 100vw"
              preload
              fetchPriority="high"
              className="relative h-auto w-full drop-shadow-[0_30px_30px_rgb(47_58_28/0.18)]"
            />
          </div>

          <div className="hero-rise blob-d absolute top-[34%] -right-1 grid size-36 place-items-center bg-olive p-4 text-center text-cream shadow-[0_20px_40px_-18px_rgb(47_58_28/0.6)] sm:top-auto sm:right-auto sm:-bottom-6 sm:left-[2%] sm:size-48 sm:p-5" style={step(6)}>
            <div>
              <p className="font-script text-xl leading-none text-peach sm:text-2xl">homes in</p>
              <ul className="mt-2 text-[0.8rem] leading-snug font-semibold sm:text-sm">
                <li>Boisar</li>
                <li>Naigaon</li>
                <li>Mira-Bhayandar</li>
                <li>&amp; Mumbai</li>
              </ul>
            </div>
          </div>
        </div>
      </Container>

      <WaveEdge className="absolute inset-x-0 bottom-0 h-14 w-full text-paper sm:h-20" />
    </section>
  );
}
