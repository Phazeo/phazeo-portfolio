/**
 * Job-search SEO for Sowmipriya's profile, applied while the page is mounted.
 * The shared ProfileSeo contract only covers title/description/og image, so the
 * keyword list is added here and restored on unmount.
 * No email or phone on purpose: only GitHub and LinkedIn are published.
 */
export const SEO_KEYWORDS = [
  // Target roles
  "Full-Stack Engineer",
  "Full-Stack Developer",
  "Software Engineer",
  "AI Engineer",
  "Machine Learning Engineer",
  "ML Engineer",
  "NLP Engineer",
  "LLM Engineer",
  "Generative AI Engineer",
  "Applied AI Engineer",
  "AI/ML Engineer",
  "Data Scientist",
  "Data Engineer",
  "Backend Engineer",
  "Python Developer",
  "React Developer",
  "TypeScript Developer",
  "Technical Co-founder",
  // Location and work mode
  "Paris",
  "Île-de-France",
  "France",
  "Remote",
  "Hybrid",
  "On-site",
  "Office-based",
  "Ingénieur Full-Stack",
  "Ingénieur IA",
  "Ingénieur Machine Learning",
  "Développeuse Full-Stack",
  "Data Scientist Paris",
  // Frontend and mobile
  "React",
  "TypeScript",
  "Next.js",
  "Flutter",
  // Backend and APIs
  "Python",
  "FastAPI",
  "Django",
  "Flask",
  "REST API",
  "GraphQL",
  "Stripe",
  // Data
  "PostgreSQL",
  "Supabase",
  "Redis",
  "BigQuery",
  "dbt",
  "SQL",
  "Airflow",
  "Kafka",
  "RabbitMQ",
  "ETL",
  "Data Pipelines",
  // AI and ML
  "LLM",
  "Large Language Models",
  "RAG",
  "Retrieval-Augmented Generation",
  "Embeddings",
  "Vector Search",
  "Similarity Search",
  "LLM Evaluation",
  "Prompt Engineering",
  "Context Engineering",
  "NLP",
  "Natural Language Processing",
  "Transformers",
  "BERT",
  "Longformer",
  "Fine-tuning",
  "Text Classification",
  "Computer Vision",
  "Recommender Systems",
  "MLflow",
  "MLOps",
  "AI Agents",
  "MCP",
  "Claude Code",
  // Cloud and infrastructure
  "GCP",
  "Google Cloud",
  "Cloud Run",
  "AWS",
  "Azure",
  "Docker",
  "Kubernetes",
  "Helm",
  "Terraform",
  "CI/CD",
  "GitHub Actions",
  "Datadog",
];

const KEYWORDS_SELECTOR = 'meta[name="keywords"]';

export function applyJobSearchSeo(): () => void {
  const existing = document.head.querySelector<HTMLMetaElement>(KEYWORDS_SELECTOR);
  const previous = existing?.getAttribute("content") ?? null;
  const keywords = existing ?? document.createElement("meta");
  keywords.name = "keywords";
  keywords.content = SEO_KEYWORDS.join(", ");
  if (!existing) {
    document.head.appendChild(keywords);
  }

  return () => {
    if (existing) {
      if (previous === null) {
        existing.removeAttribute("content");
      } else {
        existing.setAttribute("content", previous);
      }
    } else {
      keywords.remove();
    }
  };
}
