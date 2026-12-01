import { motion } from "motion/react";

import { SKILL_CARDS, SKILL_GROUPS } from "../data/content";
import { EASE, Eyebrow, Reveal } from "./ui";

const TILTS = [-7, 5, -3, 6, -5, 3, 7, -4, 4, -6, 2, -3, 5, -2];

export function Skills() {
  return (
    <section
      id="skills"
      className="sr-grid-bg relative scroll-mt-20 overflow-hidden px-5 py-28 md:px-10 lg:py-36"
    >
      <div
        className="sr-glow top-1/3 left-1/2 h-96 w-96 -translate-x-1/2 bg-(--sr-blue-soft)"
        aria-hidden="true"
      />

      <div className="relative mx-auto max-w-6xl">
        <Reveal className="text-center">
          <Eyebrow center>03 — Toolkit</Eyebrow>
          <h2 className="sr-heading mt-5 text-5xl leading-none font-medium md:text-6xl">
            The tools of
            <br />
            <span className="sr-serif italic">the trade</span>
          </h2>
          <p className="mx-auto mt-6 max-w-xl leading-relaxed text-(--sr-muted)">
            The languages, frameworks and platforms I use to build{" "}
            <strong className="text-(--sr-ink)">complete web & mobile products</strong>,{" "}
            <strong className="text-(--sr-ink)">LLM-powered features</strong> and{" "}
            <strong className="text-(--sr-ink)">data pipelines</strong> that run in production.
          </p>
        </Reveal>

        <ul className="mt-16 grid grid-cols-2 gap-5 sm:grid-cols-3 md:gap-7 lg:grid-cols-7">
          {SKILL_CARDS.map((skill, i) => {
            const tilt = TILTS[i % TILTS.length] ?? 0;
            return (
              <motion.li
                key={skill.name}
                initial={{ opacity: 0, y: 60, rotate: tilt * 2 }}
                whileInView={{ opacity: 1, y: 0, rotate: tilt }}
                whileHover={{ rotate: 0, y: -8, scale: 1.04 }}
                viewport={{ once: true, margin: "-40px" }}
                transition={{ duration: 0.9, ease: EASE, delay: (i % 7) * 0.06 }}
                className="flex aspect-[4/5] flex-col justify-between rounded-2xl border border-(--sr-line) bg-(--sr-surface) p-4 shadow-(--sr-shadow)"
              >
                <span
                  className="sr-heading grid flex-1 place-items-center text-3xl font-bold"
                  style={{ color: skill.tint }}
                  aria-hidden="true"
                >
                  <span
                    className="grid h-14 w-14 place-items-center rounded-xl"
                    style={{ background: `${skill.tint}1f` }}
                  >
                    {skill.glyph}
                  </span>
                </span>
                <span>
                  <span className="sr-mono block text-[8px] text-(--sr-muted)">
                    {skill.category}
                  </span>
                  <span className="sr-heading mt-1 block text-sm font-semibold">{skill.name}</span>
                </span>
              </motion.li>
            );
          })}
        </ul>

        <Reveal className="mt-24">
          <dl className="divide-y divide-(--sr-line) border-y border-(--sr-line)">
            {SKILL_GROUPS.map((group) => (
              <div
                key={group.id}
                className="grid gap-3 py-5 md:grid-cols-[220px_1fr] md:items-center"
              >
                <dt className="sr-mono text-[11px] text-(--sr-gold)">{group.label}</dt>
                <dd className="flex flex-wrap gap-2">
                  {group.skills.map((skill) => (
                    <span
                      key={skill}
                      className="rounded-full border border-(--sr-line) bg-(--sr-surface) px-3 py-1 text-sm"
                    >
                      {skill}
                    </span>
                  ))}
                </dd>
              </div>
            ))}
          </dl>
        </Reveal>
      </div>
    </section>
  );
}
