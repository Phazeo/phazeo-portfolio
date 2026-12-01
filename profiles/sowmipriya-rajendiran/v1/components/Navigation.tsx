import { AnimatePresence, motion } from "motion/react";
import { useEffect, useState } from "react";

import { NAV_ITEMS, PROFILE } from "../data/content";

export type ColorMode = "light" | "dark";

export function Navigation({ mode, onToggle }: { mode: ColorMode; onToggle: () => void }) {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState("");

  useEffect(() => {
    let frame = 0;
    const ids = NAV_ITEMS.map((item) => item.href.slice(1));
    const onScroll = () => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        setScrolled(window.scrollY > 24);
        const current = ids.find((id) => {
          const rect = document.getElementById(id)?.getBoundingClientRect();
          return rect ? rect.top <= 120 && rect.bottom >= 120 : false;
        });
        setActive(current ?? "");
      });
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", onScroll);
    };
  }, []);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-40 transition-all duration-500 ${
        scrolled || open
          ? "border-b border-(--sr-line) bg-(--sr-bg)/85 backdrop-blur-xl"
          : "border-b border-transparent"
      }`}
    >
      <nav
        aria-label="Main"
        className="mx-auto flex max-w-7xl items-center justify-between px-5 py-4 md:px-10"
      >
        <a href="#hero" className="sr-heading text-lg font-semibold tracking-tight">
          {PROFILE.firstName}
          <span className="text-(--sr-gold-fill)"> . </span>
          <span className="text-(--sr-muted)">{PROFILE.lastName}</span>
        </a>

        <ul className="hidden items-center gap-8 lg:flex">
          {NAV_ITEMS.map((item) => {
            const isActive = active === item.href.slice(1);
            return (
              <li key={item.href}>
                <a
                  href={item.href}
                  aria-current={isActive ? "true" : undefined}
                  className={`relative text-sm transition-colors hover:text-(--sr-ink) ${
                    isActive ? "text-(--sr-ink)" : "text-(--sr-muted)"
                  }`}
                >
                  {item.label}
                  {isActive && (
                    <motion.span
                      layoutId="sr-nav-dot"
                      className="absolute -bottom-2 left-1/2 h-1 w-1 -translate-x-1/2 rounded-full bg-(--sr-gold-fill)"
                    />
                  )}
                </a>
              </li>
            );
          })}
        </ul>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={onToggle}
            aria-label={mode === "dark" ? "Switch to light mode" : "Switch to dark mode"}
            className="grid h-10 w-10 place-items-center rounded-full border border-(--sr-line) text-(--sr-ink) transition-colors hover:border-(--sr-gold-fill)"
          >
            {mode === "dark" ? <SunIcon /> : <MoonIcon />}
          </button>
          <a
            href="#contact"
            className="hidden rounded-full bg-(--sr-ink) px-5 py-2.5 text-sm font-medium text-(--sr-bg) transition-transform hover:-translate-y-0.5 sm:inline-block"
          >
            Let's talk
          </a>
          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            aria-expanded={open}
            aria-controls="sr-mobile-menu"
            aria-label="Toggle menu"
            className="grid h-10 w-10 place-items-center rounded-full border border-(--sr-line) lg:hidden"
          >
            <span className="relative block h-3 w-4">
              <span
                className={`absolute left-0 h-px w-4 bg-current transition-all ${open ? "top-1.5 rotate-45" : "top-0"}`}
              />
              <span
                className={`absolute left-0 h-px w-4 bg-current transition-all ${open ? "top-1.5 -rotate-45" : "top-3"}`}
              />
            </span>
          </button>
        </div>
      </nav>

      <AnimatePresence>
        {open && (
          <motion.ul
            id="sr-mobile-menu"
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            className="overflow-hidden px-5 lg:hidden"
          >
            {NAV_ITEMS.map((item) => (
              <li key={item.href} className="border-t border-(--sr-line)">
                <a
                  href={item.href}
                  onClick={() => setOpen(false)}
                  className="sr-heading block py-4 text-2xl"
                >
                  {item.label}
                </a>
              </li>
            ))}
          </motion.ul>
        )}
      </AnimatePresence>
    </header>
  );
}

function SunIcon() {
  return (
    <svg className="h-4 w-4" viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <circle cx="12" cy="12" r="4" stroke="currentColor" strokeWidth="1.8" />
      <path
        d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
      />
    </svg>
  );
}

function MoonIcon() {
  return (
    <svg className="h-4 w-4" viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path
        d="M20 14.5A8 8 0 0 1 9.5 4a8 8 0 1 0 10.5 10.5Z"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinejoin="round"
      />
    </svg>
  );
}
