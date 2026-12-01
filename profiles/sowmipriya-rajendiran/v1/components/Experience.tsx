import { motion, useReducedMotion, useScroll, useSpring } from "motion/react";
import { useRef } from "react";

import { EXPERIENCE } from "../data/content";
import { Eyebrow, Reveal } from "./ui";

/** A gently wandering vertical path, 1000 units tall. */
const WAVE = (() => {
  let d = "M20 0";
  const segments = 10;
  for (let i = 0; i < segments; i++) {
    const y0 = (i * 1000) / segments;
    const y1 = ((i + 1) * 1000) / segments;
    const dx = i % 2 === 0 ? 9 : -9;
    d += ` C${20 + dx} ${y0 + 30}, ${20 + dx} ${y1 - 30}, 20 ${y1}`;
  }
  return d;
})();

export function Experience() {
  const trackRef = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: trackRef,
    offset: ["start 75%", "end 60%"],
  });
  const progress = useSpring(scrollYProgress, { stiffness: 90, damping: 24 });

  return (
    <section
      id="experience"
      className="relative scroll-mt-20 overflow-hidden px-5 py-28 md:px-10 lg:py-36"
    >
      <div className="mx-auto max-w-6xl">
        <Reveal className="text-center">
          <Eyebrow center>02 — Experience</Eyebrow>
          <h2 className="sr-heading mt-4 text-4xl font-medium md:text-5xl">
            Where I've <span className="sr-serif italic">built</span>
          </h2>
          <p className="mx-auto mt-4 max-w-lg text-(--sr-muted)">
            From crawlers and pricing engines to production NLP and a product of my own.
          </p>
        </Reveal>

        <div ref={trackRef} className="relative mt-20">
          <svg
            className="absolute top-0 left-2 h-full w-10 md:left-1/2 md:-translate-x-1/2"
            viewBox="0 0 40 1000"
            preserveAspectRatio="none"
            aria-hidden="true"
          >
            <path
              d={WAVE}
              fill="none"
              stroke="var(--sr-line)"
              strokeWidth="2"
              vectorEffect="non-scaling-stroke"
            />
            <motion.path
              d={WAVE}
              fill="none"
              stroke="var(--sr-gold-fill)"
              strokeWidth="2.5"
              vectorEffect="non-scaling-stroke"
              style={{
                pathLength: reduce ? 1 : progress,
                filter: "drop-shadow(0 0 6px rgba(208,140,20,0.45))",
              }}
            />
          </svg>

          <ol className="space-y-14 md:space-y-20">
            {EXPERIENCE.map((job, i) => {
              const left = i % 2 === 0;
              return (
                <li key={job.id} className="relative grid pl-12 md:grid-cols-2 md:gap-20 md:pl-0">
                  <span
                    className="absolute top-8 left-[28px] z-10 h-3.5 w-3.5 -translate-x-1/2 rounded-full border-[3px] border-(--sr-bg) bg-(--sr-gold-fill) md:left-1/2"
                    aria-hidden="true"
                  />
                  <Reveal y={32} className={left ? "md:col-start-1" : "md:col-start-2"}>
                    <article className="group rounded-2xl border border-(--sr-line) bg-(--sr-surface) p-7 shadow-(--sr-shadow) transition-transform duration-500 hover:-translate-y-1">
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <p className="sr-mono text-[10px] text-(--sr-gold)">
                          {String(i + 1).padStart(2, "0")} · {job.period}
                        </p>
                        <p className="text-xs text-(--sr-muted)">{job.location}</p>
                      </div>
                      <h3 className="sr-heading mt-3 text-xl font-medium md:text-2xl">
                        {job.title}
                      </h3>
                      <p className="mt-1 text-sm font-medium text-(--sr-blue)">{job.company}</p>
                      {job.note && (
                        <p className="mt-1 text-xs text-(--sr-muted) italic">{job.note}</p>
                      )}
                      <ul className="mt-5 space-y-2.5">
                        {job.points.map((point) => (
                          <li
                            key={point.slice(0, 32)}
                            className="flex gap-3 text-sm leading-relaxed text-(--sr-muted)"
                          >
                            <span
                              className="mt-2 h-1 w-3 shrink-0 rounded-full bg-(--sr-gold-fill)"
                              aria-hidden="true"
                            />
                            {point}
                          </li>
                        ))}
                      </ul>
                    </article>
                  </Reveal>
                </li>
              );
            })}
          </ol>
        </div>
      </div>
    </section>
  );
}
