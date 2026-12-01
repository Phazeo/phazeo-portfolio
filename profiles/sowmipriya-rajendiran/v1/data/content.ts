/**
 * Portfolio content for Sowmipriya Rajendiran (v1).
 * Every section component reads from here so copy lives in one place.
 * Contact is intentionally limited to GitHub and LinkedIn: no email, no phone.
 */

export const PROFILE = {
  firstName: "Sowmipriya",
  lastName: "Rajendiran",
  role: "Full-Stack & AI/ML Engineer",
  location: "Paris, France",
  linkedin: "https://www.linkedin.com/in/sowmipriya-rajendiran-9b6a0a11a",
  github: "https://github.com/sowmipriya",
};

export const NAV_ITEMS = [
  { label: "About", href: "#about" },
  { label: "Experience", href: "#experience" },
  { label: "Skills", href: "#skills" },
  { label: "Work", href: "#projects" },
  { label: "Research", href: "#publications" },
  { label: "Contact", href: "#contact" },
];

export const ABOUT_PARAGRAPHS = [
  "I'm a software engineer with over seven years across software development, data and machine learning. I like owning the whole path: the interface people touch, the APIs and data underneath, and the models that make the product smart.",
  "As technical co-founder of SOOHA, I designed and shipped a full product from specification to production: a React/TypeScript admin panel, a Flutter mobile app and a FastAPI + PostgreSQL backend, with authentication, Stripe payments and AI features built in.",
  "Before that I built NLP systems in production at Adyoulike (OpenWeb), fine-tuning transformers and running text pipelines at scale. Today I also work as an independent AI/ML consultant on LLM evaluation and code review.",
];

export const FOCUS_AREAS = ["Full-stack", "LLM & RAG", "NLP", "ML Engineering", "Data Pipelines"];

export const SPOKEN_LANGUAGES = [
  { name: "English", level: "Fluent" },
  { name: "French", level: "DELF B1" },
  { name: "Tamil", level: "Native" },
];

export const STATS = [
  { value: "7+", label: "years building" },
  { value: "1", label: "product co-founded" },
  { value: "2", label: "publications" },
];

export type Education = {
  id: string;
  period: string;
  degree: string;
  institution: string;
  location: string;
};

export const EDUCATION: Education[] = [
  {
    id: "delf-french",
    period: "2024",
    degree: "DELF B1, French language diploma",
    institution: "Exatice",
    location: "Paris, France",
  },
  {
    id: "masters-big-data",
    period: "2019 to 2021",
    degree: "Master's in Big Data and Data Science",
    institution: "CY Cergy Paris University",
    location: "France",
  },
  {
    id: "bachelors-cse",
    period: "2011 to 2015",
    degree: "Bachelor of Computer Science and Engineering",
    institution: "Anna University",
    location: "India",
  },
];

export type Experience = {
  id: string;
  title: string;
  company: string;
  location: string;
  period: string;
  note?: string;
  points: string[];
};

export const EXPERIENCE: Experience[] = [
  {
    id: "sooha",
    title: "Technical Co-founder",
    company: "SOOHA",
    location: "Paris",
    period: "Feb 2026 to Present",
    points: [
      "Designed and built a skincare recommendation platform end to end: React/TypeScript admin panel, Flutter mobile app, and a FastAPI + Supabase (PostgreSQL) backend.",
      "Own the architecture and stack decisions, authentication, Stripe payments, deep links and an offline-first cache.",
      "Built a RAG chatbot that explains the skin report, a guided conversational flow calling a computer vision model, and embedding-based recommendations.",
    ],
  },
  {
    id: "consultant",
    title: "Independent AI/ML Consultant",
    company: "Pareto.AI, Alignerr, Telus, iMerit & more",
    location: "Remote",
    period: "Feb 2025 to Present",
    points: [
      "Review production Python code on Software Engineering and Machine Learning tracks.",
      "Build LLM evaluation pipelines, scoring model answers on structured rubrics with calibrated standards across reviewers.",
      "Debug ML code and prepare it for deployment in batch processing pipelines.",
    ],
  },
  {
    id: "adyoulike-openweb",
    title: "NLP Machine Learning Engineer",
    company: "Adyoulike (OpenWeb)",
    location: "Paris",
    period: "Mar 2022 to Feb 2024",
    points: [
      "Built an IAB web-page classifier for ad targeting end to end, from crawling to batch inference in production.",
      "Built FastAPI services and Airflow-orchestrated pipelines processing unstructured text at scale, with Redis and GCP storage.",
      "Fine-tuned BERT-based transformers, including Longformer, and served models through APIs with production monitoring.",
    ],
  },
  {
    id: "kaisens-data",
    title: "Data Scientist (Intern)",
    company: "KaisensData",
    location: "Paris",
    period: "May 2021 to Nov 2021",
    points: [
      "Designed the data pipeline architecture of an internal product.",
      "Built an NLP system to detect and track cyberbullying on social networks.",
    ],
  },
  {
    id: "latentview-analytics",
    title: "Data Analyst",
    company: "Latentview Analytics",
    location: "India",
    period: "Nov 2017 to Jul 2019",
    note: "Consultant for BMW and Bisnode",
    points: [
      "Combined and prepared vehicle and warranty data, and built machine learning models to predict defects and failures.",
    ],
  },
  {
    id: "91digital",
    title: "Software Developer",
    company: "91digital Web Pvt Ltd",
    location: "India",
    period: "Jun 2015 to Aug 2017",
    points: [
      "Built a real-time price update algorithm (refresh every 2 to 5 minutes) and large-scale multi-source crawlers.",
      "Built payment and address detection models, from training and testing to performance optimisation.",
    ],
  },
];

