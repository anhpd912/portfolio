export type Project = {
  id: string;
  title: string;
  description: string;
  tech: string[];
  role?: string;
  period?: string;
  highlights?: string[];
  href?: string;
  repo?: string;
  accent?: "yellow" | "blue" | "orange" | "red" | "green" | "raised";
  /** Single-letter monogram shown as the panel's watermark. */
  letter: string;
  /** Background gradient for the hover-expand project panel. */
  gradient: string;
  /** Short category label shown above the title in the panel. */
  category: string;
};

export const projects: Project[] = [
  {
    id: "starlink-management",
    title: "Starlink Platform",
    category: "Satellite & BSS Gateway",
    letter: "S",
    gradient: "linear-gradient(135deg,#0a1931,#185a9d)",
    description:
      "Enterprise platform managing satellite internet provisioning, telemetry synchronization, and service lifecycle for SME and Maritime enterprise clients; serving as the integration bridge between Viettel BSS and US Starlink Enterprise API V2.",
    role: "Backend & Systems Integration Engineer · Viettel Telecom",
    period: "08/2026 - Present",
    highlights: [
      "Adapter Gateway interfacing with Starlink API V2 via OAuth2; enforced strict rate limiting (250 req/min) and Resilience4j circuit breakers",
      "Apache CXF SOAP Server (Java 21, Spring Boot 3.3) exposing core provisioning endpoints to Viettel BSS channels with transactional idempotency",
      "Asynchronous worker engine utilizing Redisson Distributed Locks and Apache Kafka for high-frequency telemetry and terminal metrics",
      "MariaDB 11 schemas with monthly table partitioning; automated Liquibase 4.29.2 migrations in Kubernetes Job pipelines",
    ],
    tech: ["Java 21", "Spring Boot 3.3", "Apache Kafka", "Redis Sentinel", "MariaDB 11", "Liquibase", "Kubernetes", "Resilience4j"],
    accent: "blue",
  },
  {
    id: "counter-kiosk-system",
    title: "Counter & Kiosk System",
    category: "Telecom Microservices & ACL",
    letter: "K",
    gradient: "linear-gradient(135deg,#1f1c2c,#4a3f6b)",
    description:
      "Microservices Backend acting as a Façade / Anti-Corruption Layer (ACL), standardizing communication protocols between modern kiosk/teller applications (REST, WebSocket STOMP) and legacy core BCCS systems (SOAP 1.1, WS-Security).",
    role: "Java Backend Developer · Viettel Telecom",
    period: "08/2026 - Present",
    highlights: [
      "Atomic Redis CAS (Compare-And-Swap) buffering mechanism with up to 5 retries to buffer multi-party digital signatures",
      "Real-time task orchestration module using STOMP over WebSocket with Distributed Redis Broker for live teller-kiosk coordination",
      "Direct MinIO object storage for contracts, signatures, and eKYC photos via pre-signed URLs",
      "Non-blocking KpiLogFilter (Async JdbcTemplate, MDC) and Micrometer Tracing (X-Trace-Id) with ELK stack for end-to-end tracing",
    ],
    tech: ["Spring Boot", "Spring Cloud", "Redis CAS", "STOMP WebSocket", "MinIO", "Kafka", "ELK Stack", "Resilience4j"],
    accent: "raised",
  },
  {
    id: "satori-nihongo",
    title: "SatoriNihongo",
    category: "AI Japanese Learning Platform",
    letter: "J",
    gradient: "linear-gradient(135deg,#131a45,#3b1f66)",
    description:
      "JLPT N5-N1 learning platform on a 13-module Spring Boot 3.3 architecture: agentic RAG curriculum ingestion from scanned PDFs, document-grounded AI tutor, and pronunciation assessment.",
    role: "Backend Developer · Team of 5",
    period: "01/2026 - 05/2026",
    highlights: [
      "Agentic RAG curriculum import: Google Document AI OCR with GPT-4o Vision fallback and Corrective/Self-RAG grounding",
      "Document-grounded AI tutor: hybrid retrieval (dense HNSW + sparse pg_trgm fused with RRF) plus HyDE",
      "Live SSE streaming chat via Spring AI advisor chain and mission-based AI roleplay sessions",
      "Pronunciation assessment via Azure Speech / SpeechSuper; schema-per-module decoupled architecture",
    ],
    tech: ["Spring Boot 3.3.5", "Spring AI", "pgvector", "Redis", "OpenAI GPT-4o", "Docker"],
    repo: "https://github.com/ThuyetTVHE186110/satori-learning-support-application-backend",
    accent: "blue",
  },
  {
    id: "cognitive-lab",
    title: "Cognitive Lab",
    category: "AI Document Learning Platform",
    letter: "C",
    gradient: "linear-gradient(135deg,#0e2547,#0f4159)",
    description:
      "Solo full-stack RAG system enabling users to upload documents and interact through AI-assisted chat, progressive quizzes, and async roadmaps streamed live over SSE.",
    role: "Full-stack Developer · Solo",
    period: "05/2026 - Present",
    highlights: [
      "Chunked upload pipeline: MinIO → RabbitMQ → Apache Tika → TokenTextSplitter → pgvector embedding",
      "Per-document RAG chat via QuestionAnswerAdvisor and pgvector cosine similarity",
      "Async quiz & roadmap generation on RabbitMQ with live SSE streaming to client",
      "Stateless JWT auth with rotating refresh tokens and Redis-backed rate limiting",
    ],
    tech: ["Spring AI", "RabbitMQ", "MinIO", "Ollama", "PostgreSQL", "JWT"],
    repo: "https://github.com/anhpd912/cognitive-lab-server",
    accent: "yellow",
  },
  {
    id: "portfolio",
    title: "Portfolio v1",
    category: "Neobrutalist Developer Site",
    letter: "P",
    gradient: "linear-gradient(135deg,#2c1d4f,#14294f)",
    description:
      "Next.js 16 single-page portfolio with a hand-built neobrutalist design-token system, viewport-aware lazy rendering, and static export to GitHub Pages.",
    role: "Solo Developer",
    highlights: [
      "Custom Tailwind v4 token system (color, spacing, motion, hard-shadow) driving a neobrutalist look",
      "Viewport-aware lazy rendering with content-visibility for performance",
      "Fully responsive with accessible high-contrast focus states and WCAG 2.2 AA compliance",
    ],
    tech: ["Next.js 16", "React 19", "Tailwind v4", "TypeScript"],
    href: "https://anhpd912.github.io/portfolio/",
    repo: "https://github.com/anhpd912/portfolio",
    accent: "green",
  },
];

export const CONTACT_EMAIL = "pdanh.work@gmail.com";
export const CONTACT_PHONE = "0867806182";
export const CV_FILENAME = "CV_Java (1).pdf";

export function getCvHref(): string {
  const base = process.env.NEXT_PUBLIC_BASE_PATH ?? "";
  return `${base}/cv/${encodeURIComponent(CV_FILENAME)}`;
}

export const SOCIAL_LINKS: { label: string; href: string }[] = [
  { label: "GitHub", href: "https://github.com/anhpd912" },
  { label: "LinkedIn", href: "https://linkedin.com/in/anhpd9/" },
  { label: "Email", href: `mailto:${CONTACT_EMAIL}` },
  { label: "Phone", href: `tel:${CONTACT_PHONE}` },
];
