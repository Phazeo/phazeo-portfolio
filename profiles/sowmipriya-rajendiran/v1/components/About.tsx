import { motion } from "motion/react";

import { ABOUT_PARAGRAPHS, EDUCATION, FOCUS_AREAS, SPOKEN_LANGUAGES } from "../data/content";
import { EASE, Eyebrow, Reveal } from "./ui";

export function About() {
  return (
    <section id="about" className="relative scroll-mt-20 px-5 py-28 md:px-10 lg:py-36">
      <div className="mx-auto max-w-7xl">
        <Reveal>
          <Eyebrow>01 — About</Eyebrow>
          <h2 className="sr-heading mt-4 text-3xl leading-tight font-medium md:text-5xl">
            <motion.span
              className="sr-tape"
              initial={{ backgroundSize: "0% 100%" }}
              whileInView={{ backgroundSize: "100% 100%" }}
              viewport={{ once: true }}
              transition={{ duration: 1, ease: EASE, delay: 0.2 }}
              style={{ backgroundRepeat: "no-repeat" }}
            >
              The story behind the stack
            </motion.span>
          </h2>
        </Reveal>

        <div className="mt-16 grid gap-14 lg:grid-cols-2 lg:gap-20">
          <div>
            <p className="sr-mono text-[10px] text-(--sr-muted)">education</p>
            <ol className="mt-6 space-y-6">
              {EDUCATION.map((item, i) => (
                <li key={item.id} className="relative pl-10">
                  <span
                    className="absolute top-6 left-0 h-3 w-3 rounded-full bg-(--sr-gold-fill)"
                    aria-hidden="true"
                  />
                  {i < EDUCATION.length - 1 && (
                    <span
                      className="absolute top-9 left-[5px] h-[calc(100%+0.5rem)] w-px bg-(--sr-gold-fill)/50"
                      aria-hidden="true"
                    />
                  )}
                  <Reveal delay={i * 0.08}>
                    <div className="rounded-r-xl border border-l-4 border-(--sr-line) border-l-(--sr-gold-fill) bg-(--sr-surface) p-6 shadow-(--sr-shadow)">
                      <p className="sr-mono text-[10px] text-(--sr-gold)">{item.period}</p>
                      <h3 className="sr-heading mt-2 text-lg font-medium">{item.degree}</h3>
                      <p className="mt-1 text-sm text-(--sr-muted)">
                        {item.institution} · {item.location}
                      </p>
                    </div>
                  </Reveal>
                </li>
              ))}
            </ol>
          </div>

          <Reveal delay={0.1}>
            <div className="rounded-3xl border border-(--sr-line) bg-(--sr-surface) p-8 shadow-(--sr-shadow) md:p-10">
              <p className="sr-mono text-[10px] text-(--sr-muted)">hey, I'm sowmipriya</p>
              <div className="mt-5 space-y-5 text-[15px] leading-relaxed text-(--sr-muted)">
                {ABOUT_PARAGRAPHS.map((p) => (
                  <p key={p.slice(0, 24)}>{p}</p>
                ))}
              </div>

              <div className="mt-8 flex flex-wrap gap-2">
                {FOCUS_AREAS.map((area) => (
                  <span
                    key={area}
                    className="rounded-full bg-(--sr-blue-soft) px-3 py-1 text-xs font-medium text-(--sr-blue)"
                  >
                    {area}
                  </span>
                ))}
              </div>

              <div className="mt-8 border-t border-(--sr-line) pt-6">
                <p className="sr-mono text-[10px] text-(--sr-muted)">languages</p>
                <ul className="mt-3 grid grid-cols-3 gap-3">
                  {SPOKEN_LANGUAGES.map((lang) => (
                    <li key={lang.name}>
                      <p className="sr-heading font-medium">{lang.name}</p>
                      <p className="text-xs text-(--sr-muted)">{lang.level}</p>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
