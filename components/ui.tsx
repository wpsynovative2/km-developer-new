import type { ReactNode } from "react";

export function cx(...parts: Array<string | false | null | undefined>) {
  return parts.filter(Boolean).join(" ");
}

export function Container({ children, className }: { children: ReactNode; className?: string }) {
  return <div className={cx("mx-auto w-full max-w-7xl px-5 sm:px-8", className)}>{children}</div>;
}

/** Hand-written lead-in above a heading, echoing the logo's "Creating Lifestyle". */
export function Eyebrow({ children, className, tone = "copper" }: { children: ReactNode; className?: string; tone?: "copper" | "peach" }) {
  return (
    <p
      className={cx(
        "font-script text-[1.65rem] leading-none font-semibold",
        tone === "copper" ? "text-copper" : "text-peach",
        className,
      )}
    >
      {children}
    </p>
  );
}

export function SectionHeading({
  eyebrow,
  title,
  text,
  align = "left",
  className,
  id,
}: {
  eyebrow?: ReactNode;
  title: ReactNode;
  text?: ReactNode;
  align?: "left" | "center";
  className?: string;
  id?: string;
}) {
  return (
    <div className={cx(align === "center" && "mx-auto text-center", "max-w-2xl", className)}>
      {eyebrow ? <Eyebrow>{eyebrow}</Eyebrow> : null}
      <h2 id={id} className="mt-3 text-[2.15rem] text-ink sm:text-5xl">
        {title}
      </h2>
      {text ? <p className={cx("mt-5 text-muted", align === "center" && "mx-auto max-w-xl")}>{text}</p> : null}
    </div>
  );
}

type ButtonVariant = "primary" | "outline" | "light" | "ghost-light";

const variants: Record<ButtonVariant, string> = {
  primary: "bg-olive text-cream shadow-[0_10px_24px_-12px_rgb(47_58_28/0.7)] hover:bg-olive-dark",
  outline: "border border-olive/30 bg-paper/60 text-olive hover:border-olive hover:bg-paper",
  light: "bg-cream text-olive-deep hover:bg-paper",
  "ghost-light": "border border-cream/35 text-cream hover:border-cream hover:bg-cream/10",
};

export function buttonClass(variant: ButtonVariant = "primary", className?: string) {
  return cx(
    "inline-flex min-h-12 items-center justify-center gap-2.5 rounded-full px-6 text-[0.95rem] font-semibold transition-colors duration-200 disabled:cursor-not-allowed disabled:opacity-60",
    variants[variant],
    className,
  );
}
