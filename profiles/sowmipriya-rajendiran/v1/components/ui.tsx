import { motion, useReducedMotion, useSpring } from "motion/react";
import type { PointerEvent, ReactNode } from "react";

export const EASE = [0.22, 1, 0.36, 1] as const;

/** Fades content up each time it enters the viewport. */
export function Reveal({
  children,
  delay = 0,
  y = 40,
  className,
}: {
  children: ReactNode;
  delay?: number;
  y?: number;
  className?: string;
}) {
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: false, amount: 0.2 }}
      transition={{ duration: 0.9, ease: EASE, delay }}
    >
      {children}
    </motion.div>
  );
}

/** Large heading whose lines rise out of a mask, replaying on every pass. */
export function MaskHeading({
  lines,
  className = "",
  as = "h1",
}: {
  lines: string[];
  className?: string;
  as?: "h1" | "h2";
}) {
  const Tag = as === "h1" ? motion.h1 : motion.h2;
  return (
    <Tag
      className={className}
      initial="hidden"
      whileInView="shown"
      viewport={{ once: false, amount: 0.4 }}
      transition={{ staggerChildren: 0.09 }}
    >
      {lines.map((line) => (
        <span key={line} className="block overflow-hidden pb-[0.1em]">
          <motion.span
            className="block"
            variants={{ hidden: { y: "105%" }, shown: { y: 0 } }}
            transition={{ duration: 0.9, ease: EASE }}
          >
            {line}
          </motion.span>
        </span>
      ))}
    </Tag>
  );
}

/**
 * Wraps a control so it leans toward the cursor and springs back.
 * Mouse only; touch and reduced-motion visitors get a still button.
 */
export function Magnetic({
  children,
  strength = 0.35,
  className = "inline-block",
}: {
  children: ReactNode;
  strength?: number;
  className?: string;
}) {
  const reduce = useReducedMotion();
  const x = useSpring(0, { stiffness: 200, damping: 14, mass: 0.3 });
  const y = useSpring(0, { stiffness: 200, damping: 14, mass: 0.3 });
  const onMove = (e: PointerEvent<HTMLSpanElement>) => {
    if (reduce || e.pointerType !== "mouse") {
      return;
    }
    const r = e.currentTarget.getBoundingClientRect();
    x.set((e.clientX - (r.left + r.width / 2)) * strength);
    y.set((e.clientY - (r.top + r.height / 2)) * strength);
  };
  const reset = () => {
    x.set(0);
    y.set(0);
  };
  return (
    <motion.span
      className={className}
      style={{ x, y }}
      onPointerMove={onMove}
      onPointerLeave={reset}
    >
      {children}
    </motion.span>
  );
}

/**
 * Pill or circle whose fill rises from the bottom on hover. `as` lets the
 * same look wrap a button, a link, or a router link (via children render).
 */
export function FillPill({
  children,
  tone = "light",
  className = "",
}: {
  children: ReactNode;
  tone?: "light" | "dark" | "blue";
  className?: string;
}) {
  const base =
    tone === "blue"
      ? "bg-(--sr-blue) text-white"
      : tone === "dark"
        ? "border border-white/20 text-white"
        : "border border-(--sr-line) text-(--sr-ink)";
  const fill =
    tone === "blue"
      ? "bg-(--sr-blue-hover)"
      : tone === "dark"
        ? "bg-(--sr-blue)"
        : "bg-(--sr-blue)";
  const hoverText = tone === "light" ? "group-hover:text-white" : "";
  return (
    <span
      className={`group relative inline-flex items-center justify-center overflow-hidden ${base} ${className}`}
    >
      <span
        aria-hidden="true"
        className={`absolute inset-x-0 top-full h-[150%] rounded-[50%] ${fill} transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:-translate-y-[85%]`}
      />
      <span className={`relative transition-colors duration-300 ${hoverText}`}>{children}</span>
    </span>
  );
}

export function ArrowDownRight({ className = "h-5 w-5" }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path
        d="M6 6l12 12M18 8v10H8"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function ArrowRight({ className = "h-5 w-5" }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path
        d="M4 12h16M14 6l6 6-6 6"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function GlobeIcon({ className = "h-7 w-7" }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <circle cx="12" cy="12" r="9" stroke="currentColor" strokeWidth="1.3" />
      <path
        d="M3 12h18M12 3c2.5 2.6 3.8 5.6 3.8 9s-1.3 6.4-3.8 9M12 3c-2.5 2.6-3.8 5.6-3.8 9s1.3 6.4 3.8 9M5 7h14M5 17h14"
        stroke="currentColor"
        strokeWidth="1.3"
      />
    </svg>
  );
}
