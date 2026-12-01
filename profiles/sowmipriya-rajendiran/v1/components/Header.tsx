import { AnimatePresence, motion } from "motion/react";
import { useEffect, useState } from "react";

import { PROFILE } from "../data/content";
import { PageLink, ROUTES, type Route, useRoute } from "../router";
import { EASE, Magnetic } from "./ui";

const NAV = ROUTES.filter((r) => r.route !== "home");

/**
 * Top bar with the signature and three links. Once the visitor scrolls, a
 * round menu button appears at the top right and opens a side panel.
 * `tone` switches the bar to white text over dark or photo backgrounds.
 */
export function Header({ tone }: { tone: "light" | "dark" }) {
  const { route } = useRoute();
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 140);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Close the panel whenever the page changes.
  // biome-ignore lint/correctness/useExhaustiveDependencies: route is the trigger
  useEffect(() => setOpen(false), [route]);

  const text = tone === "dark" ? "text-white" : "text-(--sr-ink)";

  return (
    <>
      <header
        className={`absolute inset-x-0 top-0 z-30 flex items-center justify-between px-5 py-6 md:px-10 md:py-8 ${text}`}
      >
        <PageLink to="home" className="group flex items-center gap-1 text-[15px]">
          <span className="inline-block transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:rotate-[360deg]">
            ©
          </span>
          <span className="relative flex overflow-hidden">
            <span className="transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:-translate-x-[110%]">
              Code by {PROFILE.firstName}
            </span>
            <span className="absolute left-0 translate-x-[110%] whitespace-nowrap transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:translate-x-0">
              {PROFILE.firstName} {PROFILE.lastName}
            </span>
          </span>
        </PageLink>

        <nav aria-label="Main" className="hidden md:block">
          <ul className="flex items-center gap-2 text-[15px]">
            {NAV.map((item) => (
              <li key={item.route}>
                <Magnetic strength={0.4}>
                  <PageLink
                    to={item.route}
                    aria-current={route === item.route ? "page" : undefined}
                    className="group relative block px-4 py-2"
                  >
                    {item.label}
                    <span
                      className={`absolute bottom-0 left-1/2 h-1.5 w-1.5 -translate-x-1/2 rounded-full bg-current transition-transform duration-300 ${
                        route === item.route ? "scale-100" : "scale-0 group-hover:scale-100"
                      }`}
                    />
                  </PageLink>
                </Magnetic>
              </li>
            ))}
          </ul>
        </nav>

        <button
          type="button"
          onClick={() => setOpen(true)}
          className="text-[15px] md:hidden"
          aria-haspopup="dialog"
        >
          • Menu
        </button>
      </header>

      {/* Floating round menu button, shown after scrolling or while open. */}
      <AnimatePresence>
        {(scrolled || open) && (
          <motion.div
            className="fixed top-5 right-5 z-[70] md:top-7 md:right-8"
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            exit={{ scale: 0 }}
            transition={{ duration: 0.4, ease: EASE }}
          >
            <Magnetic strength={0.4}>
              <button
                type="button"
                onClick={() => setOpen((v) => !v)}
                aria-expanded={open}
                aria-controls="sr-menu-panel"
                aria-label={open ? "Close menu" : "Open menu"}
                className={`group relative grid h-16 w-16 place-items-center overflow-hidden rounded-full shadow-[0_10px_30px_-10px_rgba(0,0,0,0.5)] transition-colors md:h-20 md:w-20 ${
                  open ? "bg-(--sr-blue)" : "bg-(--sr-dark)"
                }`}
              >
                <span
                  aria-hidden="true"
                  className="absolute inset-x-0 top-full h-[150%] rounded-[50%] bg-(--sr-blue) transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:-translate-y-[85%]"
                />
                <span className="relative block h-3 w-6">
                  <span
                    className={`absolute left-0 h-px w-6 bg-white transition-all duration-300 ${open ? "top-1.5 rotate-45" : "top-0"}`}
                  />
                  <span
                    className={`absolute left-0 h-px w-6 bg-white transition-all duration-300 ${open ? "top-1.5 -rotate-45" : "top-3"}`}
                  />
                </span>
              </button>
            </Magnetic>
          </motion.div>
        )}
      </AnimatePresence>

      <MenuPanel open={open} onClose={() => setOpen(false)} route={route} />
    </>
  );
}

function MenuPanel({ open, onClose, route }: { open: boolean; onClose: () => void; route: Route }) {
  useEffect(() => {
    if (!open) {
      return;
    }
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open, onClose]);

  return (
    <AnimatePresence>
      {open && (
        <>
          <motion.button
            type="button"
            aria-label="Close menu"
            className="fixed inset-0 z-[60] cursor-default bg-black/30"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
          />
          <motion.div
            id="sr-menu-panel"
            role="dialog"
            aria-modal="true"
            aria-label="Menu"
            className="fixed top-0 right-0 bottom-0 z-[65] flex w-full max-w-md flex-col justify-between bg-(--sr-dark) px-10 pt-32 pb-12 text-white md:px-16"
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ duration: 0.8, ease: [0.76, 0, 0.24, 1] }}
          >
            <div>
              <p className="sr-label border-b border-white/15 pb-6 text-white/50">Navigation</p>
              <ul className="mt-8 space-y-2">
                {ROUTES.map((item, i) => (
                  <motion.li
                    key={item.route}
                    initial={{ x: 80 }}
                    animate={{ x: 0 }}
                    transition={{ duration: 0.8, ease: [0.76, 0, 0.24, 1], delay: 0.05 * i }}
                  >
                    <PageLink
                      to={item.route}
                      onClick={onClose}
                      className="group flex items-center gap-4 text-5xl tracking-[-0.03em] md:text-6xl"
                    >
                      <span
                        className={`h-2.5 w-2.5 rounded-full bg-white transition-transform duration-300 ${
                          route === item.route ? "scale-100" : "scale-0 group-hover:scale-100"
                        }`}
                      />
                      {item.label}
                    </PageLink>
                  </motion.li>
                ))}
              </ul>
            </div>
            <div>
              <p className="sr-label mb-4 text-white/50">Socials</p>
              <div className="flex gap-6 text-sm">
                <a
                  href={PROFILE.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="sr-underline"
                >
                  LinkedIn
                </a>
                <a
                  href={PROFILE.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="sr-underline"
                >
                  GitHub
                </a>
              </div>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
