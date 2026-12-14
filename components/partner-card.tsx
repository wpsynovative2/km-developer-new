import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "@/components/icons";
import { partnerAlt, type Partner } from "@/lib/partners";

/** Photo, name, rank and the opening of the profile; the whole card links to the full profile. */
export function PartnerCard({ partner }: { partner: Partner }) {
  return (
    <article className="group relative flex h-full flex-col gap-6 rounded-[2rem] bg-paper p-5 sm:flex-row sm:p-6">
      <div className="relative aspect-[4/5] w-full shrink-0 self-start overflow-hidden rounded-[1.5rem] bg-peach-soft sm:w-48 xl:w-56">
        <Image
          src={partner.image}
          alt={partnerAlt(partner)}
          fill
          sizes="(min-width: 1280px) 14rem, (min-width: 640px) 12rem, 85vw"
          className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.03]"
        />
      </div>
      <div className="flex min-w-0 flex-1 flex-col px-1 pb-1 sm:px-0 sm:py-1">
        <h4 className="font-serif text-2xl leading-tight text-balance text-ink">{partner.name}</h4>
        <p className="mt-1.5 font-semibold text-copper">{partner.role}</p>
        <p className="mt-4 line-clamp-5 text-[0.95rem] leading-relaxed text-muted">{partner.bio.join(" ")}</p>
        <Link
          href={`/partners/${partner.slug}`}
          className="mt-auto inline-flex items-center gap-2 self-start pt-5 text-[0.95rem] font-semibold text-olive after:absolute after:inset-0 after:rounded-[2rem] hover:text-olive-dark"
        >
          <span>
            Read full profile<span className="sr-only"> of {partner.name}</span>
          </span>
          <ArrowRight className="size-4 transition-transform duration-300 group-hover:translate-x-1" />
        </Link>
      </div>
    </article>
  );
}
