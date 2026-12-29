import Image from "next/image";
import Link from "next/link";
import { CountUp } from "@/components/count-up";
import { Sprig, Wash } from "@/components/decor";
import { ArrowRight, Clock, Home, MapPin } from "@/components/icons";
import { ProfileVideo } from "@/components/profile-video";
import { Container, Eyebrow, buttonClass } from "@/components/ui";
import { copy } from "@/lib/copy";
import { site } from "@/lib/site";
import { sentenceCase } from "@/lib/text";

export function About() {
  return (
    <section id="about" aria-labelledby="about-title" className="relative overflow-hidden bg-paper py-24 lg:py-32">
      <Container className="grid items-center gap-16 lg:grid-cols-2 lg:gap-20">
        <div className="relative mx-auto w-full max-w-xl">
          <Wash variant={1} className="absolute -top-8 -left-10 w-48 text-peach-soft" />
          <Sprig className="absolute -bottom-6 -left-6 z-10 w-14 -rotate-12 text-sage sm:-left-10 sm:w-20" />
          <div className="blob-b relative aspect-[5/4] overflow-hidden bg-sand">
            <Image
              src="/images/vision.jpg"
              alt="A family relaxing on a landscaped terrace above the city"
              fill
              sizes="(min-width: 1024px) 40vw, 90vw"
              className="object-cover"
            />
          </div>
          <div className="absolute -right-2 -bottom-8 flex max-w-[15rem] items-center gap-3 rounded-[1.5rem] bg-paper p-4 shadow-[0_18px_40px_-20px_rgb(42_38_32/0.35)] sm:-right-6">
            <span className="grid size-12 shrink-0 place-items-center rounded-full bg-peach-soft text-copper">
              <Home className="size-6" />
            </span>
            <p className="text-sm leading-snug text-muted">
              A partnership of the <span className="font-semibold text-ink">Kadam and Mehta</span> families
            </p>
          </div>
        </div>

        <div>
          <Eyebrow>About us</Eyebrow>
          <h2 id="about-title" className="mt-3 text-[2.15rem] sm:text-5xl">
            Quality homes that offer real value
          </h2>
          {site.about.paragraphs.map((p) => (
            <p key={p.slice(0, 24)} className="mt-5 max-w-xl text-muted">
              {p}
            </p>
          ))}
          <Link href="#team" className={buttonClass("primary", "mt-9")}>
            Meet the founders
            <ArrowRight className="size-4.5" />
          </Link>
        </div>
      </Container>
    </section>
  );
}

export function Profile() {
  const p = copy.profile;
  return (
    <section id="profile" aria-labelledby="profile-title" className="relative overflow-hidden bg-olive-deep py-24 text-cream lg:py-32">
      <Container className="relative">
        <div className="mx-auto max-w-2xl text-center">
          <Eyebrow tone="peach">{p.eyebrow}</Eyebrow>
          <h2 id="profile-title" className="mt-3 text-[2.15rem] sm:text-5xl">
            {p.title}
          </h2>
          <p className="mx-auto mt-5 max-w-xl text-cream/80">{p.text}</p>
        </div>
        <div className="mx-auto mt-12 max-w-5xl">
          <ProfileVideo src="/videos/company-profile.mp4" poster="/videos/company-profile-poster.jpg" label={p.videoLabel} />
        </div>
      </Container>
    </section>
  );
}

const highlightIcons = [MapPin, Clock];

export function Milestones() {
  const m = site.milestones;
  return (
    <section id="milestones" aria-labelledby="milestones-title" className="relative overflow-hidden bg-sand py-24">
      <Container>
        <div className="grid gap-6 lg:grid-cols-2 lg:items-end lg:gap-20">
          <div>
            <Eyebrow>{m.title}</Eyebrow>
            <h2 id="milestones-title" className="mt-3 text-[2.15rem] sm:text-5xl">
              {m.subtitle}
            </h2>
          </div>
          <p className="max-w-lg text-muted lg:pb-1.5">{m.text}</p>
        </div>

        <dl className="mt-14 grid gap-10 sm:grid-cols-3 sm:gap-8">
          {site.stats.map((s) => (
            <div key={s.label} className="flex min-w-0 flex-col-reverse border-t-2 border-olive/25 pt-6">
              <dt className="mt-3 max-w-[15rem] text-[0.95rem] leading-snug text-muted">{s.label}</dt>
              <dd className="font-serif text-6xl leading-none text-olive sm:text-[2.75rem] md:text-[3.5rem] lg:text-7xl xl:text-8xl">
                <CountUp value={s.value} suffix={s.suffix} />
              </dd>
            </div>
          ))}
        </dl>

        <ul className="mt-16 grid gap-5 md:grid-cols-2">
          {m.highlights.map((h, i) => {
            const Icon = highlightIcons[i] ?? MapPin;
            return (
              <li key={h.title} className="flex items-start gap-5 rounded-[1.75rem] bg-paper/80 p-6 sm:p-7">
                <span className="grid size-12 shrink-0 place-items-center rounded-full bg-olive text-cream">
                  <Icon className="size-5.5" />
                </span>
                <div>
                  <h3 className="text-2xl">{sentenceCase(h.title)}</h3>
                  <p className="mt-1.5 text-muted">{h.text}</p>
                </div>
              </li>
            );
          })}
        </ul>
      </Container>
    </section>
  );
}
