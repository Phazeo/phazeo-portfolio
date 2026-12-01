import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { useEffect, useState } from "react";

import { GREETINGS } from "../data/content";

const SEEN_KEY = "sr-preloader-seen";

function seen(): boolean {
  try {
    return window.sessionStorage.getItem(SEEN_KEY) === "1";
  } catch {
    return false;
  }
}

/**
 * Opening screen: "Hello" in several languages flicks past, then the dark
 * panel lifts away with a curved edge. Once per browser session; skipped for
 * reduced-motion visitors.
 */
export function Preloader() {
  const reduce = useReducedMotion();
  const [visible, setVisible] = useState(() => !reduce && !seen());
  const [index, setIndex] = useState(0);

  useEffect(() => {
    if (!visible) {
      document.documentElement.style.overflow = "";
      return;
    }
    document.documentElement.style.overflow = "hidden";
    if (index === GREETINGS.length - 1) {
      const done = window.setTimeout(() => {
        try {
          window.sessionStorage.setItem(SEEN_KEY, "1");
        } catch {
          // Without storage it simply plays again next visit.
        }
        setVisible(false);
      }, 700);
      return () => window.clearTimeout(done);
    }
    // First word lingers, the rest flick past.
    const next = window.setTimeout(() => setIndex((i) => i + 1), index === 0 ? 900 : 160);
    return () => window.clearTimeout(next);
  }, [visible, index]);

  useEffect(
    () => () => {
      document.documentElement.style.overflow = "";
    },
    []
  );

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          className="fixed inset-0 z-[100] grid place-items-center bg-[#141517] text-white"
          exit={{
            y: "-100%",
            borderBottomLeftRadius: "50% 20%",
            borderBottomRightRadius: "50% 20%",
          }}
          transition={{ duration: 0.9, ease: [0.76, 0, 0.24, 1] }}
          aria-hidden="true"
        >
          <motion.p
            className="flex items-center gap-4 text-4xl tracking-[-0.03em] md:text-6xl"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <span className="h-3 w-3 rounded-full bg-white" />
            {GREETINGS[index]}
          </motion.p>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