export type SkillCard = { name: string; glyph: string; category: string; tint: string };

/** Featured tools shown as floating cards. */
export const SKILL_CARDS: SkillCard[] = [
  { name: "TypeScript", glyph: "Ts", category: "Frontend", tint: "#3178c6" },
  { name: "React", glyph: "Re", category: "Frontend", tint: "#1f9fc4" },
  { name: "Next.js", glyph: "Nx", category: "Frontend", tint: "#5a5f6e" },
  { name: "Flutter", glyph: "Fl", category: "Mobile", tint: "#2a8fd6" },
  { name: "Python", glyph: "Py", category: "Backend · ML", tint: "#3b6fd8" },
  { name: "FastAPI", glyph: "Fa", category: "APIs", tint: "#0f9a8a" },
  { name: "PostgreSQL", glyph: "Pg", category: "Database", tint: "#3a6aa8" },
  { name: "Supabase", glyph: "Sb", category: "Backend", tint: "#2f9e64" },
  { name: "Transformers", glyph: "Tf", category: "NLP", tint: "#d39a12" },
  { name: "RAG", glyph: "Rg", category: "LLM apps", tint: "#8a55d6" },
  { name: "Airflow", glyph: "Af", category: "Pipelines", tint: "#2a9bc4" },
  { name: "Docker", glyph: "Dk", category: "Infra", tint: "#2496ed" },
  { name: "Kubernetes", glyph: "K8", category: "Infra", tint: "#326ce5" },
  { name: "GCP", glyph: "Gc", category: "Cloud", tint: "#e0782b" },
];

export const SKILL_GROUPS = [
  { id: "frontend", label: "Frontend", skills: ["TypeScript", "React", "Next.js", "Flutter"] },
  {
    id: "backend",
    label: "Backend & APIs",
    skills: ["Python", "FastAPI", "REST", "GraphQL", "Django", "Flask", "Auth", "Stripe"],
  },
  {
    id: "ai-ml",
    label: "AI & ML",
    skills: [
      "LLM apps",
      "RAG",
      "Embeddings",
      "LLM evaluation",
      "BERT",
      "Longformer",
      "Fine-tuning",
      "MLflow",
    ],
  },
  {
    id: "data",
    label: "Databases",
    skills: ["PostgreSQL", "Supabase", "MySQL", "Redis", "BigQuery", "dbt"],
  },
  {
    id: "pipelines",
    label: "Queues & Pipelines",
    skills: ["Airflow", "Kafka", "RabbitMQ", "ETL", "Batch processing"],
  },
  {
    id: "cloud",
    label: "Cloud & Infra",
    skills: ["GCP", "Docker", "Kubernetes", "Helm", "Terraform", "GitHub Actions", "AWS", "Azure"],
  },
  {
    id: "quality",
    label: "Quality & Ops",
    skills: ["Unit & integration tests", "Code review", "Datadog", "Git"],
  },
  {
    id: "agents",
    label: "Building with agents",
    skills: ["Claude Code", "Codex", "MCP servers", "Context engineering"],
  },
];

export type ProjectCategory = "ai" | "fullstack" | "data";

export const PROJECT_TABS: { id: ProjectCategory; label: string }[] = [
  { id: "ai", label: "AI & LLM" },
  { id: "fullstack", label: "Full-stack" },
  { id: "data", label: "Data & ML" },
];

export type Project = {
  id: string;
  title: string;
  context: string;
  place: string;
  year: string;
  category: ProjectCategory;
  description: string;
  impact: string;
  tags: string[];
};

