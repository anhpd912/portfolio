export const TOOLKIT_SKILLS: string[] = [
  "Java 21 / 17",
  "Spring Boot 3",
  "Spring Cloud",
  "Apache Kafka",
  "Redis Sentinel (Redisson)",
  "Kubernetes (K8s)",
  "Docker",
  "Spring AI",
  "PostgreSQL + pgvector",
  "MariaDB (Partitioning)",
  "RabbitMQ",
  "Liquibase",
  "Resilience4j",
  "MinIO Object Storage",
  "ELK Stack",
  "Micrometer Tracing",
  "OAuth2 / JWT",
  "STOMP WebSocket",
  "Apache CXF (SOAP)",
  "TypeScript",
  "Python",
];

export const PROCESS_STEPS: { title: string; desc: string }[] = [
  {
    title: "Requirements",
    desc: "Clarify the domain, user stories, and non-functional requirements: throughput, latency budgets, and security constraints. Define strict acceptance criteria and SLA targets before writing code.",
  },
  {
    title: "Architecture",
    desc: "Design domain boundaries, anti-corruption layers (ACL), and integration gateways. Choose synchronous REST/SOAP or asynchronous event streaming (Kafka, RabbitMQ) and distributed locking mechanisms up front.",
  },
  {
    title: "API Design",
    desc: "Contract-first API design with OpenAPI/SOAP specifications, standardized error envelopes, and idempotency guarantees. Implement OAuth2, stateless JWT, and Resilience4j rate limiting.",
  },
  {
    title: "Implementation",
    desc: "Clean layered architecture with Spring Boot 3 & Java 21: thin controllers, robust services, partitioned MariaDB/PostgreSQL databases with Liquibase migrations, and Spring AI advisor chains.",
  },
  {
    title: "Testing & Observability",
    desc: "JUnit test suites covering happy paths and failure scenarios. Instrument non-blocking logging, distributed tracing (Micrometer X-Trace-Id), and ELK log aggregation.",
  },
  {
    title: "Deployment",
    desc: "Containerized Docker builds, Kubernetes (K8s) deployment pipelines with automated DB schema migrations, health probes, and graceful shutdown handling.",
  },
];
