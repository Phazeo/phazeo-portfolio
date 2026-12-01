import { AnimatePresence, motion } from "motion/react";
import { useState } from "react";

import { Footer } from "../components/Footer";
import { Header } from "../components/Header";
import { ProjectCover, ProjectList } from "../components/ProjectList";
import { EASE, FillPill, Magnetic, MaskHeading, Reveal } from "../components/ui";
import { PROJECT_TABS, PROJECTS, type ProjectCategory } from "../data/content";

type Filter = "all" | ProjectCategory;
type View = "list" | "grid";

export function WorkPage() {
  const [filter, setFilter] = useState<Filter>("all");
  const [view, setView] = useState<View>("list");
  const shown = filter === "all" ? PROJECTS : PROJECTS.filter((p) => p.category === filter);

  return (
    <>
      <Header tone="light" />
      <main className="mx-auto max-w-6xl px-5 pt-40 pb-40 md:px-12 md:pt-52">
        <MaskHeading
          lines={["Building products", "that think"]}
          className="sr-display text-5xl md:text-8xl"
        />

        <Reveal
          delay={0.15}
          className="mt-14 flex flex-wrap items-center justify-between gap-6 md:mt-20"
        >
          <fieldset className="flex flex-wrap gap-3">
            <legend className="sr-only">Filter projects</legend>
            {[{ id: "all" as const, label: "All" }, ...PROJECT_TABS].map((tab) => {
              const count =
                tab.id === "all"
                  ? PROJECTS.length
                  : PROJECTS.filter((p) => p.category === tab.id).length;
              const active = filter === tab.id;
              return (
                <Magnetic key={tab.id} strength={0.3}>
                  <button
                    type="button"
                    onClick={() => setFilter(tab.id)}
                    aria-pressed={active}
                    className="block rounded-full"
                  >
                    <FillPill
                      tone={active ? "blue" : "light"}
                      className={`rounded-full px-7 py-5 text-[15px] md:px-9 md:py-6 ${active ? "!bg-(--sr-dark)" : ""}`}
                    >
                      {tab.label}
                      {tab.id !== "all" && <sup className="ml-1 text-[10px]">{count}</sup>}
                    </FillPill>
                  </button>
                </Magnetic>
              );
            })}
          </fieldset>
          <fieldset className="hidden gap-3 md:flex">
            <legend className="sr-only">Layout</legend>
            {(["list", "grid"] as const).map((v) => (
              <button
                key={v}
                type="button"
                onClick={() => setView(v)}
                aria-pressed={view === v}
                aria-label={v === "list" ? "List view" : "Grid view"}
                className={`grid h-16 w-16 place-items-center rounded-full border transition-colors ${
                  view === v
                    ? "border-(--sr-dark) bg-(--sr-dark) text-white"
                    : "border-(--sr-line) hover:border-(--sr-ink)"
                }`}
              >
                {v === "list" ? <ListIcon /> : <GridIcon />}
              </button>
            ))}
          </fieldset>
        </Reveal>

        <div className="mt-20 md:mt-28">
          {view === "list" ? (
            <ProjectList key={filter} projects={shown} />
          ) : (
            <div className="grid gap-x-10 gap-y-20 md:grid-cols-2">
              <AnimatePresence mode="popLayout">
                {shown.map((project, i) => (
                  <motion.article
                    key={project.id}
                    layout
                    initial={{ opacity: 0, y: 50 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, scale: 0.95 }}
                    transition={{ duration: 0.7, ease: EASE, delay: (i % 2) * 0.08 }}
                    className="group"
                  >
                    <div className="aspect-[4/3] overflow-hidden bg-(--sr-dark)">
                      <div className="h-full w-full transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-105">
                        <ProjectCover project={project} />
                      </div>
                    </div>
                    <h2 className="mt-8 border-b border-(--sr-line) pb-6 text-3xl tracking-[-0.03em] md:text-4xl">
                      {project.title}
                    </h2>
                    <div className="mt-5 flex justify-between gap-6 text-[15px] text-(--sr-muted)">
                      <span>{project.tags.slice(0, 3).join(" & ")}</span>
                      <span>{project.year}</span>
                    </div>
                    <p className="mt-4 leading-relaxed text-(--sr-muted)">{project.description}</p>
                  </motion.article>
                ))}
              </AnimatePresence>
            </div>
          )}
        </div>
      </main>
      <Footer />
    </>
  );
}

function ListIcon() {
  return (
    <svg className="h-5 w-5" viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path d="M4 6h16M4 10h16M4 14h16M4 18h16" stroke="currentColor" strokeWidth="1.3" />
    </svg>
  );
}

function GridIcon() {
  return (
    <svg className="h-5 w-5" viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <rect x="4" y="4" width="6" height="6" stroke="currentColor" strokeWidth="1.3" />
      <rect x="14" y="4" width="6" height="6" stroke="currentColor" strokeWidth="1.3" />
      <rect x="4" y="14" width="6" height="6" stroke="currentColor" strokeWidth="1.3" />
      <rect x="14" y="14" width="6" height="6" stroke="currentColor" strokeWidth="1.3" />
    </svg>
  );
}
