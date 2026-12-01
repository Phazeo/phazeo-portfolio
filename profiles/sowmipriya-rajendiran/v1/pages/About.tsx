import { motion, useReducedMotion, useScroll, useTransform } from "motion/react";
import { useRef } from "react";

import { profileAssetUrl } from "#kit";
import { Footer } from "../components/Footer";
import { Header } from "../components/Header";
import { ArrowRight, EASE, GlobeIcon, MaskHeading, Reveal } from "../components/ui";
import {
  ABOUT_PARAGRAPHS,
  EDUCATION,
  EXPERIENCE,
  PUBLICATIONS,
  SERVICES,
  SKILL_GROUPS,
  SPOKEN_LANGUAGES,
} from "../data/content";

const COVER = profileAssetUrl("sowmipriya-rajendiran", "cover-photo.jpg");

export function AboutPage() {
  return (
    <>
      <Header tone="light" />
      <main>
        <Intro />
        <Services />
        <Experience />
        <Skills />
        <Background />
      </main>
      <Footer />
    </>
  );
}

function Intro() {
  const ref = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const imgY = useTransform(scrollYProgress, [0, 1], reduce ? ["0%", "0%"] : ["-12%", "12%"]);
  const globeX = useTransform(scrollYProgress, [0, 0.6], reduce ? [0, 0] : [0, -80]);

  return (
    <section className="mx-auto max-w-6xl px-5 pt-40 md:px-12 md:pt-52">
      <MaskHeading
        lines={["Helping teams ship", "products that think"]}
        className="sr-display text-5xl md:text-8xl"
      />

      <div className="relative mt-16 h-px bg-(--sr-line) md:mt-20">
        <motion.span
          style={{ x: globeX }}
          className="absolute top-1/2 right-6 grid h-32 w-32 -translate-y-1/2 place-items-center rounded-full bg-(--sr-blue) text-white md:right-24 md:h-44 md:w-44"
          initial={{ scale: 0 }}
          whileInView={{ scale: 1 }}
          viewport={{ once: false }}
          transition={{ duration: 0.8, ease: EASE }}
        >
          <span className="sr-spin">
            <GlobeIcon className="h-10 w-10 md:h-12 md:w-12" />
          </span>
        </motion.span>
      </div>

      <div ref={ref} className="mt-32 grid gap-14 md:mt-40 md:grid-cols-[40px_1fr_1.7fr] md:gap-12">
        <ArrowRight className="mt-1 hidden h-6 w-6 md:block" />
        <div className="space-y-6">
          {ABOUT_PARAGRAPHS.map((p, i) => (
            <Reveal key={p} delay={i * 0.06}>
              <p className="leading-relaxed">{p}</p>
            </Reveal>
          ))}
          <Reveal delay={0.2}>
            <p className="text-(--sr-muted)">Always learning…</p>
          </Reveal>
        </div>
        <div className="aspect-[4/5] overflow-hidden md:aspect-auto md:h-[640px]">
          <motion.img
            src={COVER}
            alt="Illustration of a desk with a laptop, plants and notebooks"
            style={{ y: imgY }}
            className="h-[124%] w-full -translate-y-[12%] object-cover"
          />
        </div>
      </div>
    </section>
  );
}

