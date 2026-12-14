import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { EnquireButton } from "@/components/enquiry/enquiry-provider";
import { Gallery } from "@/components/gallery";
import { JsonLd } from "@/components/json-ld";
import { ProjectCard, StatusChip } from "@/components/project-card";
import { Roofline, Sprig, Wash } from "@/components/decor";
import { ChevronRight, MapPin, Phone, WhatsApp } from "@/components/icons";
import { ServicesGrid } from "@/components/sections/projects";
import { Container, Eyebrow, SectionHeading, buttonClass } from "@/components/ui";
import { copy } from "@/lib/copy";
import { mapEmbedSrc, primaryPhone, telHref, whatsappHref } from "@/lib/contact";
import { getProject, isPortrait, projects, relatedProjects, statusLabel } from "@/lib/projects";
import { breadcrumbSchema, pageMetadata } from "@/lib/seo";
import { site } from "@/lib/site";

// Every project page is fully static. This also makes an unknown slug render
// (and call notFound()) before the response starts, so it gets a real 404
// instead of a streamed 200.
export const ensureStatic = "navigation";

export function generateStaticParams() {
  return projects.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: PageProps<"/projects/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) return {};
  const title = `${project.name}, ${project.location}`;
  // "Bhayandar (West)" → "Bhayandar West", the way people type it.
  const place = project.location.replace(/[()]/g, "");
  // Completed projects open with a line too short for a search snippet, so add the next one.
  const [first, second] = project.description;
  const description = second && first.length < 80 ? `${first} ${second}` : first;
  return pageMetadata({
    title,
    description,
    path: `/projects/${project.slug}`,
    image: { url: project.image, alt: title },
    keywords: [
      project.name,
      `${project.name} ${place}`,
      `${project.name} ${site.name}`,
      `${site.name} ${place}`,
      `${project.status === "ongoing" ? "new" : "completed"} projects in ${place}`,
    ],
  });
}

