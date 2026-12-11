"use client";

import { useId, useState, type SubmitEvent } from "react";
import { ongoingProjects, getProject } from "@/lib/projects";
import { normalizeIndianMobile } from "@/lib/contact";
import { copy } from "@/lib/copy";
import { ArrowRight, Check } from "@/components/icons";
import { buttonClass, cx } from "@/components/ui";

declare global {
  interface Window {
    grecaptcha?: {
      ready: (cb: () => void) => void;
      execute: (siteKey: string, opts: { action: string }) => Promise<string>;
    };
  }
}

const SITE_KEY = process.env.NEXT_PUBLIC_RECAPTCHA_SITE_KEY;
let recaptchaLoader: Promise<void> | null = null;

function loadRecaptcha() {
  if (!SITE_KEY) return Promise.resolve();
  if (window.grecaptcha?.execute) return Promise.resolve();
  recaptchaLoader ??= new Promise<void>((resolve, reject) => {
    const script = document.createElement("script");
    script.src = `https://www.google.com/recaptcha/api.js?render=${encodeURIComponent(SITE_KEY)}`;
    script.async = true;
    const fail = () => {
      script.remove();
      recaptchaLoader = null;
      reject(new Error("The spam check couldn't load. Check your connection and try again."));
    };
    script.onload = () => (window.grecaptcha ? window.grecaptcha.ready(resolve) : fail());
    script.onerror = fail;
    document.head.appendChild(script);
  });
  return recaptchaLoader;
}

async function recaptchaToken() {
  if (!SITE_KEY) return undefined;
  await loadRecaptcha();
  return window.grecaptcha!.execute(SITE_KEY, { action: "enquiry" });
}

type Status = "idle" | "submitting" | "success" | "error";

const field =
  "w-full rounded-2xl border border-line bg-cream px-4 py-3 text-[1rem] text-ink placeholder:text-muted/60 transition-colors focus:border-olive focus:bg-paper focus:outline-none focus:ring-2 focus:ring-olive/20 aria-[invalid=true]:border-copper";

