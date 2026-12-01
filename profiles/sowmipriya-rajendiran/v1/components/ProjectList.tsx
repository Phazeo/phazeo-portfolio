import { AnimatePresence, motion } from "motion/react";
import { useState } from "react";

import type { Project } from "../data/content";
import { EASE } from "./ui";

const TINTS: Record<Project["category"], [string, string]> = {
  ai: ["#455ce9", "#8fa0ff"],
  fullstack: ["#1c1d20", "#5b5f6b"],
  data: ["#2f7a5a", "#7cc3a0"],
};

/**
 * Table-style project list. Hovering a row gently fades the others; clicking
 * a row opens its details inline.
 */
export function ProjectList({
  projects,
  columns = "full",
}: {
  projects: Project[];
  columns?: "full" | "compact";
}) {
  const [hoverId, setHoverId] = useState<string | null>(null);
  const [openId, setOpenId] = useState<string | null>(null);

  const grid =
    columns === "full" ? "md:grid-cols-[1.6fr_1fr_1.2fr_80px]" : "md:grid-cols-[1.6fr_1fr]";

  return (
    <div onPointerLeave={() => setHoverId(null)}>
      {columns === "full" && (
        <div
          className={`sr-label hidden gap-8 px-4 pb-6 text-(--sr-faint) md:grid md:px-14 ${grid}`}
        >
          <span>Project</span>
          <span>Company</span>
          <span>Stack</span>
          <span className="text-right">Year</span>
        </div>
      )}
      <ul className="border-t border-(--sr-line)">
        <AnimatePresence mode="popLayout" initial={false}>
          {projects.map((project, i) => {
            const open = openId === project.id;
            const dimmed = hoverId !== null && hoverId !== project.id;
            return (
              <motion.li
                key={project.id}
                layout
                initial={{ opacity: 0, y: 24 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.5, ease: EASE, delay: i * 0.04 }}
                onPointerEnter={(e) => e.pointerType === "mouse" && setHoverId(project.id)}
                className="border-b border-(--sr-line)"
              >
                <button
                  type="button"
                  onClick={() => setOpenId(open ? null : project.id)}
                  aria-expanded={open}
                  className={`grid w-full gap-2 px-4 py-9 text-left transition-[opacity,padding] duration-500 md:items-center md:gap-8 md:px-14 md:py-12 md:hover:px-10 ${grid} ${
                    dimmed ? "md:opacity-30" : ""
                  }`}
                >
                  <span className="text-3xl tracking-[-0.03em] md:text-5xl">{project.title}</span>
                  {columns === "full" ? (
                    <>
                      <span className="text-sm text-(--sr-muted) md:text-base md:text-(--sr-ink)">
                        {project.context} · {project.place}
                      </span>
                      <span className="hidden text-(--sr-ink) md:block">
                        {project.tags.slice(0, 3).join(" & ")}
                      </span>
                      <span className="hidden text-right md:block">{project.year}</span>
                    </>
                  ) : (
                    <span className="text-sm text-(--sr-muted) md:text-right md:text-base md:text-(--sr-ink)">
                      {project.tags.slice(0, 2).join(" & ")}
                    </span>
                  )}
                </button>
                <AnimatePresence initial={false}>
                  {open && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.5, ease: EASE }}
                      className="overflow-hidden"
                    >
                      <div className="grid gap-6 px-4 pb-10 md:grid-cols-[1.6fr_1fr] md:gap-8 md:px-14">
                        <div>
                          <p className="max-w-xl leading-relaxed text-(--sr-muted)">
                            {project.description}
                          </p>
                          <p className="mt-4 text-sm font-medium">→ {project.impact}</p>
                        </div>
                        <div className="flex flex-wrap content-start gap-2">
                          {project.tags.map((tag) => (
                            <span
                              key={tag}
                              className="rounded-full border border-(--sr-line) px-3 py-1 text-xs"
                            >
                              {tag}
                            </span>
                          ))}
                        </div>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.li>
            );
          })}
        </AnimatePresence>
      </ul>
    </div>
  );
}

/** Abstract cover so every project has a distinct visual without screenshots. */
export function ProjectCover({ project }: { project: Project }) {
  const [a, b] = TINTS[project.category];
  let h = 0;
  for (const ch of project.id) {
    h = (h * 31 + ch.charCodeAt(0)) >>> 0;
  }
  const bars = Array.from({ length: 12 }, (_, i) => {
    h = (h * 1103515245 + 12345) >>> 0;
    return { i, v: 25 + (h % 60) };
  });
  return (
    <div className="grid h-full w-full place-items-center p-8" style={{ background: a }}>
      <div className="w-full rounded-md bg-white/95 p-4 shadow-xl">
        <div className="mb-3 flex gap-1">
          <span className="h-1.5 w-1.5 rounded-full bg-black/20" />
          <span className="h-1.5 w-1.5 rounded-full bg-black/20" />
          <span className="h-1.5 w-1.5 rounded-full bg-black/20" />
        </div>
        <p className="text-sm font-medium text-[#1c1d20]">{project.title}</p>
        <div className="mt-3 flex h-24 items-end gap-1.5">
          {bars.map((bar) => (
            <span
              key={bar.i}
              className="flex-1 rounded-sm"
              style={{ height: `${bar.v}%`, background: bar.i % 3 === 0 ? a : b, opacity: 0.85 }}
            />
          ))}
        </div>
      </div>
    </div>
  );
}
