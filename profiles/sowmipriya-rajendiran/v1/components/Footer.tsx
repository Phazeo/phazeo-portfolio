import { motion, useReducedMotion, useScroll, useTransform } from "motion/react";
import { useEffect, useRef, useState } from "react";

import { profileAssetUrl } from "#kit";
import { PROFILE } from "../data/content";
import { PageLink } from "../router";
import { ArrowDownRight, FillPill, Magnetic } from "./ui";

const PHOTO = profileAssetUrl("sowmipriya-rajendiran", "profile-photo.jpg");

/**
 * Dark closing section shared by Home, Work and About. The page above it
 * curves away as it scrolls in, and the big call to action leads to Contact.
 */
export function Footer() {
  const ref = useRef<HTMLElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end end"] });
  const y = useTransform(scrollYProgress, [0, 1], [reduce ? 0 : -220, 0]);
  const curve = useTransform(scrollYProgress, [0, 0.9], [reduce ? 0 : 120, 0]);
  const buttonX = useTransform(scrollYProgress, [0, 1], [reduce ? 0 : 140, 0]);
  const arrowRotate = useTransform(scrollYProgress, [0, 1], [reduce ? 0 : 90, 0]);

  return (
    <>
      {/* Curved edge of the white page sliding over the footer. */}
      <div className="relative z-10 h-0" aria-hidden="true">
        <motion.div
          className="absolute inset-x-0 top-0 h-[120px] rounded-b-[50%] bg-(--sr-bg) shadow-[0_60px_50px_-20px_rgba(0,0,0,0.12)]"
          style={{ height: curve }}
        />
      </div>
      <footer ref={ref} className="overflow-hidden bg-(--sr-dark) text-white">
        <motion.div style={{ y }} className="mx-auto max-w-6xl px-5 pt-40 pb-8 md:px-12 md:pt-52">
          <div className="flex items-start gap-6">
            <div>
              <h2 className="sr-display text-5xl md:text-8xl">
                <span className="flex items-center gap-5">
                  <img
                    src={PHOTO}
                    alt=""
                    className="h-14 w-14 rounded-full object-cover md:h-24 md:w-24"
                  />
                  Let's work
                </span>
                together
              </h2>
            </div>
            <motion.span style={{ rotate: arrowRotate }} className="mt-4 hidden md:block">
              <ArrowDownRight className="h-7 w-7" />
            </motion.span>
          </div>

          <div className="relative mt-20 h-px bg-white/20 md:mt-24">
            <motion.div
              style={{ x: buttonX }}
              className="absolute top-1/2 right-0 -translate-y-1/2 md:right-24"
            >
              <Magnetic strength={0.45}>
                <PageLink to="contact" className="block rounded-full">
                  <FillPill
                    tone="blue"
                    className="h-36 w-36 rounded-full text-base md:h-44 md:w-44"
                  >
                    Get in touch
                  </FillPill>
                </PageLink>
              </Magnetic>
            </motion.div>
          </div>

          <div className="mt-24 flex flex-wrap gap-4 md:mt-20">
            <Magnetic strength={0.3}>
              <a
                href={PROFILE.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="block"
              >
                <FillPill tone="dark" className="rounded-full px-8 py-6 text-base">
                  LinkedIn
                </FillPill>
              </a>
            </Magnetic>
            <Magnetic strength={0.3}>
              <a href={PROFILE.github} target="_blank" rel="noopener noreferrer" className="block">
                <FillPill tone="dark" className="rounded-full px-8 py-6 text-base">
                  GitHub
                </FillPill>
              </a>
            </Magnetic>
          </div>

          <FooterBar />
        </motion.div>
      </footer>
    </>
  );
}

/** Version, live local time and socials. Used by the footer and the Contact page. */
export function FooterBar() {
  return (
    <div className="mt-24 flex flex-col gap-10 text-sm md:flex-row md:items-end md:justify-between">
      <div className="flex gap-12">
        <Item title="Version">{new Date().getFullYear()} © Edition</Item>
        <Item title="Local time">
          <ParisClock />
        </Item>
      </div>
      <Item title="Socials">
        <span className="flex gap-6">
          <a
            href={PROFILE.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="sr-underline"
          >
            LinkedIn
          </a>
          <a
            href={PROFILE.github}
            target="_blank"
            rel="noopener noreferrer"
            className="sr-underline"
          >
            GitHub
          </a>
        </span>
      </Item>
    </div>
  );
}

function Item({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div>
      <p className="sr-label mb-3 text-white/40">{title}</p>
      <div className="text-white/90">{children}</div>
    </div>
  );
}

const parisTime = () =>
  new Intl.DateTimeFormat("en-GB", {
    hour: "2-digit",
    minute: "2-digit",
    hour12: true,
    timeZone: "Europe/Paris",
    timeZoneName: "short",
  })
    .format(new Date())
    .toUpperCase();

/** Live Paris time, refreshed every 20 seconds. */
function ParisClock() {
  const [time, setTime] = useState(parisTime);
  useEffect(() => {
    const id = window.setInterval(() => setTime(parisTime()), 20_000);
    return () => window.clearInterval(id);
  }, []);
  return <span className="tabular-nums">{time}</span>;
}
