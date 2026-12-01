import { motion } from "motion/react";

import { PUBLICATIONS } from "../data/content";
import { EASE, Eyebrow, Reveal } from "./ui";

export function Publications() {
  return (
    <section id="publications" className="relative scroll-mt-20 px-5 py-28 md:px-10 lg:py-36">
      <div className="mx-auto max-w-6xl">
        <Reveal>
          <Eyebrow>05 — Research</Eyebrow>
          <h2 className="sr-heading mt-3 bg-linear-to-r from-(--sr-ink) to-(--sr-muted) bg-clip-text text-5xl font-bold tracking-tight text-transparent md:text-7xl">
            Publications
          </h2>
        </Reveal>

        <div className="mt-14 space-y-8">
          {PUBLICATIONS.map((pub, i) => (
            <motion.article
              key={pub.id}
              initial={{ opacity: 0, y: 50, scale: 0.97 }}
              whileInView={{ opacity: 1, y: 0, scale: 1 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{ duration: 0.9, ease: EASE }}
              className="grid overflow-hidden rounded-[2rem] border border-(--sr-line) bg-(--sr-surface) shadow-(--sr-shadow) md:grid-cols-[1.4fr_1fr]"
            >
              <div className="p-8 md:p-12">
                <div className="flex flex-wrap items-center gap-3">
                  <span className="sr-heading text-3xl font-bold text-(--sr-muted)">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <span className="sr-mono rounded-full border border-(--sr-line) px-3 py-1 text-[9px] text-(--sr-muted)">
                    {pub.tag}
                  </span>
                </div>
                <h3 className="sr-heading mt-5 text-xl leading-snug font-semibold md:text-2xl">
                  {pub.title}
                </h3>
                <p className="mt-4 text-sm text-(--sr-blue)">{pub.publisher}</p>
                <p className="sr-mono mt-1 text-[10px] text-(--sr-muted)">{pub.date}</p>
              </div>
              <PaperArt index={i} />
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}

function PaperArt({ index }: { index: number }) {
  const lines = [80, 64, 72, 50, 76, 58];
  return (
    <div className="relative hidden min-h-56 place-items-center bg-linear-to-br from-(--sr-gold-soft) to-(--sr-blue-soft) md:grid">
      <motion.div
        className="w-36 rounded-lg bg-(--sr-surface) p-4 shadow-(--sr-shadow)"
        initial={{ rotate: index % 2 ? 8 : -8, y: 20 }}
        whileInView={{ rotate: index % 2 ? 4 : -4, y: 0 }}
        whileHover={{ rotate: 0, scale: 1.05 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8, ease: EASE }}
        aria-hidden="true"
      >
        <div className="mb-3 h-2 w-3/4 rounded-full bg-(--sr-gold-fill)" />
        {lines.map((w) => (
          <div
            key={w}
            className="mb-2 h-1.5 rounded-full bg-(--sr-line)"
            style={{ width: `${w}%` }}
          />
        ))}
        <div className="mt-3 grid grid-cols-2 gap-1.5">
          <div className="h-8 rounded bg-(--sr-blue-soft)" />
          <div className="h-8 rounded bg-(--sr-gold-soft)" />
        </div>
      </motion.div>
    </div>
  );
}