function Services() {
  return (
    <section className="mx-auto max-w-6xl px-5 pt-40 md:px-12 md:pt-52">
      <Reveal>
        <h2 className="sr-display text-4xl md:text-6xl">I can help you with…</h2>
      </Reveal>
      <div className="mt-16 grid gap-14 md:mt-24 md:grid-cols-3 md:gap-12">
        {SERVICES.map((service, i) => (
          <Reveal key={service.id} delay={i * 0.1}>
            <p className="text-[15px] text-(--sr-muted)">{String(i + 1).padStart(2, "0")}</p>
            <div className="mt-6 border-t border-(--sr-line) pt-8">
              <h3 className="text-3xl tracking-[-0.03em]">{service.title}</h3>
              <p className="mt-6 leading-relaxed text-(--sr-muted)">{service.body}</p>
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  );
}

function Experience() {
  return (
    <section className="mx-auto max-w-6xl px-5 pt-40 md:px-12 md:pt-52">
      <Reveal className="flex items-end justify-between gap-6">
        <h2 className="sr-display text-4xl md:text-6xl">Experience</h2>
        <p className="text-[15px] text-(--sr-muted)">2015 to today</p>
      </Reveal>
      <ul className="mt-14 border-t border-(--sr-line) md:mt-20">
        {EXPERIENCE.map((job) => (
          <li key={job.id} className="border-b border-(--sr-line)">
            <Reveal
              y={24}
              className="grid gap-4 py-10 md:grid-cols-[180px_1fr_1.3fr] md:gap-10 md:py-12"
            >
              <p className="text-[15px] text-(--sr-muted)">{job.period}</p>
              <div>
                <h3 className="text-2xl tracking-[-0.02em] md:text-3xl">{job.company}</h3>
                <p className="mt-2 text-(--sr-muted)">
                  {job.title} · {job.location}
                </p>
                {job.note && <p className="mt-1 text-sm text-(--sr-faint)">{job.note}</p>}
              </div>
              <ul className="space-y-2 text-[15px] leading-relaxed text-(--sr-muted)">
                {job.points.map((point) => (
                  <li key={point} className="flex gap-3">
                    <span className="mt-2.5 h-1 w-1 shrink-0 rounded-full bg-(--sr-ink)" />
                    {point}
                  </li>
                ))}
              </ul>
            </Reveal>
          </li>
        ))}
      </ul>
    </section>
  );
}

function Skills() {
  return (
    <section className="mx-auto max-w-6xl px-5 pt-40 md:px-12 md:pt-52">
      <Reveal>
        <h2 className="sr-display text-4xl md:text-6xl">Toolbox</h2>
      </Reveal>
      <div className="mt-14 grid gap-x-12 gap-y-12 md:mt-20 md:grid-cols-2">
        {SKILL_GROUPS.map((group, i) => (
          <Reveal key={group.id} delay={(i % 2) * 0.08} y={24}>
            <div className="border-t border-(--sr-line) pt-6">
              <p className="sr-label text-(--sr-faint)">{group.label}</p>
              <div className="mt-5 flex flex-wrap gap-2">
                {group.skills.map((skill) => (
                  <span
                    key={skill}
                    className="rounded-full border border-(--sr-line) px-4 py-2 text-[15px] transition-colors hover:border-(--sr-blue) hover:bg-(--sr-blue) hover:text-white"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  );
}

function Background() {
  return (
    <section className="mx-auto grid max-w-6xl gap-20 px-5 pt-40 pb-44 md:grid-cols-2 md:gap-16 md:px-12 md:pt-52 md:pb-56">
      <div>
        <Reveal>
          <h2 className="sr-display text-4xl md:text-5xl">Education</h2>
        </Reveal>
        <ul className="mt-12 space-y-8">
          {EDUCATION.map((ed) => (
            <li key={ed.id}>
              <Reveal y={20} className="border-t border-(--sr-line) pt-6">
                <p className="text-sm text-(--sr-muted)">{ed.period}</p>
                <p className="mt-2 text-xl tracking-[-0.02em]">{ed.degree}</p>
                <p className="mt-1 text-(--sr-muted)">
                  {ed.institution} · {ed.location}
                </p>
              </Reveal>
            </li>
          ))}
        </ul>
        <Reveal>
          <p className="sr-label mt-14 text-(--sr-faint)">Languages</p>
          <p className="mt-4 text-[15px]">
            {SPOKEN_LANGUAGES.map((l) => `${l.name} (${l.level})`).join(" · ")}
          </p>
        </Reveal>
      </div>
      <div>
        <Reveal>
          <h2 className="sr-display text-4xl md:text-5xl">Research</h2>
        </Reveal>
        <ul className="mt-12 space-y-8">
          {PUBLICATIONS.map((pub) => (
            <li key={pub.id}>
              <Reveal y={20} className="border-t border-(--sr-line) pt-6">
                <p className="text-sm text-(--sr-muted)">
                  {pub.date} · {pub.tag}
                </p>
                <p className="mt-2 text-xl leading-snug tracking-[-0.02em]">{pub.title}</p>
                <p className="mt-2 text-(--sr-muted)">{pub.publisher}</p>
              </Reveal>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
