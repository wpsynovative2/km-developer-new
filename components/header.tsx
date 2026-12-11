"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";
import { EnquireButton } from "@/components/enquiry/enquiry-provider";
import { Close, Menu, Phone } from "@/components/icons";
import { buttonClass, cx } from "@/components/ui";
import { primaryPhone, telHref } from "@/lib/contact";
import { navHref, navItems, type NavId } from "@/lib/nav";


/** Which home-page section sits under the header; null on other pages. */
function useActiveSection() {
  const [active, setActive] = useState<NavId | null>(null);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    let frame = 0;
    const update = () => {
      frame = 0;
      setScrolled(window.scrollY > 12);
      const line = window.innerHeight * 0.35;
      let current: NavId | null = null;
      for (const item of navItems) {
        const el = document.getElementById(item.id);
        // Hidden routes stay in the DOM under Cache Components; skip them.
        if (!el || el.offsetParent === null) continue;
        if (el.getBoundingClientRect().top <= line) current = item.id;
      }
      setActive(current);
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    window.addEventListener("hashchange", onScroll);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      window.removeEventListener("hashchange", onScroll);
    };
  }, []);

  return { active, scrolled };
}

export function Header() {
  const { active, scrolled } = useActiveSection();
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <header
      className={cx(
        "sticky top-0 z-50 transition-[background-color,box-shadow] duration-300",
        scrolled || open ? "bg-cream/92 shadow-[0_1px_0_var(--color-line)] backdrop-blur-md" : "bg-cream/0",
      )}
    >
      <div className="mx-auto flex h-20 w-full max-w-7xl items-center justify-between gap-6 px-5 sm:px-8">
        <Link href="/" className="shrink-0" aria-label="KM Developers home" onClick={() => setOpen(false)}>
          <Image src="/images/logo.png" alt="KM Developers, Creating Lifestyle" width={1070} height={361} className="h-11 w-auto" preload />
        </Link>

        <nav aria-label="Main" className="hidden lg:block">
          <ul className="flex items-center gap-1">
            {navItems.map((item) => {
              const isActive = active === item.id;
              return (
                <li key={item.id}>
                  <Link
                    href={navHref(item.id)}
                    aria-current={isActive ? "location" : undefined}
                    className={cx(
                      "relative flex flex-col items-center px-3.5 py-2 text-[0.95rem] font-medium transition-colors",
                      isActive ? "text-olive" : "text-ink/80 hover:text-olive",
                    )}
                  >
                    {item.label}
                    <span
                      aria-hidden="true"
                      className={cx(
                        "absolute -bottom-0.5 size-1.5 rounded-full bg-olive transition-all duration-300",
                        isActive ? "scale-100 opacity-100" : "scale-0 opacity-0",
                      )}
                    />
                  </Link>
                </li>
              );
            })}
          </ul>
        </nav>

        <div className="flex items-center gap-2">
          <a
            href={telHref()}
            className="hidden items-center gap-2 rounded-full px-3 py-2 text-sm font-semibold text-olive transition-colors hover:bg-olive-soft xl:inline-flex"
          >
            <Phone className="size-4" />
            {primaryPhone}
          </a>
          <EnquireButton source="Header" className={buttonClass("primary", "hidden min-h-11 px-5 sm:inline-flex")}>
            Enquire now
          </EnquireButton>
          <button
            type="button"
            className="grid size-11 place-items-center rounded-full text-ink transition-colors hover:bg-sand lg:hidden"
            aria-expanded={open}
            aria-controls="mobile-nav"
            aria-label={open ? "Close menu" : "Open menu"}
            onClick={() => setOpen((v) => !v)}
          >
            {open ? <Close className="size-6" /> : <Menu className="size-6" />}
          </button>
        </div>
      </div>

      <nav
        id="mobile-nav"
        aria-label="Main"
        hidden={!open}
        className="border-t border-line bg-cream px-5 pt-2 pb-6 sm:px-8 lg:hidden"
      >
        <ul className="grid">
          {navItems.map((item) => (
            <li key={item.id}>
              <Link
                href={navHref(item.id)}
                onClick={() => setOpen(false)}
                className={cx(
                  "flex items-center justify-between border-b border-line/70 py-3.5 font-serif text-2xl",
                  active === item.id ? "text-olive" : "text-ink",
                )}
              >
                {item.label}
                {active === item.id ? <span className="size-2 rounded-full bg-olive" aria-hidden="true" /> : null}
              </Link>
            </li>
          ))}
        </ul>
        <a href={telHref()} className={buttonClass("outline", "mt-5 w-full")}>
          <Phone className="size-4" />
          Call {primaryPhone}
        </a>
      </nav>
    </header>
  );
}