export const PROJECTS: Project[] = [
  {
    id: "sooha-rag",
    title: "Skin Report RAG Assistant",
    context: "SOOHA",
    place: "Paris, France",
    year: "2026",
    category: "ai",
    description:
      "A RAG chatbot that answers user questions and explains each skin report, plus a guided conversational flow that calls a computer vision model and produces structured reports.",
    impact: "Turns a model's output into answers people actually understand",
    tags: ["RAG", "LLM", "Computer Vision", "FastAPI"],
  },
  {
    id: "iab-content-classifier",
    title: "IAB Web-Page Classifier",
    context: "Adyoulike (OpenWeb)",
    place: "Paris, France",
    year: "2023",
    category: "ai",
    description:
      "End-to-end classification for ad targeting: crawling, text processing and fine-tuned Longformer / BERT models running batch inference in production.",
    impact: "Automated categorisation of web pages at scale",
    tags: ["Longformer", "BERT", "Airflow", "GCP"],
  },
  {
    id: "llm-evaluation",
    title: "LLM Evaluation Pipelines",
    context: "Independent consulting",
    place: "Remote",
    year: "2025",
    category: "ai",
    description:
      "Rubric-based scoring of model answers with calibrated standards across reviewers, open-ended prompt design, and production Python code review.",
    impact: "Reliable quality signals for model training",
    tags: ["LLM evaluation", "Prompting", "Python"],
  },
  {
    id: "sooha-platform",
    title: "SOOHA Platform",
    context: "Technical co-founder",
    place: "Paris, France",
    year: "2026",
    category: "fullstack",
    description:
      "A skincare recommendation platform from spec to production: React/TypeScript admin panel, Flutter mobile app and a FastAPI + Supabase backend with auth, Stripe payments, deep links and an offline-first cache.",
    impact: "A full product shipped end to end",
    tags: ["React", "TypeScript", "Flutter", "FastAPI", "Supabase", "Stripe"],
  },
  {
    id: "sooha-recs",
    title: "Content-Based Recommendations",
    context: "SOOHA",
    place: "Paris, France",
    year: "2026",
    category: "fullstack",
    description:
      "Product recommendations built from product tags, skin type and skin concerns, using embeddings and similarity search inside the platform backend.",
    impact: "Personalised suggestions for every skin profile",
    tags: ["Embeddings", "Similarity search", "PostgreSQL"],
  },
  {
    id: "text-services",
    title: "Production Text Services",
    context: "Adyoulike (OpenWeb)",
    place: "Paris, France",
    year: "2023",
    category: "fullstack",
    description:
      "FastAPI services and pipelines processing unstructured text at scale, orchestrated with Airflow, backed by Redis and GCP storage, with models served through APIs and monitored in production.",
    impact: "Models reliably available to data and platform teams",
    tags: ["FastAPI", "Airflow", "Redis", "GCP"],
  },
  {
    id: "cyber-bullying-detection",
    title: "Cyberbullying Detection",
    context: "KaisensData",
    place: "Paris, France",
    year: "2021",
    category: "data",
    description:
      "An NLP system that detects and tracks cyberbullying on social networks, on top of a data pipeline architecture designed for an internal product.",
    impact: "Safer online spaces through automated detection",
    tags: ["NLP", "Machine Learning", "Pipelines"],
  },
  {
    id: "predictive-vehicle-maintenance",
    title: "Predictive Vehicle Maintenance",
    context: "Latentview · BMW",
    place: "India",
    year: "2018",
    category: "data",
    description:
      "Vehicle and warranty data combined and prepared to train machine learning models that predict defects and failures.",
    impact: "Proactive maintenance instead of reactive repairs",
    tags: ["Machine Learning", "Data prep", "Python"],
  },
  {
    id: "realtime-price-update",
    title: "Real-Time Price Engine",
    context: "91digital",
    place: "India",
    year: "2016",
    category: "data",
    description:
      "A price update algorithm refreshing every 2 to 5 minutes, fed by large-scale multi-source crawlers, alongside payment and address detection models.",
    impact: "Accurate pricing data for e-commerce operations",
    tags: ["Python", "Crawlers", "Real-time"],
  },
];

export const PUBLICATIONS = [
  {
    id: "social-media-healthcare-risks",
    tag: "Journal · Work",
    title:
      "Unprofessional Problems and Potential Healthcare Risks in Individual's Social Media Use",
    publisher: "Work journal · indexed by the National Institutes of Health",
    date: "January 2021",
  },
  {
    id: "emergency-response-deep-learning",
    tag: "Deep learning",
    title:
      "An Emergency Response System Created to Combat Injuries During Physical Education Training Using Deep Learning",
    publisher: "Emerald Publishing",
    date: "November 2020",
  },
];

/** Greetings for the opening preloader: her own languages first. */
export const GREETINGS = ["Hello", "Bonjour", "வணக்கம்", "Hola", "Ciao", "Hallo", "Olá", "Namaste"];

export const SERVICES = [
  {
    id: "fullstack",
    title: "Full-stack products",
    body: "Complete web and mobile products from specification to production: React and TypeScript front ends, Flutter apps and FastAPI backends on PostgreSQL, with auth, payments and CI/CD.",
  },
  {
    id: "ai",
    title: "AI & LLM features",
    body: "RAG assistants, embeddings and similarity search, LLM evaluation and fine-tuned transformers, designed to be measurable and useful rather than demos.",
  },
  {
    id: "data",
    title: "Data & ML pipelines",
    body: "Airflow-orchestrated pipelines, batch inference and production NLP services on GCP, monitored and built to keep running.",
  },
];

/** Projects shown on the home page. */
export const FEATURED_PROJECT_IDS = [
  "sooha-platform",
  "sooha-rag",
  "iab-content-classifier",
  "llm-evaluation",
];
