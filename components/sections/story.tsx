import Image from "next/image";
import { Sprig, Wash } from "@/components/decor";
import { Check } from "@/components/icons";
import { Container, Eyebrow, SectionHeading, cx } from "@/components/ui";
import { site } from "@/lib/site";
import { sentenceCase } from "@/lib/text";

export function Journey() {
  const j = site.journey;
  const [lead, span] = j.subtitle.split(" · ");
  return (
    <section id="journey" aria-labelledby="journey-title" className="relative overflow-hidden bg-paper pt-24 lg:pt-32">
      <Container>
        <SectionHeading id="journey-title" align="center" eyebrow={sentenceCase(j.title)} title={lead} />
        {span ? <p className="mt-3 text-center font-script text-3xl text-olive">2009 to today</p> : null}

        {/* A real sequence, so it is drawn as one: a line with a stop for each chapter. */}
        <ol className="relative mt-16 grid gap-10 border-l-2 border-dashed border-olive/30 pl-8 lg:grid-cols-6 lg:gap-6 lg:border-t-2 lg:border-l-0 lg:pt-10 lg:pl-0">
          {j.steps.map((s, i) => {
            const isFuture = i === j.steps.length - 1;
            return (
              <li key={s.label} className="relative">
                <span
                  aria-hidden="true"
                  className={cx(
                    "absolute top-1.5 -left-[2.55rem] size-4 rounded-full ring-4 lg:-top-[3.15rem] lg:left-0",
                    isFuture ? "bg-paper ring-copper/50 outline-2 outline-copper outline-dashed" : "bg-olive ring-olive-soft",
                  )}
                />
                <h3 className={cx("text-2xl", isFuture ? "text-copper" : "text-olive")}>{s.label}</h3>
                <p className="mt-2 text-[0.95rem] leading-relaxed text-muted">{s.text}</p>
              </li>
            );
          })}
        </ol>

        <div className="relative mt-24 grid gap-6 md:grid-cols-2">
          <Sprig className="pointer-events-none absolute top-10 -left-16 hidden w-16 text-sage xl:block" />
          <Sprig className="pointer-events-none absolute -right-16 bottom-6 hidden w-16 text-sage xl:block" flip />
          <article className="rounded-[2rem] border border-line bg-cream p-8 sm:p-11">
            <Eyebrow>{sentenceCase(site.vision.title)}</Eyebrow>
            <p className="mt-4 font-serif text-2xl leading-snug text-ink sm:text-[1.7rem]">{site.vision.text}</p>
          </article>
          <article className="rounded-[2rem] bg-olive p-8 text-cream sm:p-11">
            <Eyebrow tone="peach">{sentenceCase(site.mission.title)}</Eyebrow>
            <p className="mt-4 text-lg leading-relaxed text-cream/90">{site.mission.text}</p>
          </article>
        </div>
      </Container>

      <div className="relative mt-24 h-40 sm:h-56">
        <Image src="/images/about-city.jpg" alt="" fill sizes="100vw" className="object-cover" />
        <div className="absolute inset-0 bg-gradient-to-b from-paper via-paper/10 to-transparent" />
      </div>
    </section>
  );
}

export function Approach() {
  const t = site.trust;
  const ph = site.philosophy;
  return (
    <section id="trust" aria-labelledby="trust-title" className="relative overflow-hidden bg-peach-soft/60 py-24 lg:py-32">
      <Wash variant={3} className="pointer-events-none absolute -top-24 -right-24 w-96 text-peach-soft" />
      <Container className="relative">
        <div className="grid gap-12 lg:grid-cols-2 lg:gap-20">
          <div>
            <Eyebrow>{sentenceCase(t.title)}</Eyebrow>
            <h2 id="trust-title" className="mt-3 text-[2.15rem] sm:text-5xl">
              {t.belief}
            </h2>
          </div>
          <div>
            <h3 className="font-sans text-sm font-semibold text-copper">What trust means to us</h3>
            <ul className="mt-5 grid gap-6">
              {t.points.map((p) => (
                <li key={p.title} className="flex gap-4">
                  <span className="mt-0.5 grid size-9 shrink-0 place-items-center rounded-full bg-olive text-cream">
                    <Check className="size-4.5" />
                  </span>
                  <div>
                    <h4 className="font-serif text-xl text-ink">{p.title}</h4>
                    <p className="mt-1 text-muted">{p.text}</p>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-24 grid items-center gap-14 lg:grid-cols-2 lg:gap-20">
          <div className="relative mx-auto w-full max-w-xl">
            <div className="blob-c relative aspect-[4/3] overflow-hidden bg-sand">
              <Image
                src="/images/philosophy.jpg"
                alt="A couple enjoying tea on their balcony, looking over the city"
                fill
                sizes="(min-width: 1024px) 40vw, 90vw"
                className="object-cover"
              />
            </div>
          </div>
          <div>
            <Eyebrow>{sentenceCase(ph.title)}</Eyebrow>
            <h2 className="mt-3 text-[2rem] sm:text-[2.6rem]">{ph.lead}</h2>
            <p className="mt-5 text-muted">{site.overview.paragraphs[1]}</p>
            <p className="mt-8 text-sm font-semibold text-ink">Our brand philosophy brings together five principles</p>
            <ul className="mt-4 flex flex-wrap gap-2.5">
              {ph.principles.map((p) => (
                <li key={p} className="rounded-full border border-olive/25 bg-paper px-4 py-2 font-serif text-lg text-olive">
                  {p}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </Container>
    </section>
  );
}

export function Innovation() {
  const inv = site.innovation;
  const fut = site.future;
  return (
    <section id="innovation" aria-labelledby="innovation-title" className="relative overflow-hidden bg-paper py-24 lg:py-32">
      <Container>
        <div className="grid items-center gap-14 lg:grid-cols-2 lg:gap-20">
          <div>
            <Eyebrow>How we design</Eyebrow>
            <h2 id="innovation-title" className="mt-3 text-[2.15rem] sm:text-5xl">
              {sentenceCase(inv.title)}
            </h2>
            {inv.paragraphs.map((p) => (
              <p key={p.slice(0, 24)} className="mt-5 max-w-xl text-muted">
                {p}
              </p>
            ))}
          </div>
          <div className="relative mx-auto w-full max-w-xl">
            <div className="blob-a relative aspect-[4/3] overflow-hidden bg-olive-deep">
              <Image
                src="/images/innovation.jpg"
                alt="A family at home, seen through a keyhole-shaped doorway"
                fill
                sizes="(min-width: 1024px) 40vw, 90vw"
                className="object-cover"
              />
            </div>
          </div>
        </div>

        <div className="relative mt-28">
          <Sprig className="pointer-events-none absolute -top-6 -left-14 hidden w-16 text-sage xl:block" />
          <Sprig className="pointer-events-none absolute -right-14 -bottom-4 hidden w-16 text-sage xl:block" flip />
          <SectionHeading align="center" eyebrow="What comes next" title={sentenceCase(fut.title)} />
          <ul className="mt-14 grid gap-6 md:grid-cols-3">
            {fut.points.map((p) => (
              <li key={p.title} className="rounded-[2rem] border border-line bg-cream p-8 text-center">
                <h3 className="text-2xl text-olive">{p.title}</h3>
                <p className="mt-3 text-muted">{p.text}</p>
              </li>
            ))}
          </ul>
        </div>
      </Container>
    </section>
  );
}
