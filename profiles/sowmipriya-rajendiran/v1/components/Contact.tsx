import { motion } from "motion/react";
import type { ReactNode } from "react";

import { PROFILE } from "../data/content";
import { ArrowIcon, EASE, GitHubIcon, LinkedInIcon, Reveal } from "./ui";

/** Contact is GitHub and LinkedIn only, by design: no email or phone on the page. */
export function Contact() {
  return (
    <section
      id="contact"
      className="relative scroll-mt-0 overflow-hidden bg-(--sr-navy) px-5 pt-32 pb-10 text-white md:px-12 md:pt-40"
    >
      <div
        className="sr-glow -top-20 right-0 h-96 w-96 bg-[rgba(91,112,255,0.25)]"
        aria-hidden="true"
      />
      <div
        className="sr-glow bottom-20 -left-20 h-80 w-80 bg-[rgba(224,162,58,0.18)]"
        aria-hidden="true"
      />
      <div
        className="absolute inset-0 opacity-40"
        style={{
          backgroundImage:
            "linear-gradient(rgba(255,255,255,0.04) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.04) 1px, transparent 1px)",
          backgroundSize: "56px 56px",
        }}
        aria-hidden="true"
      />

      <div className="relative mx-auto max-w-6xl">
        <Reveal>
          <p className="sr-mono text-[11px] text-[#e7ac45]">06 — Let's work together</p>
          <h2 className="sr-heading mt-6 text-4xl leading-[1.05] font-medium md:text-7xl">
            Let's build something
            <br />
            <span className="sr-serif text-[#e7ac45] italic">meaningful</span> together.
          </h2>
          <p className="mt-8 max-w-xl text-lg leading-relaxed text-white/65">
            From full-stack products to LLM features and data pipelines, I'm always happy to talk
            about new ideas, roles and collaborations.
          </p>
          <p className="mt-8 inline-flex items-center gap-3 rounded-full border border-white/15 px-4 py-2 text-sm">
            <span className="sr-pulse h-2 w-2 rounded-full bg-green-400" />
            Available for opportunities · {PROFILE.location}
          </p>
        </Reveal>

        <div className="mt-16 grid gap-5 md:grid-cols-2">
          <ContactCard
            href={PROFILE.linkedin}
            label="LinkedIn"
            hint="Connect and send me a message"
            icon={<LinkedInIcon className="h-7 w-7" />}
            delay={0}
          />
          <ContactCard
            href={PROFILE.github}
            label="GitHub"
            hint="Browse my code and projects"
            icon={<GitHubIcon className="h-7 w-7" />}
            delay={0.1}
          />
        </div>

        <footer className="mt-28 flex flex-col gap-6 border-t border-white/10 pt-8 text-sm text-white/50 md:flex-row md:items-center md:justify-between">
          <p>
            Designed & developed by {PROFILE.firstName} {PROFILE.lastName} ·{" "}
            {new Date().getFullYear()}
          </p>
          <div className="flex items-center gap-6">
            <a
              href={PROFILE.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-white"
            >
              LinkedIn
            </a>
            <a
              href={PROFILE.github}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-white"
            >
              GitHub
            </a>
            <a href="#hero" className="sr-mono text-[10px] hover:text-white">
              Back to top ↑
            </a>
          </div>
        </footer>
      </div>
    </section>
  );
}

function ContactCard({
  href,
  label,
  hint,
  icon,
  delay,
}: {
  href: string;
  label: string;
  hint: string;
  icon: ReactNode;
  delay: number;
}) {
  return (
    <motion.a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.8, ease: EASE, delay }}
      className="group flex items-center justify-between gap-6 rounded-3xl border border-white/10 bg-(--sr-navy-2) p-8 transition-colors hover:border-[#e7ac45]/60"
    >
      <span className="flex items-center gap-5">
        <span className="grid h-14 w-14 place-items-center rounded-2xl bg-white/5 text-white transition-colors group-hover:bg-[#e7ac45] group-hover:text-[#14161f]">
          {icon}
        </span>
        <span>
          <span className="sr-mono block text-[10px] text-white/45">{label}</span>
          <span className="sr-heading mt-1 block text-xl font-medium">{hint}</span>
        </span>
      </span>
      <ArrowIcon className="h-5 w-5 shrink-0 -rotate-45 text-white/40 transition-all group-hover:rotate-0 group-hover:text-[#e7ac45]" />
    </motion.a>
  );
}
