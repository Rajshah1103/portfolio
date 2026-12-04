export const EMAIL = "shahraj.1103@gmail.com"
export const GITHUB_URL = "https://github.com/Rajshah1103"
export const DOCS_URL = "https://rajshah1103.github.io"
export const LINKEDIN_URL = "https://linkedin.com/in/raj-shah-917ab6228"

export interface Project {
  name: string
  description: string
  longDescription: string
  tags: string[]
  githubUrl: string
  highlight?: boolean
}

export interface TechCategory {
  name: string
  items: string[]
}

export interface Principle {
  title: string
  description: string
  icon: string
}

export interface Article {
  title: string
  date: string
  summary: string
  url: string
}

export interface Experience {
  company: string
  role: string
  period: string
  shortPeriod: string
  location: string
  shortLocation: string
  tags: string[]
  bullets: string[]
}

/* ── Projects ─────────────────────────────────────────────── */
export const projects: Project[] = [
  {
    name: "email-engine-kafka",
    description: "Event-driven email pipeline with DLQ, retry semantics, and manual offset management",
    longDescription:
      "Production-shaped Kafka pipeline for email processing. Uses manual consumers and producers, explicit offset commits, key-based partitioning, and retry-via-topic routing. Focus is correctness under failure — not feature completeness.",
    tags: ["Kafka", "Java"],
    githubUrl: "https://github.com/Rajshah1103/email-engine-kafka",
    highlight: true,
  },
  {
    name: "PullMate",
    description: "Cross-platform CLI that keeps all your git repos in sync automatically",
    longDescription:
      "npm-published CLI tool that pulls all configured repos on startup and on schedule. Syncs every local branch (not just the checked-out one), sends desktop notifications on change or failure, and skips dirty repos safely. Ships with a live terminal dashboard and weekly sync stats.",
    tags: ["TypeScript", "Docker"],
    githubUrl: "https://github.com/Rajshah1103/PullMate",
    highlight: true,
  },
  {
    name: "webhook-engine",
    description: "Reliable webhook delivery service built in Java",
    longDescription:
      "Webhook delivery engine with retry logic and failure handling. Built to explore reliable async delivery patterns.",
    tags: ["Kafka", "Java"],
    githubUrl: "https://github.com/Rajshah1103/webhook-engine",
  },
]

/* ── Tech Stack ───────────────────────────────────────────── */
export const techStack: TechCategory[] = [
  {
    name: "Languages",
    items: ["Python", "Go", "Java", "TypeScript", "JavaScript"],
  },
  {
    name: "Frameworks",
    items: ["React", "Next.js", "FastAPI", "Django", "Spring Boot", "Node.js", "Astro"],
  },
  {
    name: "Tools",
    items: [
      "Kafka", "RabbitMQ", "Redis", "gRPC", "PostgreSQL", "MySQL", "MongoDB", "OpenSearch",
      "Airflow", "Temporal", "Docker", "Kubernetes", "Helm", "Argo CD", "Jenkins", "AWS",
      "Prometheus", "Grafana", "Loki", "Tempo", "Sentry", "Vite",
    ],
  },
]

/* ── Engineering Philosophy ───────────────────────────────── */
export const philosophy: Principle[] = [
  {
    title: "Simplicity scales",
    description:
      "Complex systems emerge from simple, well-defined primitives. A clean interface composes better than a clever one.",
    icon: "Layers",
  },
  {
    title: "Observability first",
    description:
      "A system you can't observe is a system you can't trust. Instrumentation is not optional — it's load-bearing.",
    icon: "Activity",
  },
  {
    title: "Failure is nominal",
    description:
      "Design for failure as the expected state, not the exception. Every service should know what to do when its dependencies misbehave.",
    icon: "Shield",
  },
  {
    title: "Clarity over cleverness",
    description:
      "Code is read far more often than it's written. The most valuable line you can write is the one the next engineer won't need to ask about.",
    icon: "BookOpen",
  },
]

/* ── Writing ──────────────────────────────────────────────── */
export const writing: Article[] = [
  {
    title: "Understanding Distributed Transactions: The Saga Pattern",
    date: "Apr 2025",
    summary:
      "How to maintain data consistency across microservices without distributed locks — using compensating transactions and idempotency.",
    url: "#",
  },
  {
    title: "Building a Rate Limiter with Redis: Token Bucket Deep Dive",
    date: "Feb 2025",
    summary:
      "A practical walk-through of implementing token bucket rate limiting using Redis atomic Lua scripts.",
    url: "#",
  },
  {
    title: "Kafka Consumer Groups: Rebalancing Under Load",
    date: "Dec 2024",
    summary:
      "What happens to your throughput during a rebalance, and how to minimize disruption in production Kafka clusters.",
    url: "#",
  },
  {
    title: "Why I Stopped Using ORMs for High-Throughput Services",
    date: "Oct 2024",
    summary:
      "The hidden cost of abstraction when you need predictable query plans, and what to use instead.",
    url: "#",
  },
]

/* ── Experience ───────────────────────────────────────────── */
export const experience: Experience[] = [
  {
    company: "GrayQuest Education Finance",
    role: "Software Engineer (SDE-1)",
    period: "Sep 2024 – Present",
    shortPeriod: "Sep 24 – Now",
    location: "Mumbai, India (Hybrid)",
    shortLocation: "Mumbai, IN",
    tags: ["Python", "Go", "FastAPI", "Django", "Kafka", "Airflow", "Kubernetes", "Docker"],
    bullets: [
      "Migrated the Payment Pages backend from Python to Go (an I/O-bound service): CPU down 30%, p95 latency down from 700 ms to 380 ms.",
      "Used Kafka for async processing and high-throughput workloads, with reliable delivery.",
      "Optimized code and queries (removed N+1, added indexes, caching): p95 API latency down from 600 ms to 465 ms.",
      "Built async and Airflow pipelines for reports and stats (3K–4.5K/day): processing down 40%, dashboards ~30% faster.",
      "Integrated OpenSearch for search and Temporal workflows to replace hardcoded business logic.",
      "Set up Prometheus, Grafana, Loki, Tempo and Sentry for metrics, logs and traces, speeding up debugging.",
      "Built payment, admissions and Payments Workflow backends: cut manual effort 45–50%, turnaround 60%, collection time 50%.",
      "Built FastAPI and Django APIs with RBAC and caching; used gRPC for service-to-service communication.",
      "Built Podyard in Go, an EKS cluster visibility tool with Slack alerts, used by GQ teams for cluster management.",
      "Helped migrate EC2 to EKS (Docker images, Jenkins, Helm, Argo CD, separate CI and CD) and set up Backstage and Git Flow.",
      "Led FMS frontend performance work: Lighthouse 54 to 99, FCP 6.9 s to 0.7 s, main JS bundle down 82%.",
      "Wrote 5 AI agent skills (incl. a Claude Code skill-routing hook) and use AI to generate tests and automate repetitive work.",
    ],
  },
  {
    company: "GrayQuest Education Finance",
    role: "SDE Intern",
    period: "Dec 2023 – Sep 2024",
    shortPeriod: "Dec 23 – Sep 24",
    location: "Mumbai, India (Hybrid)",
    shortLocation: "Mumbai, IN",
    tags: ["React", "TypeScript", "JavaScript", "FastAPI", "Django", "Python"],
    bullets: [
      "Built REST APIs using FastAPI and Django for internal tools.",
      "Implemented reporting and filtering systems for internal dashboards.",
      "Maintained code quality using Git workflows and pre-commit hooks.",
    ],
  },
]
