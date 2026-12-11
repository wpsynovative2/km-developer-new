import Image from "next/image";
import { EnquireButton } from "@/components/enquiry/enquiry-provider";
import { LandmarkRail } from "@/components/landmark-rail";
import { ProjectPortfolio } from "@/components/project-portfolio";
import { Roofline, Sprig } from "@/components/decor";
import { MapPin, Phone, serviceIcons } from "@/components/icons";
import { Container, Eyebrow, SectionHeading, buttonClass, cx } from "@/components/ui";
import { copy } from "@/lib/copy";
import { primaryPhone, telHref } from "@/lib/contact";
import { completedProjects, ongoingProjects, projects } from "@/lib/projects";
import { site } from "@/lib/site";
import { sentenceCase } from "@/lib/text";

export function Projects() {
  return (
    <section id="projects" aria-labelledby="projects-title" className="bg-paper py-24 lg:py-32">
      <Container>
        <div className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
          <SectionHeading id="projects-title" eyebrow="Our projects" title={copy.portfolio.title} text={copy.portfolio.text} />
          <p className="shrink-0 text-muted lg:pb-2 lg:text-right">
            <span className="font-serif text-3xl text-olive">{ongoingProjects.length}</span> ongoing and{" "}
            <span className="font-serif text-3xl text-olive">{completedProjects.length}</span> completed
            <br className="hidden lg:block" /> of {projects.length} in this portfolio
          </p>
        </div>
        <div className="mt-12">
          <ProjectPortfolio />
        </div>
        <p className="mt-10 text-center text-xs text-muted">{site.visualNote}</p>
      </Container>
    </section>
  );
}

export function Landmarks() {
  return (
    <section aria-labelledby="landmark-title" className="relative overflow-hidden bg-sand py-24 lg:py-28">
      <Container>
        <LandmarkRail
          intro={
            <>
              <Eyebrow>Where we&apos;re building now</Eyebrow>
              <h2 id="landmark-title" className="mt-3 text-[2.15rem] sm:text-5xl">
                {copy.landmark.title}
              </h2>
              <p className="mt-5 text-muted">{copy.landmark.text}</p>
            </>
          }
        />

        <div className="relative mt-20 overflow-hidden rounded-[2rem] bg-olive px-7 py-10 text-cream sm:px-12 lg:flex lg:items-center lg:justify-between lg:gap-10">
          <Roofline className="pointer-events-none absolute -right-10 -bottom-3 w-[28rem] text-olive-dark" />
          <div className="relative max-w-2xl">
            <h2 className="text-3xl sm:text-4xl">{copy.findHome.title}</h2>
            <p className="mt-3 text-cream/80">{copy.findHome.text}</p>
          </div>
          <div className="relative mt-8 flex flex-wrap gap-3 lg:mt-0 lg:shrink-0">
            <EnquireButton source="Find a home band" className={buttonClass("light")}>
              Enquire now
            </EnquireButton>
            <a href={telHref()} className={buttonClass("ghost-light")}>
              <Phone className="size-4" />
              {primaryPhone}
            </a>
          </div>
        </div>
      </Container>
    </section>
  );
}

export function ServicesGrid({ onSand = false }: { onSand?: boolean }) {
  return (
    <ul className="grid gap-x-10 gap-y-14 sm:grid-cols-2 lg:grid-cols-3">
      {site.services.items.map((item, i) => {
        const Icon = serviceIcons[item.icon as keyof typeof serviceIcons];
        const warm = i % 2 === 1;
        return (
          <li key={item.title} className="flex flex-col items-center text-center">
            <span
              className={cx(
                "grid size-24 place-items-center",
                ["blob-a", "blob-b", "blob-c", "blob-d"][i % 4],
                warm ? (onSand ? "bg-paper text-copper" : "bg-peach-soft text-copper") : "bg-olive-soft text-olive",
              )}
            >
              <Icon className="size-10" />
            </span>
            <h3 className="mt-6 text-2xl text-ink">{sentenceCase(item.title)}</h3>
            <p className="mt-2 max-w-xs text-muted">{item.text}</p>
          </li>
        );
      })}
    </ul>
  );
}

export function Services() {
  return (
    <section id="services" aria-labelledby="services-title" className="relative overflow-hidden bg-paper py-24 lg:py-32">
      <Sprig className="pointer-events-none absolute top-16 right-4 hidden w-16 text-sage/70 lg:block" flip />
      <Container>
        <SectionHeading
          id="services-title"
          align="center"
          eyebrow={sentenceCase(site.services.title)}
          title={site.services.subtitle}
          text={site.services.text}
        />
        <div className="mt-16">
          <ServicesGrid />
        </div>
        <div className="mt-16 flex justify-center">
          <EnquireButton source="Services" className={buttonClass("primary")}>
            Talk to our team
          </EnquireButton>
        </div>
      </Container>
    </section>
  );
}

export function Presence() {
  const counts = (market: string) => projects.filter((p) => p.market === market).length;
  const mumbai = projects.filter((p) => p.market === "Mumbai");
  return (
    <section id="presence" aria-labelledby="presence-title" className="relative overflow-hidden bg-cream py-24 lg:py-32">
      <Container className="grid items-center gap-16 lg:grid-cols-2 lg:gap-20">
        <div className="relative mx-auto w-full max-w-lg lg:order-2">
          <div className="blob-d absolute inset-0 translate-x-4 translate-y-4 bg-peach-soft" aria-hidden="true" />
          <div className="blob-d relative aspect-square overflow-hidden bg-paper">
            <Image
              src="/images/presence.jpg"
              alt="A winding road on a map with location pins"
              fill
              sizes="(min-width: 1024px) 36vw, 90vw"
              className="object-cover"
            />
          </div>
        </div>

        <div className="lg:order-1">
          <Eyebrow>{sentenceCase(site.presence.title)}</Eyebrow>
          <h2 id="presence-title" className="mt-3 text-[2.15rem] sm:text-5xl">
            {site.presence.subtitle}
          </h2>
          <p className="mt-5 max-w-lg text-muted">{site.presence.text}</p>

          <ul className="mt-10 grid gap-4">
            {site.presence.markets.map((m) => {
              const n = counts(m.name);
              return (
                <li key={m.name} className="flex gap-5 rounded-[1.5rem] bg-paper p-5 sm:p-6">
                  <span className="grid size-11 shrink-0 place-items-center rounded-full bg-olive-soft text-olive">
                    <MapPin className="size-5" />
                  </span>
                  <div>
                    <h3 className="text-2xl">
                      {m.name}
                      <span className="ml-2 align-middle font-sans text-sm text-muted">
                        {n} {n === 1 ? "project" : "projects"}
                      </span>
                    </h3>
                    <p className="mt-1 text-muted">{m.text}</p>
                  </div>
                </li>
              );
            })}
          </ul>
          {mumbai.length ? (
            <p className="mt-5 text-sm text-muted">
              Also in Mumbai: {mumbai.map((p) => `${p.name}, ${p.location}`).join(" and ")}.
            </p>
          ) : null}
        </div>
      </Container>
    </section>
  );
}
