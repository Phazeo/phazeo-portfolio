import { AnimatePresence, motion } from "motion/react";
import { useState } from "react";

import { PROJECT_TABS, PROJECTS, type ProjectCategory } from "../data/content";
import { EASE, Eyebrow, Reveal, Tag } from "./ui";

export function Projects() {
  const [tab, setTab] = useState<ProjectCategory>("ai");
  const visible = PROJECTS.filter((p) => p.category === tab);
  const [activeId, setActiveId] = useState(visible[0]?.id ?? "");
  const active = visible.find((p) => p.id === activeId) ?? visible[0];

  const selectTab = (next: ProjectCategory) => {
    setTab(next);
    setActiveId(PROJECTS.find((p) => p.category === next)?.id ?? "");
  };

  return (
    <section id="projects" className="relative scroll-mt-20 px-5 py-28 md:px-10 lg:py-36">
      <div className="mx-auto max-w-7xl">
        <Reveal className="flex flex-col gap-8 md:flex-row md:items-end md:justify-between">
          <div>
            <Eyebrow>04 — Selected work</Eyebrow>
            <h2 className="sr-heading mt-4 text-3xl font-medium md:text-5xl">
              Three ways I make software think
            </h2>
          </div>
          <div role="tablist" aria-label="Project categories" className="flex flex-wrap gap-2">
            {PROJECT_TABS.map((t) => (
              <button
                key={t.id}
                type="button"
                role="tab"
                aria-selected={tab === t.id}
                onClick={() => selectTab(t.id)}
                className={`rounded-full border px-5 py-2 text-sm transition-colors ${
                  tab === t.id
                    ? "border-(--sr-gold-fill) bg-(--sr-gold-fill) font-semibold text-[#14161f]"
                    : "border-(--sr-line) hover:border-(--sr-ink)"
                }`}
              >
                {t.label}
              </button>
            ))}
          </div>
        </Reveal>

        <div className="mt-16 grid gap-12 lg:grid-cols-[1.3fr_1fr]">
          <ul role="tabpanel" aria-label={`${tab} projects`}>
            <AnimatePresence mode="popLayout" initial={false}>
              {visible.map((project, i) => {
                const isActive = project.id === active?.id;
                return (
                  <motion.li
                    key={project.id}
                    layout
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: 20 }}
                    transition={{ duration: 0.5, ease: EASE, delay: i * 0.05 }}
                    className="border-b border-(--sr-line)"
                  >
                    <button
                      type="button"
                      onMouseEnter={() => setActiveId(project.id)}
                      onFocus={() => setActiveId(project.id)}
                      onClick={() => setActiveId(project.id)}
                      aria-expanded={isActive}
                      className="w-full py-7 text-left"
                    >
                      <p className="sr-mono text-[10px] text-(--sr-gold)">
                        {String(i + 1).padStart(2, "0")} · {project.context}
                      </p>
                      <h3
                        className={`sr-serif mt-2 text-3xl leading-tight transition-colors duration-300 md:text-[2.6rem] ${
                          isActive ? "text-(--sr-ink)" : "text-(--sr-faint)"
                        }`}
                      >
                        {project.title}
                      </h3>
                      <div className="mt-4 flex flex-wrap gap-2">
                        {project.tags.map((tag) => (
                          <Tag key={tag}>{tag}</Tag>
                        ))}
                      </div>
                    </button>
                    {/* On small screens the detail opens inline under the title. */}
                    <AnimatePresence initial={false}>
                      {isActive && (
                        <motion.div
                          initial={{ height: 0, opacity: 0 }}
                          animate={{ height: "auto", opacity: 1 }}
                          exit={{ height: 0, opacity: 0 }}
                          className="overflow-hidden lg:hidden"
                        >
                          <p className="pb-6 text-sm leading-relaxed text-(--sr-muted)">
                            {project.description}
                          </p>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </motion.li>
                );
              })}
            </AnimatePresence>
          </ul>

          <div className="hidden lg:block">
            <div className="sticky top-28">
              <AnimatePresence mode="wait">
                {active && (
                  <motion.article
                    key={active.id}
                    initial={{ opacity: 0, y: 20, rotate: 2 }}
                    animate={{ opacity: 1, y: 0, rotate: 0 }}
                    exit={{ opacity: 0, y: -12, rotate: -1 }}
                    transition={{ duration: 0.45, ease: EASE }}
                    className="overflow-hidden rounded-3xl border border-(--sr-line) bg-(--sr-surface) shadow-(--sr-shadow)"
                  >
                    <ProjectArt seed={active.id} />
                    <div className="p-8">
                      <p className="sr-mono text-[10px] text-(--sr-muted)">{active.context}</p>
                      <h3 className="sr-heading mt-2 text-2xl font-medium">{active.title}</h3>
                      <p className="mt-4 text-[15px] leading-relaxed text-(--sr-muted)">
                        {active.description}
                      </p>
                      <p className="mt-6 border-l-2 border-(--sr-gold-fill) pl-4 text-sm font-medium">
                        {active.impact}
                      </p>
                    </div>
                  </motion.article>
                )}
              </AnimatePresence>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

/** Deterministic abstract "data" artwork so each project has its own cover. */
function ProjectArt({ seed }: { seed: string }) {
  let h = 0;
  for (const ch of seed) {
    h = (h * 31 + ch.charCodeAt(0)) >>> 0;
  }
  const bars = Array.from({ length: 14 }, (_, i) => {
    h = (h * 1103515245 + 12345) >>> 0;
    return { i, height: 20 + (h % 70) };
  });
  return (
    <div className="relative h-44 overflow-hidden bg-linear-to-br from-(--sr-blue-soft) via-transparent to-(--sr-gold-soft)">
      <svg className="absolute inset-0 h-full w-full" viewBox="0 0 280 120" aria-hidden="true">
        {bars.map((bar) => (
          <motion.rect
            key={bar.i}
            x={14 + bar.i * 18}
            width="10"
            rx="3"
            fill={bar.i % 3 === 0 ? "var(--sr-gold-fill)" : "var(--sr-blue)"}
            opacity={bar.i % 3 === 0 ? 0.85 : 0.35}
            initial={{ y: 110, height: 0 }}
            animate={{ y: 110 - bar.height, height: bar.height }}
            transition={{ duration: 0.7, ease: EASE, delay: bar.i * 0.025 }}
          />
        ))}
      </svg>
    </div>
  );
}
