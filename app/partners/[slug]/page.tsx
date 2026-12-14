import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Roofline, Wash } from "@/components/decor";
import { EnquireButton } from "@/components/enquiry/enquiry-provider";
import { ChevronRight, Quote } from "@/components/icons";
import { JsonLd } from "@/components/json-ld";
import { Container, Eyebrow, SectionHeading, buttonClass } from "@/components/ui";
import { getPartner, partnerAlt, partnerKeywords, partners } from "@/lib/partners";
import { breadcrumbSchema, pageMetadata, personSchema } from "@/lib/seo";

// Fully static, as on the project pages: an unknown slug gets a real 404.
export const ensureStatic = "navigation";

export function generateStaticParams() {
  return partners.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: PageProps<"/partners/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const partner = getPartner(slug);
  if (!partner) return {};
  return pageMetadata({
    title: `${partner.name}, ${partner.role}`,
    description: partner.summary,
    path: `/partners/${partner.slug}`,
    image: { url: partner.image, alt: partnerAlt(partner) },
    keywords: partnerKeywords(partner),
  });
}

export default async function PartnerPage({ params }: PageProps<"/partners/[slug]">) {
  const { slug } = await params;
  const partner = getPartner(slug);
  if (!partner) notFound();

  const others = partners.filter((p) => p.slug !== partner.slug);

  return (
    <>
      <JsonLd data={{ "@context": "https://schema.org", "@type": "ProfilePage", mainEntity: personSchema(partner) }} />
      <JsonLd
        data={breadcrumbSchema([
          { name: "Home", path: "" },
          { name: "Team", path: "/#team" },
          { name: partner.name, path: `/partners/${partner.slug}` },
        ])}
      />

      <section aria-labelledby="partner-title" className="relative overflow-hidden pt-6 pb-20 lg:pb-28">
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
                <Link href="/#team" className="hover:text-olive">
                  Team
                </Link>
                <ChevronRight className="size-3.5" />
              </li>
              <li aria-current="page" className="text-ink">
                {partner.name}
              </li>
            </ol>
          </nav>

          <div className="mt-10 grid items-start gap-14 lg:grid-cols-[0.75fr_1.25fr] lg:gap-20">
            <div className="relative mx-auto w-full max-w-sm">
              <Roofline className="relative z-10 mx-auto -mb-3 w-[80%] text-olive" />
              <div className="blob-b absolute inset-x-[-4%] top-[10%] bottom-[-3%] bg-peach-soft" aria-hidden="true" />
              <div className="relative aspect-[4/5] overflow-hidden rounded-[2.25rem] bg-sand">
                <Image
                  src={partner.image}
                  alt={partnerAlt(partner)}
                  fill
                  preload
                  fetchPriority="high"
                  sizes="(min-width: 640px) 24rem, 90vw"
                  className="object-cover"
                />
              </div>
            </div>

            <div>
              <Eyebrow>{partner.role}</Eyebrow>
              <h1 id="partner-title" className="mt-3 text-[2.6rem] leading-[1.05] sm:text-6xl">
                {partner.name}
              </h1>
              <p className="mt-5 max-w-2xl text-lg text-ink/85">{partner.summary}</p>
              {partner.bio.map((p) => (
                <p key={p.slice(0, 24)} className="mt-5 max-w-2xl text-muted">
                  {p}
                </p>
              ))}
              {partner.quote ? (
                <blockquote className="relative mt-12 max-w-2xl rounded-[2rem] bg-paper p-8 text-[1.05rem] leading-relaxed text-ink/85 sm:p-10">
                  <Quote className="absolute -top-4 left-8 h-8 w-10 text-copper-bright" />
                  {partner.quote}
                </blockquote>
              ) : null}
              <div className="mt-9 flex flex-wrap gap-3">
                <Link href="/#projects" className={buttonClass("primary")}>
                  Explore projects
                </Link>
                <EnquireButton source={`Partner page: ${partner.slug}`} className={buttonClass("outline")}>
                  Enquire now
                </EnquireButton>
              </div>
            </div>
          </div>
        </Container>
      </section>

      <section aria-labelledby="others-title" className="bg-paper py-20 lg:py-28">
        <Container>
          <SectionHeading id="others-title" eyebrow="Our team" title="Partners at KM Developers" />
          <ul className="mt-12 grid gap-x-6 gap-y-10 sm:grid-cols-3">
            {others.map((p) => (
              <li key={p.slug}>
                <Link href={`/partners/${p.slug}`} className="group flex items-center gap-5 rounded-[1.75rem] focus-visible:outline-offset-4 sm:block">
                  <div className="relative aspect-[4/5] w-28 shrink-0 overflow-hidden rounded-[1.5rem] bg-sand sm:w-full sm:max-w-60">
                    <Image
                      src={p.image}
                      alt={partnerAlt(p)}
                      fill
                      sizes="(min-width: 640px) 15rem, 7rem"
                      className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04]"
                    />
                  </div>
                  <div>
                    <h3 className="text-xl text-ink transition-colors group-hover:text-olive sm:mt-4">{p.name}</h3>
                    <p className="mt-1 text-sm font-semibold text-copper">{p.role}</p>
                  </div>
                </Link>
              </li>
            ))}
          </ul>
        </Container>
      </section>
    </>
  );
}
