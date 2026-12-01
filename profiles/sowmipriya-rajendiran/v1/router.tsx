/**
 * Tiny hash router for the profile's own pages (#/work, #/about, #/contact).
 * The site router gives each profile a single path, so the pages live in the
 * hash. Navigating plays a curtain: it rises to cover the screen showing the
 * next page's name, the page swaps underneath, then the curtain lifts away.
 */
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import {
  type AnchorHTMLAttributes,
  createContext,
  type MouseEvent,
  type ReactNode,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
} from "react";

export type Route = "home" | "work" | "about" | "contact";

export const ROUTES: { route: Route; label: string; href: string }[] = [
  { route: "home", label: "Home", href: "#/" },
  { route: "work", label: "Work", href: "#/work" },
  { route: "about", label: "About", href: "#/about" },
  { route: "contact", label: "Contact", href: "#/contact" },
];

function parse(hash: string): Route {
  const name = hash.replace(/^#\/?/, "").split(/[/?]/)[0];
  return name === "work" || name === "about" || name === "contact" ? name : "home";
}

const hrefFor = (route: Route) => ROUTES.find((r) => r.route === route)?.href ?? "#/";
const labelFor = (route: Route) => ROUTES.find((r) => r.route === route)?.label ?? "Home";

type Ctx = { route: Route; navigate: (to: Route) => void };
const RouterContext = createContext<Ctx>({ route: "home", navigate: () => undefined });

export const useRoute = () => useContext(RouterContext);

export function RouterProvider({ children }: { children: (route: Route) => ReactNode }) {
  const reduce = useReducedMotion();
  const [route, setRoute] = useState<Route>(() => parse(window.location.hash));
  const [curtain, setCurtain] = useState<Route | null>(null);

  // Back / forward buttons and manual hash edits.
  useEffect(() => {
    const onHash = () => {
      setRoute(parse(window.location.hash));
      window.scrollTo(0, 0);
    };
    window.addEventListener("hashchange", onHash);
    return () => window.removeEventListener("hashchange", onHash);
  }, []);

  const swap = useCallback((to: Route) => {
    if (window.location.hash !== hrefFor(to)) {
      window.history.pushState(null, "", hrefFor(to));
    }
    setRoute(to);
    window.scrollTo(0, 0);
  }, []);

  const navigate = useCallback(
    (to: Route) => {
      if (to === route) {
        window.scrollTo({ top: 0, behavior: "smooth" });
        return;
      }
      if (reduce) {
        swap(to);
        return;
      }
      setCurtain(to);
    },
    [route, reduce, swap]
  );

  const value = useMemo(() => ({ route, navigate }), [route, navigate]);

  return (
    <RouterContext.Provider value={value}>
      {children(route)}
      <AnimatePresence>
        {curtain && (
          <motion.div
            key="curtain"
            className="fixed inset-0 z-[90] grid place-items-center bg-[#141517] text-white"
            initial={{ y: "100%", borderTopLeftRadius: "50% 18%", borderTopRightRadius: "50% 18%" }}
            animate={{ y: "0%", borderTopLeftRadius: "0% 0%", borderTopRightRadius: "0% 0%" }}
            exit={{
              y: "-100%",
              borderBottomLeftRadius: "50% 18%",
              borderBottomRightRadius: "50% 18%",
            }}
            transition={{ duration: 0.75, ease: [0.76, 0, 0.24, 1] }}
            onAnimationComplete={(def) => {
              // Once fully covering the screen, swap the page and lift the curtain.
              if (typeof def === "object" && def && "y" in def && def.y === "0%") {
                swap(curtain);
                window.setTimeout(() => setCurtain(null), 220);
              }
            }}
            aria-hidden="true"
          >
            <motion.p
              className="flex items-center gap-4 text-4xl tracking-[-0.03em] md:text-6xl"
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.25 }}
            >
              <span className="h-3 w-3 rounded-full bg-white" />
              {labelFor(curtain)}
            </motion.p>
          </motion.div>
        )}
      </AnimatePresence>
    </RouterContext.Provider>
  );
}

/** Anchor that routes inside the profile (keeps a real href for new tabs). */
export function PageLink({
  to,
  children,
  onClick,
  ...rest
}: { to: Route; children: ReactNode } & Omit<AnchorHTMLAttributes<HTMLAnchorElement>, "href">) {
  const { navigate } = useRoute();
  const handle = (e: MouseEvent<HTMLAnchorElement>) => {
    onClick?.(e);
    if (e.defaultPrevented || e.metaKey || e.ctrlKey || e.shiftKey || e.button !== 0) {
      return;
    }
    e.preventDefault();
    navigate(to);
  };
  return (
    <a href={hrefFor(to)} onClick={handle} {...rest}>
      {children}
    </a>
  );
}
