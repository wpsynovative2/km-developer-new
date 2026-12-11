"use client";

import { useState } from "react";
import { ProjectCard } from "@/components/project-card";
import { buttonClass, cx } from "@/components/ui";
import { completedProjects, ongoingProjects, projects } from "@/lib/projects";

const filters = [
  { id: "all", label: "All", items: projects },
  { id: "ongoing", label: "Ongoing", items: ongoingProjects },
  { id: "completed", label: "Completed", items: completedProjects },
] as const;

type FilterId = (typeof filters)[number]["id"];

const INITIAL = 8;

export function ProjectPortfolio() {
  const [filter, setFilter] = useState<FilterId>("all");
  const [expanded, setExpanded] = useState(false);
  const current = filters.find((f) => f.id === filter)!;
  const visible = expanded ? current.items : current.items.slice(0, INITIAL);
  const hidden = current.items.length - visible.length;

  return (
    <div>
      <div role="group" aria-label="Filter projects by status" className="inline-flex flex-wrap gap-1 rounded-full bg-sand p-1.5">
        {filters.map((f) => {
          const active = f.id === filter;
          return (
            <button
              key={f.id}
              type="button"
              aria-pressed={active}
              onClick={() => {
                setFilter(f.id);
                setExpanded(false);
              }}
              className={cx(
                "rounded-full px-5 py-2.5 text-sm font-semibold transition-colors",
                active ? "bg-olive text-cream shadow-sm" : "text-ink/75 hover:text-olive",
              )}
            >
              {f.label} <span className={cx("ml-1 tabular-nums", active ? "text-peach" : "text-muted")}>{f.items.length}</span>
            </button>
          );
        })}
      </div>

      <ul className="mt-10 grid gap-x-6 gap-y-12 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4" aria-live="polite">
        {visible.map((p) => (
          <li key={p.slug}>
            <ProjectCard project={p} />
          </li>
        ))}
      </ul>

      {current.items.length > INITIAL ? (
        <div className="mt-14 flex justify-center">
          <button type="button" className={buttonClass("outline")} onClick={() => setExpanded((v) => !v)} aria-expanded={expanded}>
            {expanded ? "Show fewer projects" : `Show ${hidden} more ${hidden === 1 ? "project" : "projects"}`}
          </button>
        </div>
      ) : null}
    </div>
  );
}
