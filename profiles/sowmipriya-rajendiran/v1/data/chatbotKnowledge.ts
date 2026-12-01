/**
 * Open-source chatbot knowledge base for portfolio "Ask about me" Q&A.
 * Answers are derived from portfolio content. No external API.
 */

export const BOT_NAME = "Sowmi Bot";
export const BOT_GREETING =
  'Hi! I\'m here to help you learn more about Sowmipriya. Ask about her experience, skills, projects, education, publications, or how to connect. Try: "What does she do?" or "Tell me about SOOHA".';

interface KnowledgeEntry {
  keywords: string[];
  answer: string;
}

const CONNECT =
  "The best way to reach Sowmipriya is through LinkedIn (linkedin.com/in/sowmipriya-rajendiran-9b6a0a11a) or GitHub (github.com/sowmipriya). Links are in the Contact section.";

export const KNOWLEDGE: KnowledgeEntry[] = [
  {
    keywords: [
      "who",
      "what does she do",
      "role",
      "title",
      "job",
      "profession",
      "occupation",
      "work as",
    ],
    answer:
      "Sowmipriya Rajendiran is a Full-Stack & AI/ML Engineer. She ships complete products (React/TypeScript, Flutter, FastAPI, PostgreSQL) and builds the LLM, RAG and NLP features that make them smart.",
  },
  {
    keywords: ["name", "who is she", "about sowmi", "about her", "summary"],
    answer:
      "Sowmipriya is a software engineer with 7+ years across software development, data and machine learning, based in the Paris region. She is technical co-founder of SOOHA and holds a Master's in Big Data and Data Science from CY Cergy Paris University.",
  },
  {
    keywords: ["where", "location", "based", "live", "city", "country", "paris", "france"],
    answer:
      "Sowmipriya is based in the Paris region, France, and is open to on-site, hybrid and remote roles.",
  },
  {
    keywords: [
      "contact",
      "email",
      "phone",
      "reach",
      "get in touch",
      "hire",
      "linkedin",
      "github",
      "connect",
    ],
    answer: CONNECT,
  },
  {
    keywords: ["experience", "work", "jobs", "career", "companies", "employed", "current role"],
    answer:
      "Current: Technical Co-founder at SOOHA (Feb 2026 to present) and Independent AI/ML Consultant (Feb 2025 to present). Previously: NLP ML Engineer at Adyoulike (OpenWeb), Data Scientist intern at KaisensData, Data Analyst at Latentview (BMW, Bisnode) and Software Developer at 91digital.",
  },
  {
    keywords: ["sooha", "co-founder", "cofounder", "startup", "skincare", "current job", "present"],
    answer:
      "At SOOHA she built a skincare recommendation platform end to end: React/TypeScript admin panel, Flutter app, FastAPI + Supabase backend, Stripe payments, auth, deep links and an offline-first cache. AI features include a RAG chatbot that explains the skin report, a computer-vision guided flow and embedding-based recommendations.",
  },
  {
    keywords: [
      "consultant",
      "freelance",
      "pareto",
      "alignerr",
      "telus",
      "imerit",
      "superannotate",
      "mindrift",
    ],
    answer:
      "As an independent AI/ML consultant (Pareto.AI, Alignerr, Telus, iMerit, SuperAnnotate, Mindrift) she reviews production Python code, builds rubric-based LLM evaluation pipelines and prepares ML code for batch deployment.",
  },
  {
    keywords: ["adyoulike", "openweb", "ad you like", "iab", "classifier", "longformer", "bert"],
    answer:
      "At Adyoulike (OpenWeb), Mar 2022 to Feb 2024, she built an IAB web-page classifier from crawling to batch inference, FastAPI services and Airflow pipelines with Redis and GCP, and fine-tuned BERT/Longformer models.",
  },
  {
    keywords: ["kaisens", "kaisensdata", "cyberbullying", "cyber bullying"],
    answer:
      "At KaisensData (May to Nov 2021) she designed a product's data pipeline architecture and built an NLP system to detect and track cyberbullying on social networks.",
  },
  {
    keywords: ["latentview", "bmw", "bisnode"],
    answer:
      "At Latentview Analytics (Nov 2017 to Jul 2019), consulting for BMW and Bisnode, she prepared vehicle and warranty data and built ML models to predict defects and failures.",
  },
  {
    keywords: ["91digital", "price", "crawler"],
    answer:
      "At 91digital (Jun 2015 to Aug 2017) she built a real-time price update algorithm (refresh every 2 to 5 minutes), large-scale crawlers, and payment and address detection models.",
  },
  {
    keywords: ["skills", "technologies", "tech stack", "tools", "expertise", "stack"],
    answer:
      "Frontend: TypeScript, React, Next.js, Flutter. Backend: Python, FastAPI, REST, GraphQL, Django. Data: PostgreSQL, Supabase, Redis, BigQuery, dbt, Airflow, Kafka. AI/ML: LLM apps, RAG, embeddings, BERT/Longformer, fine-tuning, MLflow. Infra: GCP, Docker, Kubernetes, Terraform, CI/CD.",
  },
  {
    keywords: ["full stack", "fullstack", "frontend", "backend", "react", "flutter", "fastapi"],
    answer:
      "On the full-stack side she builds React/TypeScript and Next.js front ends, Flutter mobile apps and FastAPI backends on PostgreSQL/Supabase, with auth, Stripe payments and CI/CD.",
  },
  {
    keywords: ["llm", "language model", "nlp", "rag", "ai", "machine learning", "ml"],
    answer:
      "On the AI side she works on LLM applications, RAG, embeddings and similarity search, LLM evaluation, and NLP with fine-tuned transformers (BERT, Longformer).",
  },
  {
    keywords: ["languages spoken", "french", "english", "tamil"],
    answer: "Languages: English (fluent), French (DELF B1), Tamil (native).",
  },
  {
    keywords: ["education", "degree", "university", "study", "master", "bachelor", "diploma"],
    answer:
      "Master's in Big Data and Data Science (CY Cergy Paris University, 2019 to 2021), Bachelor of Computer Science and Engineering (Anna University, 2011 to 2015), and DELF B1 (Exatice, Paris, 2024).",
  },
  {
    keywords: ["projects", "what has she built", "built", "portfolio"],
    answer:
      "Highlights: the SOOHA platform and its RAG skin-report assistant, content-based recommendations, the IAB web-page classifier, LLM evaluation pipelines, cyberbullying detection, predictive vehicle maintenance and a real-time price engine. See the Work section.",
  },
  {
    keywords: ["publications", "papers", "research", "published"],
    answer:
      "Two publications: social media use and healthcare risks (journal Work, 2021) and a deep learning emergency response system for injuries in physical education training (Emerald Publishing, 2020).",
  },
  {
    keywords: ["hello", "hi", "hey", "thanks", "thank you", "bye", "goodbye"],
    answer:
      "Happy to help! Ask me about Sowmipriya's experience, skills, projects or education, or how to connect with her.",
  },
  {
    keywords: ["help", "what can you do", "how does this work"],
    answer:
      "I answer questions about Sowmipriya from her portfolio. Try: 'What does she do?', 'Tell me about SOOHA', 'What is her stack?', 'Tell me about her projects' or 'How can I connect?'",
  },
];

/**
 * Normalize user message for matching: lowercase, trim, remove extra spaces.
 */
export function normalizeMessage(text: string): string {
  return (text || "").toLowerCase().trim().replace(/\s+/g, " ");
}

/**
 * Find the best matching answer for a user message (keyword-based).
 * Returns answer string or null if no match.
 */
export function getReply(userMessage: string): string | null {
  const normalized = normalizeMessage(userMessage);
  if (!normalized) {
    return null;
  }

  let bestMatch: string | null = null;
  let bestScore = 0;

  for (const entry of KNOWLEDGE) {
    let score = 0;
    for (const keyword of entry.keywords) {
      if (normalized.includes(keyword)) {
        score += keyword.length;
        if (
          normalized === keyword ||
          normalized.startsWith(`${keyword} `) ||
          normalized.endsWith(` ${keyword}`)
        ) {
          score += 10;
        }
      }
    }
    if (score > bestScore) {
      bestScore = score;
      bestMatch = entry.answer;
    }
  }

  return bestMatch;
}
