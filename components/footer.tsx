import Image from "next/image";
import Link from "next/link";
import { Roofline } from "@/components/decor";
import { Mail, MapPin, Phone } from "@/components/icons";
import { Container } from "@/components/ui";
import { copy } from "@/lib/copy";
import { mailHref, officeMapHref, primaryPhone, telHref } from "@/lib/contact";
import { partners } from "@/lib/partners";
import { ongoingProjects } from "@/lib/projects";
import { site } from "@/lib/site";
import { navHref, navItems } from "@/lib/nav";

export function Footer() {
  return (
    <footer className="relative overflow-hidden bg-olive-deep pb-28 text-cream/80 lg:pb-10">
      <Roofline className="pointer-events-none absolute -top-16 right-0 w-[40rem] max-w-[85%] text-olive/60" />
      <Container className="relative pt-20">
        <div className="grid gap-12 md:grid-cols-2 lg:grid-cols-[1.4fr_0.8fr_1fr_1.2fr]">
          <div>
            <Image src="/images/logo-white.png" alt="KM Developers, Creating Lifestyle" width={1375} height={464} className="h-14 w-auto" />
            <p className="mt-6 max-w-sm text-[0.95rem] leading-relaxed">{copy.footer.text}</p>
          </div>

          <div>
            <h2 className="font-script text-2xl font-semibold text-peach">Explore</h2>
            <ul className="mt-4 grid gap-2 text-[0.95rem]">
              {navItems.map((item) => (
                <li key={item.id}>
                  <Link href={navHref(item.id)} className="transition-colors hover:text-cream">
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h2 className="font-script text-2xl font-semibold text-peach">Ongoing projects</h2>
            <ul className="mt-4 grid gap-2 text-[0.95rem]">
              {ongoingProjects.map((p) => (
                <li key={p.slug}>
                  <Link href={`/projects/${p.slug}`} className="transition-colors hover:text-cream">
                    {p.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h2 className="font-script text-2xl font-semibold text-peach">Reach us</h2>
            <ul className="mt-4 grid gap-4 text-[0.95rem]">
              <li>
                <a href={telHref()} className="flex items-start gap-3 transition-colors hover:text-cream">
                  <Phone className="mt-1 size-4 shrink-0 text-peach" />
                  {primaryPhone}
                </a>
              </li>
              <li>
                <a href={mailHref} className="flex items-start gap-3 break-all transition-colors hover:text-cream">
                  <Mail className="mt-1 size-4 shrink-0 text-peach" />
                  {site.contact.email}
                </a>
              </li>
              <li>
                <a href={officeMapHref} target="_blank" rel="noopener noreferrer" className="flex items-start gap-3 transition-colors hover:text-cream">
                  <MapPin className="mt-1 size-4 shrink-0 text-peach" />
                  {site.contact.address}
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-14 flex flex-col gap-x-8 gap-y-3 text-[0.95rem] sm:flex-row sm:flex-wrap sm:items-baseline">
          <h2 className="font-script text-2xl font-semibold text-peach">Our partners</h2>
          <ul className="flex flex-col gap-x-8 gap-y-2 sm:flex-row sm:flex-wrap">
            {partners.map((p) => (
              <li key={p.slug}>
                <Link href={`/partners/${p.slug}`} className="transition-colors hover:text-cream">
                  {p.name}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div className="mt-10 border-t border-cream/15 pt-8">
          <p className="max-w-5xl text-xs leading-relaxed text-cream/55">{site.disclaimer}</p>
          <p className="mt-5 text-sm text-cream/70">© KM Developers. All rights reserved.</p>
        </div>
      </Container>
    </footer>
  );
}
