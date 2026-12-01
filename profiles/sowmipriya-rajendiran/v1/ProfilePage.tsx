import "#kit/fonts/space-grotesk-latin.css";
import "#kit/fonts/playfair-display-latin.css";
import "./styles.css";

import { useEffect, useState } from "react";

import { About } from "./components/About";
import { Chatbot } from "./components/Chatbot";
import { Contact } from "./components/Contact";
import { Experience } from "./components/Experience";
import { Hero } from "./components/Hero";
import { type ColorMode, Navigation } from "./components/Navigation";
import { Projects } from "./components/Projects";
import { Publications } from "./components/Publications";
import { Skills } from "./components/Skills";
import { applyJobSearchSeo } from "./seo";

const STORAGE_KEY = "sr-portfolio-theme";

function initialMode(): ColorMode {
  try {
    const stored = window.localStorage.getItem(STORAGE_KEY);
    if (stored === "light" || stored === "dark") {
      return stored;
    }
  } catch {
    // Storage can be blocked; fall back to the system preference.
  }
  return window.matchMedia?.("(prefers-color-scheme: dark)").matches ? "dark" : "light";
}

/**
 * Sowmipriya Portfolio - Version 1
 * Editorial layout: Full-stack, AI and ML engineering in one story.
 * Includes an interactive chatbot for Q&A about Sowmipriya.
 */
export default function SowmipriyaProfilePage() {
  const [mode, setMode] = useState<ColorMode>(initialMode);

  useEffect(() => applyJobSearchSeo(), []);

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEY, mode);
    } catch {
      // Ignore: the toggle still works for this visit.
    }
  }, [mode]);

  return (
    <div className="sr-root min-h-screen" data-theme={mode}>
      <Navigation mode={mode} onToggle={() => setMode((m) => (m === "dark" ? "light" : "dark"))} />
      <main>
        <Hero />
        <About />
        <Experience />
        <Skills />
        <Projects />
        <Publications />
        <Contact />
      </main>
      <Chatbot />
    </div>
  );
}