export default async function ProjectPage({ params }: PageProps<"/projects/[slug]">) {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) notFound();

  const market = site.presence.markets.find((m) => m.name === project.market);
  const related = relatedProjects(project.slug, 4);
  const portrait = isPortrait(project);
  const facts = [
    { label: "Status", value: statusLabel[project.status] },
    { label: "Location", value: project.location },
    { label: "Market", value: project.market },
    { label: "Developer", value: project.developer ?? site.name },
  ];

  const breadcrumbs = breadcrumbSchema([
    { name: "Home", path: "" },
    { name: "Projects", path: "/#projects" },
    { name: project.name, path: `/projects/${project.slug}` },
  ]);

  return (
    <>
      <JsonLd data={breadcrumbs} />

      {/* Introduction */}
      <section aria-labelledby="project-title" className="relative overflow-hidden pt-6 pb-20 lg:pb-28">
        <Wash variant={3} className="pointer-events-none absolute top-0 -right-40 hidden w-[36rem] text-sand lg:block" />
        <Container className="relative">
          <nav aria-label="Breadcrumb">
            <ol className="flex flex-wrap items-center gap-1.5 text-sm text-muted">
              <li className="flex items-center gap-1.5">
                <Link href="/" className="hover:text-olive">
                  Home
                </Link>
                <ChevronRight className="size-3.5" />
              </li>
              <li className="flex items-center gap-1.5">
                <Link href="/#projects" className="hover:text-olive">
                  Projects
                </Link>
                <ChevronRight className="size-3.5" />
              </li>
              <li aria-current="page" className="text-ink">
                {project.name}
              </li>
            </ol>
          </nav>

          <div className="mt-10 grid items-center gap-14 lg:grid-cols-[1.05fr_0.95fr] lg:gap-16">
            <div>
              <StatusChip status={project.status} />
              <h1 id="project-title" className="mt-5 text-[2.6rem] leading-[1.05] sm:text-6xl">
                {project.name}
              </h1>
              <p className="mt-4 flex items-center gap-2 text-lg text-muted">
                <MapPin className="size-5 text-copper" />
                {project.location}
              </p>
              {project.description.map((p) => (
                <p key={p.slice(0, 24)} className="mt-5 max-w-xl text-muted">
                  {p}
                </p>
              ))}
              <div className="mt-9 flex flex-wrap gap-3">
                <EnquireButton projectSlug={project.slug} source={`Project page: ${project.slug}`} className={buttonClass("primary")}>
                  Enquire about this project
                </EnquireButton>
                <a href={telHref()} className={buttonClass("outline")}>
                  <Phone className="size-4" />
                  Call
                </a>
                <a href={whatsappHref(project.name)} target="_blank" rel="noopener noreferrer" className={buttonClass("outline")}>
                  <WhatsApp className="size-4.5" />
                  WhatsApp
                </a>
              </div>
            </div>

            <div className="relative mx-auto w-full max-w-lg">
              <Roofline className="relative z-10 mx-auto -mb-3 w-[80%] text-olive" />
              <div className="blob-b absolute inset-x-[-4%] top-[10%] bottom-[-3%] bg-peach-soft" aria-hidden="true" />
              <div className={`relative overflow-hidden rounded-[2.25rem] bg-sand ${portrait ? "aspect-[4/5]" : "aspect-[4/3]"}`}>
                <Image
                  src={project.image}
                  alt={`${project.name}, ${project.location}`}
                  fill
                  preload
                  fetchPriority="high"
                  sizes="(min-width: 1024px) 40vw, 92vw"
                  className="object-cover"
                />
              </div>
              {portrait ? <p className="relative mt-4 text-center text-xs text-muted">{site.visualNote}</p> : null}
            </div>
          </div>

          <dl className="mt-16 grid grid-cols-2 gap-px overflow-hidden rounded-[1.75rem] border border-line bg-line lg:grid-cols-4">
            {facts.map((f) => (
              <div key={f.label} className="bg-paper p-6">
                <dt className="text-sm text-muted">{f.label}</dt>
                <dd className="mt-1 font-serif text-xl text-ink">{f.value}</dd>
              </div>
            ))}
          </dl>
        </Container>
      </section>

      {project.gallery?.length ? (
        <section aria-labelledby="gallery-title" className="bg-paper py-20 lg:py-28">
          <Container>
            <SectionHeading id="gallery-title" eyebrow="A closer look" title="Project gallery" />
            <div className="mt-12">
              <Gallery images={project.gallery} projectName={project.name} />
            </div>
          </Container>
        </section>
      ) : null}

      <section aria-labelledby="promise-title" className="relative overflow-hidden bg-sand py-20 lg:py-28">
        <Sprig className="pointer-events-none absolute top-14 left-3 hidden w-14 text-sage/80 lg:block" />
        <Container>
          <SectionHeading id="promise-title" align="center" eyebrow="Built the KM way" title={copy.projectPage.promiseTitle} text={site.services.text} />
          <div className="mt-16">
            <ServicesGrid onSand />
          </div>
        </Container>
      </section>

      <section aria-labelledby="location-title" className="bg-paper py-20 lg:py-28">
        <Container className="grid items-center gap-12 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16">
          <div>
            <Eyebrow>Project location</Eyebrow>
            <h2 id="location-title" className="mt-3 text-[2.15rem] sm:text-5xl">
              {project.location}
            </h2>
            <p className="mt-2 text-lg text-olive">{project.name}</p>
            <p className="mt-5 text-muted">
              {market?.text ?? "A location chosen with care, as we grow into new opportunities while remaining selective about where we build."}
            </p>
          </div>
          <div className="overflow-hidden rounded-[2rem] border border-line bg-sand">
            <iframe
              title={`Map of ${project.location}`}
              src={mapEmbedSrc(project.location)}
              className="h-80 w-full lg:h-[26rem]"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </div>
        </Container>
      </section>

      <section aria-labelledby="project-cta-title" className="bg-paper pb-20 lg:pb-28">
        <Container>
          <div className="relative overflow-hidden rounded-[2rem] bg-olive px-7 py-12 text-cream sm:px-12 lg:flex lg:items-center lg:justify-between lg:gap-10">
            <Roofline className="pointer-events-none absolute -right-10 -bottom-3 w-[28rem] text-olive-dark" />
            <div className="relative max-w-2xl">
              <h2 id="project-cta-title" className="text-3xl sm:text-4xl">
                Interested in {project.name}?
              </h2>
              <p className="mt-3 text-cream/80">{copy.projectPage.ctaText}</p>
            </div>
            <div className="relative mt-8 flex flex-wrap gap-3 lg:mt-0 lg:shrink-0">
              <EnquireButton projectSlug={project.slug} source={`Project page CTA: ${project.slug}`} className={buttonClass("light")}>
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

      <section aria-labelledby="more-title" className="bg-cream py-20 lg:py-28">
        <Container>
          <div className="flex flex-wrap items-end justify-between gap-6">
            <SectionHeading id="more-title" eyebrow="Keep exploring" title="More projects" />
            <Link href="/#projects" className={buttonClass("outline")}>
              View all {projects.length} projects
            </Link>
          </div>
          <ul className="mt-12 grid gap-x-6 gap-y-12 sm:grid-cols-2 lg:grid-cols-4">
            {related.map((p) => (
              <li key={p.slug}>
                <ProjectCard project={p} />
              </li>
            ))}
          </ul>
        </Container>
      </section>
    </>
  );
}
