import Image from "next/image";
import { EnquiryForm } from "@/components/enquiry/enquiry-form";
import { Roofline, Sprig } from "@/components/decor";
import { Home, Mail, MapPin, Phone, Quote, WhatsApp } from "@/components/icons";
import { PartnerCard } from "@/components/partner-card";
import { Container, Eyebrow, SectionHeading } from "@/components/ui";
import { copy } from "@/lib/copy";
import { mailHref, officeMapHref, primaryPhone, telHref, whatsappHref } from "@/lib/contact";
import { partners } from "@/lib/partners";
import { site } from "@/lib/site";
import { sentenceCase } from "@/lib/text";

export function Team() {
  const f = site.founders;
  return (
    <section id="team" aria-labelledby="team-title" className="relative overflow-hidden bg-cream py-24 lg:py-32">
      <Container className="grid items-center gap-14 lg:grid-cols-[0.9fr_1.1fr] lg:gap-20">
        <div className="relative mx-auto w-full max-w-md">
          <div className="blob-a absolute inset-x-0 top-[14%] bottom-[6%] bg-peach-soft" aria-hidden="true" />
          <Sprig className="absolute bottom-6 -left-4 z-10 w-16 -rotate-6 text-sage sm:-left-12 sm:w-20" />
          <Image
            src={f.image}
            alt="Sunilkumar Mehta, Ganeshlal V. Mehta and Ashish Ramakant Kadam, partners of KM Developers"
            width={900}
            height={1248}
            sizes="(min-width: 1024px) 34vw, 80vw"
            className="relative h-auto w-full"
          />
        </div>

        <div>
          <Eyebrow>Our team</Eyebrow>
          <h2 id="team-title" className="mt-3 text-[2.15rem] sm:text-5xl">
            {copy.team.title}
          </h2>
          <p className="mt-5 max-w-xl text-muted">{copy.team.text}</p>

          <figure className="relative mt-10 rounded-[2rem] bg-paper p-8 sm:p-10">
            <Quote className="absolute -top-4 left-8 h-8 w-10 text-copper-bright" />
            <h3 className="font-sans text-sm font-semibold text-copper">{sentenceCase(f.title)}</h3>
            <blockquote className="mt-4 grid gap-4 text-[1.05rem] leading-relaxed text-ink/85">
              {f.message.map((p) => (
                <p key={p.slice(0, 24)}>{p}</p>
              ))}
            </blockquote>
            <figcaption className="mt-7">
              <span className="block -rotate-1 font-script text-4xl font-semibold text-olive">{f.names}</span>
              <span className="mt-1 block text-sm text-muted">{f.role}</span>
            </figcaption>
          </figure>
        </div>
      </Container>

      <Container className="mt-20 lg:mt-28">
        <h3 className="text-3xl sm:text-4xl">{copy.team.partnersTitle}</h3>
        <ul className="mt-10 grid gap-6 lg:grid-cols-2">
          {partners.map((p) => (
            <li key={p.slug}>
              <PartnerCard partner={p} />
            </li>
          ))}
        </ul>
      </Container>
    </section>
  );
}

export function Testimonials() {
  const t = site.testimonials;
  return (
    <section aria-labelledby="testimonials-title" className="relative overflow-hidden bg-paper py-24 lg:py-32">
      <Container>
        <SectionHeading id="testimonials-title" align="center" eyebrow="Kind words" title="What our homeowners say" text={t.text} />
        <ul className="mt-16 grid gap-6 md:grid-cols-3">
          {t.items.map((item) => (
            <li key={item.project}>
              <figure className="flex h-full flex-col rounded-[2rem] bg-cream p-8">
                <Quote className="h-6 w-8 text-copper-bright" />
                <blockquote className="mt-5 flex-1 text-ink/85">{item.quote}</blockquote>
                <figcaption className="mt-8 flex items-center gap-3 border-t border-line pt-6">
                  <span className="grid size-11 place-items-center rounded-full bg-peach-soft text-copper">
                    <Home className="size-5" />
                  </span>
                  <span>
                    <span className="block font-semibold text-ink">{item.name}</span>
                    <span className="block text-sm text-muted">{item.project}</span>
                  </span>
                </figcaption>
              </figure>
            </li>
          ))}
        </ul>
      </Container>
    </section>
  );
}

export function Contact() {
  const c = site.contact;
  const rows = [
    { icon: Phone, label: "Call", value: primaryPhone, href: telHref() },
    { icon: WhatsApp, label: "WhatsApp", value: "Chat on WhatsApp", href: whatsappHref(), external: true },
    { icon: Mail, label: "Email", value: c.email, href: mailHref },
    { icon: MapPin, label: "Visit", value: c.address, href: officeMapHref, external: true },
  ];
  return (
    <section id="contact" aria-labelledby="contact-title" className="relative overflow-hidden bg-olive py-24 text-cream lg:py-32">
      <Roofline className="pointer-events-none absolute top-10 -left-20 w-[40rem] max-w-none text-olive-dark" />
      <Container className="relative grid gap-14 lg:grid-cols-[0.9fr_1.1fr] lg:gap-16">
        <div>
          <Eyebrow tone="peach">Connect with us</Eyebrow>
          <h2 id="contact-title" className="mt-3 text-[2.15rem] text-cream sm:text-5xl">
            {copy.connect.title}
          </h2>
          <p className="mt-5 max-w-lg text-cream/80">
            {copy.connect.text} {copy.contact.text}
          </p>
          <ul className="mt-10 grid gap-5">
            {rows.map(({ icon: Icon, label, value, href, external }) => (
              <li key={label}>
                <a
                  href={href}
                  {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                  className="group flex items-start gap-4"
                >
                  <span className="grid size-12 shrink-0 place-items-center rounded-full bg-cream/10 text-peach transition-colors group-hover:bg-peach group-hover:text-olive-deep">
                    <Icon className="size-5" />
                  </span>
                  <span className="pt-0.5">
                    <span className="block text-sm text-cream/60">{label}</span>
                    <span className="block text-cream underline-offset-4 group-hover:underline">{value}</span>
                  </span>
                </a>
              </li>
            ))}
          </ul>
        </div>

        <div className="rounded-[2rem] bg-paper p-7 text-ink shadow-[0_30px_60px_-30px_rgb(0_0_0/0.45)] sm:p-10">
          <h3 className="text-3xl">{copy.enquiry.title}</h3>
          <p className="mt-2 text-muted">We&apos;ll call you back.</p>
          <div className="mt-7">
            <EnquiryForm source="Contact section" />
          </div>
        </div>
      </Container>
    </section>
  );
}
