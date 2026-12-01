import { motion } from "motion/react";
import { useState } from "react";

import { profileAssetUrl } from "#kit";
import { PROFILE, STATS } from "../data/content";
import { ArrowIcon, EASE } from "./ui";

const PHOTO = profileAssetUrl("sowmipriya-rajendiran", "profile-photo.jpg");

const lines = [
  { text: "Full-Stack", tone: "ink" },
  { text: "& AI/ML Engineer", tone: "ink" },
  { text: "Products that", tone: "blue" },
  { text: "think for themselves.", tone: "blue" },
] as const;

export function Hero() {
  const [photoFailed, setPhotoFailed] = useState(false);

  return (
    <section
      id="hero"
      className="relative flex min-h-screen items-center overflow-hidden pt-28 pb-20"
    >
      <div
        className="sr-glow -top-32 right-[-10%] h-[28rem] w-[28rem] bg-(--sr-blue-soft)"
        aria-hidden="true"
      />
      <div
        className="sr-glow bottom-0 left-[-10%] h-80 w-80 bg-(--sr-gold-soft)"
        aria-hidden="true"
      />

      <div className="relative mx-auto grid w-full max-w-7xl items-center gap-16 px-5 md:px-10 lg:grid-cols-[1.25fr_1fr]">
        <div>
          <motion.p
            className="sr-mono text-[11px] text-(--sr-gold)"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8 }}
          >
            Full-stack · LLM & RAG · NLP
          </motion.p>

          <h1 className="sr-heading mt-6 text-[2.6rem] leading-[1.02] font-medium sm:text-6xl lg:text-[4.6rem]">
            {lines.map((line, i) => (
              <span key={line.text} className="block overflow-hidden pb-1">
                <motion.span
                  className={`block ${line.tone === "blue" ? "text-(--sr-blue)" : ""}`}
                  initial={{ y: "110%" }}
                  animate={{ y: 0 }}
                  transition={{ duration: 0.9, ease: EASE, delay: 0.1 + i * 0.09 }}
                >
                  {line.text}
                </motion.span>
              </span>
            ))}
          </h1>

          <motion.p
            className="mt-8 max-w-xl text-base leading-relaxed text-(--sr-muted) md:text-lg"
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: EASE, delay: 0.55 }}
          >
            I design and ship complete products, from React and Flutter front ends to FastAPI
            backends, with the LLMs, RAG and NLP models that make them useful. Based in{" "}
            {PROFILE.location}.
          </motion.p>

          <motion.div
            className="mt-10 flex flex-wrap gap-3"
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: EASE, delay: 0.7 }}
          >
            <a
              href="#projects"
              className="group inline-flex items-center gap-2 rounded-full bg-(--sr-gold-fill) px-7 py-3.5 text-sm font-semibold text-[#14161f] shadow-[0_10px_30px_-10px_rgba(208,140,20,0.7)] transition-transform hover:-translate-y-0.5"
            >
              View my work
              <ArrowIcon className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </a>
            <a
              href="#contact"
              className="inline-flex items-center rounded-full border border-(--sr-line) bg-(--sr-surface) px-7 py-3.5 text-sm font-semibold transition-colors hover:border-(--sr-ink)"
            >
              Get in touch
            </a>
          </motion.div>

          <motion.dl
            className="mt-14 flex flex-wrap gap-x-10 gap-y-6"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1, delay: 0.9 }}
          >
            {STATS.map((stat) => (
              <div key={stat.label} className="flex flex-col-reverse">
                <dt className="sr-mono text-[10px] text-(--sr-muted)">{stat.label}</dt>
                <dd className="sr-heading text-3xl font-semibold">{stat.value}</dd>
              </div>
            ))}
          </motion.dl>
        </div>

        <motion.div
          className="relative mx-auto w-full max-w-sm"
          initial={{ opacity: 0, scale: 0.94, rotate: -2 }}
          animate={{ opacity: 1, scale: 1, rotate: 0 }}
          transition={{ duration: 1.1, ease: EASE, delay: 0.2 }}
        >
          <div
            className="absolute inset-0 translate-x-6 translate-y-6 rotate-6 rounded-[2rem] border border-(--sr-line)"
            aria-hidden="true"
          />
          <div
            className="sr-glow inset-x-6 -bottom-10 h-40 bg-(--sr-gold-soft)"
            aria-hidden="true"
          />
          <div className="relative aspect-[4/5] overflow-hidden rounded-[2rem] bg-(--sr-surface) shadow-(--sr-shadow)">
            {photoFailed ? (
              <div className="sr-heading grid h-full place-items-center bg-linear-to-br from-(--sr-blue-soft) to-(--sr-gold-soft) text-7xl font-semibold">
                SR
              </div>
            ) : (
              <img
                src={PHOTO}
                alt={`${PROFILE.firstName} ${PROFILE.lastName}`}
                className="h-full w-full object-cover"
                onError={() => setPhotoFailed(true)}
                loading="eager"
              />
            )}
          </div>
          <div className="absolute -left-6 bottom-8 flex items-center gap-2 rounded-full border border-(--sr-line) bg-(--sr-surface) px-4 py-2 shadow-(--sr-shadow)">
            <span className="sr-pulse h-2 w-2 rounded-full bg-green-500" />
            <span className="text-xs font-medium">Open to opportunities</span>
          </div>
        </motion.div>
      </div>

      <a
        href="#about"
        className="absolute bottom-6 left-1/2 hidden -translate-x-1/2 flex-col items-center gap-2 text-(--sr-muted) md:flex"
      >
        <span className="sr-mono text-[10px]">scroll</span>
        <span className="relative h-10 w-px overflow-hidden bg-(--sr-line)">
          <span className="sr-scroll-line absolute inset-0 bg-(--sr-gold-fill)" />
        </span>
      </a>
    </section>
  );
}
