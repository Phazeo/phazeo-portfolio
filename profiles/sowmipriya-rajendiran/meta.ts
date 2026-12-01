import type { ProfileConfig } from "#kit";

// Import all versions
import { profileVersion as v1 } from "./v1";
// import { profileVersion as v2 } from "./v2"; // Uncomment when v2 exists

export const sowmipriyaConfig: ProfileConfig = {
  slug: "sowmipriya-rajendiran",
  displayName: "Sowmipriya Rajendiran",
  role: "Full-Stack & AI/ML Engineer",
  owner: { githubId: 13678035, githubLogin: "sowmipriya" },
  affiliation: "team",
  listed: true,
  status: "available",
  avatarGradient: "from-fuchsia-500 to-pink-600",
  skills: [
    { name: "TypeScript" },
    { name: "React" },
    { name: "FastAPI" },
    { name: "Python" },
    { name: "LLM & RAG" },
  ],
  cardSummary:
    "Ships full products end to end with React, Flutter and FastAPI, plus LLM, RAG and NLP features.",
  workPeriods: [
    { start: "2015-06", end: "2019-07" },
    { start: "2021-05", end: null },
  ],
  socials: {
    linkedin: "https://www.linkedin.com/in/sowmipriya-rajendiran-9b6a0a11a",
    github: "https://github.com/sowmipriya",
  },
  versions: {
    v1,
  },
};

export default sowmipriyaConfig;