export function EnquiryForm({
  source,
  projectSlug,
  tone = "paper",
}: {
  source: string;
  projectSlug?: string;
  tone?: "paper" | "cream";
}) {
  const id = useId();
  const [status, setStatus] = useState<Status>("idle");
  const [error, setError] = useState("");
  const [phoneError, setPhoneError] = useState("");
  const [sentTo, setSentTo] = useState<{ name: string; phone: string } | null>(null);

  const options = ongoingProjects.map((p) => ({ value: p.name, label: `${p.name}, ${p.location}` }));
  const extra = projectSlug ? getProject(projectSlug) : undefined;
  if (extra && !options.some((o) => o.value === extra.name)) {
    options.push({ value: extra.name, label: `${extra.name}, ${extra.location}` });
  }
  const defaultValue = extra?.name ?? "";

  async function onSubmit(e: SubmitEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const data = Object.fromEntries(new FormData(form)) as Record<string, string>;

    const phone = normalizeIndianMobile(data.phone ?? "");
    if (!phone) {
      setPhoneError("Enter a 10-digit Indian mobile number, for example 98765 43210.");
      form.querySelector<HTMLInputElement>(`#${CSS.escape(`${id}-phone`)}`)?.focus();
      return;
    }
    setPhoneError("");
    setStatus("submitting");
    setError("");

    try {
      const token = await recaptchaToken();
      const res = await fetch("/api/enquiry", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ...data,
          phone,
          recaptchaToken: token,
          source,
          page: window.location.href,
        }),
      });
      const body = (await res.json().catch(() => ({}))) as { ok?: boolean; error?: string };
      if (!res.ok || !body.ok) throw new Error(body.error || "Your enquiry wasn't sent. Try again, or call us directly.");
      setSentTo({ name: data.name.trim().split(/\s+/)[0] ?? "", phone });
      form.reset();
      setStatus("success");
    } catch (err) {
      setError(err instanceof Error ? err.message : "Your enquiry wasn't sent. Try again, or call us directly.");
      setStatus("error");
    }
  }

  if (status === "success" && sentTo) {
    return (
      <div className="flex flex-col items-start gap-4 py-6" role="status">
        <span className="grid size-14 place-items-center rounded-full bg-olive text-cream">
          <Check className="size-7" />
        </span>
        <h3 className="text-3xl text-ink">Enquiry sent. Thank you, {sentTo.name}.</h3>
        <p className="text-muted">
          Our team will call you on <span className="font-semibold text-ink">{sentTo.phone}</span> shortly.
        </p>
        <button
          type="button"
          className={buttonClass("outline", "mt-2")}
          onClick={() => {
            setStatus("idle");
            setSentTo(null);
          }}
        >
          Send another enquiry
        </button>
      </div>
    );
  }

  const fieldTone = tone === "cream" ? field.replace("bg-cream", "bg-paper") : field;

  return (
    <form onSubmit={onSubmit} onFocus={() => void loadRecaptcha().catch(() => {})} className="grid gap-4">
      {/* Honeypot: people never see or fill this; bots usually do. */}
      <div className="absolute -left-[9999px] h-px w-px overflow-hidden" aria-hidden="true">
        <label htmlFor={`${id}-company`}>Company</label>
        <input id={`${id}-company`} name="company" type="text" tabIndex={-1} autoComplete="off" />
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <div className="grid content-start gap-1.5">
          <label htmlFor={`${id}-name`} className="text-sm font-semibold text-ink">
            Full name <span className="text-copper">*</span>
          </label>
          <input
            id={`${id}-name`}
            name="name"
            required
            minLength={2}
            maxLength={100}
            autoComplete="name"
            className={fieldTone}
          />
        </div>
        <div className="grid content-start gap-1.5">
          <label htmlFor={`${id}-phone`} className="text-sm font-semibold text-ink">
            Mobile number <span className="text-copper">*</span>
          </label>
          <input
            id={`${id}-phone`}
            name="phone"
            type="tel"
            required
            inputMode="tel"
            autoComplete="tel"
            placeholder="98765 43210"
            aria-invalid={phoneError ? true : undefined}
            aria-describedby={phoneError ? `${id}-phone-error` : undefined}
            onChange={() => phoneError && setPhoneError("")}
            className={fieldTone}
          />
          {phoneError ? (
            <p id={`${id}-phone-error`} className="text-sm text-copper">
              {phoneError}
            </p>
          ) : null}
        </div>
      </div>

      <div className="grid content-start gap-1.5">
        <label htmlFor={`${id}-email`} className="text-sm font-semibold text-ink">
          Email <span className="font-normal text-muted">(optional)</span>
        </label>
        <input id={`${id}-email`} name="email" type="email" maxLength={150} autoComplete="email" className={fieldTone} />
      </div>

      <div className="grid content-start gap-1.5">
        <label htmlFor={`${id}-project`} className="text-sm font-semibold text-ink">
          Interested in
        </label>
        <select id={`${id}-project`} name="project" defaultValue={defaultValue} className={cx(fieldTone, "appearance-none bg-[length:1.1rem] bg-[right_1rem_center] bg-no-repeat pr-10")} style={{ backgroundImage: "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='%234a5728' stroke-width='2' stroke-linecap='round'%3E%3Cpath d='m6 9 6 6 6-6'/%3E%3C/svg%3E\")" }}>
          <option value="">General enquiry</option>
          {options.map((o) => (
            <option key={o.value} value={o.value}>
              {o.label}
            </option>
          ))}
        </select>
      </div>

      <div className="grid content-start gap-1.5">
        <label htmlFor={`${id}-message`} className="text-sm font-semibold text-ink">
          Message <span className="font-normal text-muted">(optional)</span>
        </label>
        <textarea
          id={`${id}-message`}
          name="message"
          rows={3}
          maxLength={2000}
          placeholder="Preferred configuration, budget or a good time to call"
          className={cx(fieldTone, "resize-y")}
        />
      </div>

      {status === "error" && error ? (
        <p role="alert" className="rounded-2xl bg-peach-soft px-4 py-3 text-sm text-ink">
          {error}
        </p>
      ) : null}

      <button type="submit" disabled={status === "submitting"} className={buttonClass("primary", "mt-1 w-full sm:w-auto sm:justify-self-start")}>
        {status === "submitting" ? "Sending enquiry…" : "Send enquiry"}
        {status === "submitting" ? null : <ArrowRight className="size-4.5" />}
      </button>

      <p className="text-xs leading-relaxed text-muted">
        {copy.enquiry.consent} This site is protected by reCAPTCHA and the Google{" "}
        <a className="underline underline-offset-2 hover:text-olive" href="https://policies.google.com/privacy" target="_blank" rel="noopener noreferrer">
          Privacy Policy
        </a>{" "}
        and{" "}
        <a className="underline underline-offset-2 hover:text-olive" href="https://policies.google.com/terms" target="_blank" rel="noopener noreferrer">
          Terms of Service
        </a>{" "}
        apply.
      </p>
    </form>
  );
}
