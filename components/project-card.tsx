import Image from "next/image";
import Link from "next/link";
import { MapPin } from "@/components/icons";
import { cx } from "@/components/ui";
import { statusLabel, type Project } from "@/lib/projects";

export function StatusChip({ status, className }: { status: Project["status"]; className?: string }) {
  return (
    <span
      className={cx(
        "inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-semibold",
        status === "ongoing" ? "bg-olive text-cream" : "bg-paper/95 text-ink",
        className,
      )}
    >
      <span className={cx("size-1.5 rounded-full", status === "ongoing" ? "bg-peach" : "bg-copper")} aria-hidden="true" />
      {statusLabel[status]}
    </span>
  );
}

export function ProjectCard({ project, sizes }: { project: Project; sizes?: string }) {
  return (
    <Link href={`/projects/${project.slug}`} className="group block rounded-[1.75rem] focus-visible:outline-offset-4">
      <div className="relative aspect-[4/5] overflow-hidden rounded-[1.75rem] bg-sand">
        <Image
          src={project.image}
          alt={`${project.name}, ${project.location}`}
          fill
          sizes={sizes ?? "(min-width: 1280px) 22vw, (min-width: 1024px) 30vw, (min-width: 640px) 45vw, 92vw"}
          className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04]"
        />
        <StatusChip status={project.status} className="absolute top-4 left-4" />
      </div>
      <h3 className="mt-4 text-xl text-ink transition-colors group-hover:text-olive">{project.name}</h3>
      <p className="mt-1 flex items-center gap-1.5 text-sm text-muted">
        <MapPin className="size-4 shrink-0 text-copper" />
        {project.location}
        {project.developer ? <span className="text-muted/80">, by {project.developer}</span> : null}
      </p>
    </Link>
  );
}
