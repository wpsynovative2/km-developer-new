"use client";

import { createContext, useCallback, useContext, useRef, useState, type ReactNode } from "react";
import { EnquiryForm } from "./enquiry-form";
import { Close } from "@/components/icons";
import { Eyebrow } from "@/components/ui";
import { copy } from "@/lib/copy";
import { site } from "@/lib/site";

type OpenOptions = { projectSlug?: string; source?: string };

const EnquiryContext = createContext<((options?: OpenOptions) => void) | null>(null);

export function useEnquiry() {
  const open = useContext(EnquiryContext);
  if (!open) throw new Error("useEnquiry must be used inside <EnquiryProvider>");
  return open;
}

export function EnquiryProvider({ children }: { children: ReactNode }) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const [state, setState] = useState<{ key: number; projectSlug?: string; source: string }>({
    key: 0,
    source: "Enquiry dialog",
  });

  const open = useCallback((options: OpenOptions = {}) => {
    setState((s) => ({ key: s.key + 1, projectSlug: options.projectSlug, source: options.source ?? "Enquiry dialog" }));
    dialogRef.current?.showModal();
  }, []);

  const close = useCallback(() => dialogRef.current?.close(), []);

  return (
    <EnquiryContext.Provider value={open}>
      {children}
      <dialog
        ref={dialogRef}
        aria-labelledby="enquiry-title"
        className="enquiry m-auto max-h-[calc(100dvh-2rem)] w-[calc(100%-2rem)] max-w-xl overflow-y-auto rounded-[2rem] bg-paper p-0 text-ink shadow-2xl"
        onClick={(e) => {
          if (e.target === e.currentTarget) close();
        }}
      >
        <div className="relative px-6 pt-8 pb-7 sm:px-9">
          <button
            type="button"
            onClick={close}
            className="absolute top-5 right-5 grid size-10 place-items-center rounded-full text-muted transition-colors hover:bg-sand hover:text-ink"
            aria-label="Close enquiry form"
          >
            <Close className="size-5" />
          </button>
          <Eyebrow>Get in touch</Eyebrow>
          <h2 id="enquiry-title" className="mt-2 pr-10 text-4xl text-ink">
            Enquire now
          </h2>
          <p className="mt-3 text-muted">{copy.enquiry.subtitle}</p>
          <p className="mt-1 text-sm text-muted/90 italic">{site.trust.belief}</p>
          <div className="mt-6">
            <EnquiryForm key={state.key} source={state.source} projectSlug={state.projectSlug} tone="cream" />
          </div>
        </div>
      </dialog>
    </EnquiryContext.Provider>
  );
}

export function EnquireButton({
  projectSlug,
  source,
  className,
  children,
  ariaLabel,
}: {
  projectSlug?: string;
  source: string;
  className?: string;
  children: ReactNode;
  ariaLabel?: string;
}) {
  const open = useEnquiry();
  return (
    <button type="button" className={className} aria-label={ariaLabel} onClick={() => open({ projectSlug, source })}>
      {children}
    </button>
  );
}
