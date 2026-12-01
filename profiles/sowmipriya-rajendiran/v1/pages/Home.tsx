import { motion, useReducedMotion, useScroll, useTransform } from "motion/react";
import { useRef } from "react";

import { profileAssetUrl } from "#kit";
import { Footer } from "../components/Footer";
import { Header } from "../components/Header";
import { ProjectList } from "../components/ProjectList";
import { ArrowDownRight, EASE, FillPill, GlobeIcon, Magnetic, Reveal } from "../components/ui";
import { FEATURED_PROJECT_IDS, PROFILE, PROJECTS } from "../data/content";
import { PageLink } from "../router";

const PHOTO = profileAssetUrl("sowmipriya-rajendiran", "profile-photo.jpg");
const FEATURED = FEATURED_PROJECT_IDS.map((id) => PROJECTS.find((p) => p.id === id)).filter(
  (p): p is (typeof PROJECTS)[number] => Boolean(p)
);

export function HomePage() {
  return (
    <>
      <Header tone="dark" />
      <main>
        <Hero />
        <Intro />
        <RecentWork />
      </main>
      <Footer />
    </>
  );
}

function Hero() {
  const ref = useRef<HTMLElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  // The giant name slides only as the visitor scrolls; it never runs on its own.
  const nameX = useTransform(scrollYProgress, [0, 1], ["0%", reduce ? "0%" : "-28%"]);
  const photoY = useTransform(scrollYProgress, [0, 1], [0, reduce ? 0 : 160]);
  const bgScale = useTransform(scrollYProgress, [0, 1], [1.15, reduce ? 1.15 : 1.35]);

  return (
    <section
      ref={ref}
      id="hero"
      className="relative h-svh min-h-[640px] overflow-hidden bg-[#8e9295] text-white"
    >
      {/* Soft, blurred version of the portrait fills the frame. */}
      <motion.img
        src={PHOTO}
        alt=""
        aria-hidden="true"
        className="absolute inset-0 h-full w-full object-cover opacity-70 blur-2xl"
        style={{ scale: bgScale }}
      />
      <div className="absolute inset-0 bg-[#6f7477]/40" aria-hidden="true" />

      {/* Sharp portrait, anchored to the bottom centre. */}
      <motion.div
        className="absolute bottom-0 left-1/2 h-[64%] w-[min(72vw,30rem)] -translate-x-1/2 md:h-[78%]"
        style={{ y: photoY }}
        initial={{ opacity: 0, y: 80 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1.4, ease: EASE, delay: 0.3 }}
      >
        <img
          src={PHOTO}
          alt={`${PROFILE.firstName} ${PROFILE.lastName}`}
          className="h-full w-full rounded-t-[999px] object-cover object-top shadow-[0_40px_80px_-30px_rgba(0,0,0,0.6)]"
          loading="eager"
        />
      </motion.div>

      {/* Location pill, attached to the left edge. */}
      <motion.div
        className="absolute top-[42%] left-0 z-10 hidden items-center gap-6 rounded-r-full bg-(--sr-dark) py-4 pr-4 pl-8 md:flex"
        initial={{ x: "-100%" }}
        animate={{ x: 0 }}
        transition={{ duration: 1, ease: EASE, delay: 0.6 }}
      >
        <p className="text-[15px] leading-tight">
          Located
          <br />
          in {PROFILE.location.split(",")[0]},
          <br />
          {PROFILE.location.split(",")[1]?.trim()}
        </p>
        <span className="grid h-20 w-20 place-items-center rounded-full bg-[#999d9e]">
          <span className="sr-spin">
            <GlobeIcon className="h-8 w-8" />
          </span>
        </span>
      </motion.div>

      {/* Role, top right. */}
      <motion.div
        className="absolute top-[13%] left-5 z-10 md:top-[36%] md:right-[8%] md:left-auto"
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1, ease: EASE, delay: 0.7 }}
      >
        <ArrowDownRight className="mb-6 h-6 w-6 md:mb-10" />
        <p className="text-2xl leading-[1.25] tracking-[-0.02em] md:text-4xl">
          Full-Stack &
          <br />
          AI/ML Engineer
        </p>
      </motion.div>

      {/* Giant name. */}
      <div className="absolute bottom-[4%] left-0 z-10 w-full overflow-hidden">
        <motion.p
          className="flex whitespace-nowrap"
          style={{ x: nameX }}
          initial={{ opacity: 0, y: 80 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.2, ease: EASE, delay: 0.5 }}
          aria-hidden="true"
        >
          {[0, 1].map((n) => (
            <span
              key={n}
              className="sr-display pr-[0.3em] text-[14vw] leading-none md:text-[7.5vw]"
            >
              {PROFILE.firstName} {PROFILE.lastName} ·
            </span>
          ))}
        </motion.p>
      </div>
      <h1 className="sr-only">
        {PROFILE.firstName} {PROFILE.lastName}, {PROFILE.role}
      </h1>
    </section>
  );
}

function Intro() {
  return (
    <section className="mx-auto grid max-w-6xl gap-12 px-5 py-32 md:grid-cols-[1.7fr_1fr] md:gap-20 md:px-12 md:py-44">
      <Reveal>
        <p className="text-3xl leading-[1.3] tracking-[-0.02em] md:text-[2.6rem]">
          Helping teams ship products that think. Full-stack apps, LLM features and data pipelines,
          built end to end and made to last. No hype, always measured.
        </p>
      </Reveal>
      <div className="relative">
        <Reveal delay={0.1}>
          <p className="leading-relaxed text-(--sr-muted)">
            Seven years across software, data and machine learning puts me where product engineering
            meets applied AI: I can design the interface, build the backend and ship the model
            behind it.
          </p>
        </Reveal>
        <div className="mt-14 md:absolute md:top-full md:right-0 md:mt-10">
          <Magnetic strength={0.45}>
            <PageLink to="about" className="block rounded-full">
              <FillPill
                tone="dark"
                className="h-40 w-40 rounded-full !border-0 bg-(--sr-dark) text-base md:h-44 md:w-44"
              >
                About me
              </FillPill>
            </PageLink>
          </Magnetic>
        </div>
      </div>
    </section>
  );
}

function RecentWork() {
  return (
    <section className="mx-auto max-w-6xl px-5 pt-12 pb-40 md:px-12 md:pt-24">
      <p className="sr-label mb-8 px-4 text-(--sr-faint) md:px-14">Recent work</p>
      <ProjectList projects={FEATURED} columns="compact" />
      <div className="mt-16 flex justify-center">
        <Magnetic strength={0.35}>
          <PageLink to="work" className="block rounded-full">
            <FillPill className="rounded-full px-12 py-7 text-base">
              More work <sup className="ml-1 text-[10px]">{PROJECTS.length}</sup>
            </FillPill>
          </PageLink>
        </Magnetic>
      </div>
    </section>
  );
}
