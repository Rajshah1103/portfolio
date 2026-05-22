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

export interface Expertise {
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
  {
    name: "kubestarter",
    description: "Kubernetes reference repo covering core concepts with working examples",
    longDescription:
      "Hands-on Kubernetes repo covering Pods, Deployments, Services, ConfigMaps, Secrets, Persistent Volumes, and cluster setup guides for Minikube, Kubeadm, and EKS.",
    tags: ["Kubernetes", "Docker"],
    githubUrl: "https://github.com/Rajshah1103/kubestarter",
  },
]

/* ── Tech Stack ───────────────────────────────────────────── */
export const techStack: TechCategory[] = [
  {
    name: "Languages",
    items: ["JavaScript", "TypeScript", "Python", "Java"],
  },
  {
    name: "Frontend",
    items: ["React", "Next.js", "Redux", "TanStack Query", "Tailwind CSS"],
  },
  {
    name: "Backend",
    items: ["FastAPI", "Django", "Spring Boot", "Node.js"],
  },
  {
    name: "Systems",
    items: ["Kafka", "Redis", "PostgreSQL", "MongoDB", "RabbitMQ"],
  },
  {
    name: "Infrastructure",
    items: ["Docker", "Kubernetes", "Prometheus", "Grafana"],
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

/* ── Distributed Systems Expertise ───────────────────────── */
export const distributedExpertise: Expertise[] = [
  {
    title: "Consensus & Replication",
    description:
      "Deep understanding of Raft and Paxos consensus algorithms, leader election, and log replication strategies.",
    icon: "GitMerge",
  },
  {
    title: "Event-Driven Architecture",
    description:
      "Designing event-sourced systems, CQRS pipelines, and choreography-based sagas with Kafka and schema registries.",
    icon: "Zap",
  },
  {
    title: "Distributed Caching",
    description:
      "Cache invalidation strategies, write-through vs. write-behind patterns, and managing cache stampede at scale.",
    icon: "Database",
  },
  {
    title: "Stream Processing",
    description:
      "Building stateful stream processors, windowing aggregations, and exactly-once delivery guarantees with Kafka Streams.",
    icon: "TrendingUp",
  },
  {
    title: "Fault Tolerance",
    description:
      "Circuit breakers, bulkheads, timeouts, retries, and graceful degradation patterns for high-availability systems.",
    icon: "Shield",
  },
  {
    title: "Observability & Tracing",
    description:
      "Distributed tracing with OpenTelemetry, SLO-based alerting, and building dashboards that answer the right questions.",
    icon: "BarChart2",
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
    tags: ["Python", "FastAPI", "Kafka", "Redis", "React", "TypeScript", "Prometheus", "Grafana", "Docker"],
    bullets: [
      "Led performance optimization initiative reducing FCP and LCP by ~76% (2.5s → 0.6s), improving Core Web Vitals from Needs Improvement to Good.",
      "Built async processing pipelines for reports, analytics, and notifications, reducing processing time by 40%.",
      "Implemented Temporal workflows to replace hardcoded business logic with configurable, scalable orchestration.",
      "Built Payment Page creation and edit system enabling self-serve configuration, cutting setup time by ~60%.",
      "Developed event-driven communication layer using Kafka for reliable async processing across services.",
      "Reduced redundant API calls by ~30% by introducing SWR and TanStack Query for caching and data fetching.",
      "Integrated observability stack — Prometheus, Grafana, Sentry, and Mixpanel — across services for monitoring and analytics.",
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
      "Built REST APIs with FastAPI and Django for internal tooling and reporting.",
      "Developed reusable UI component library using Atomic Design principles, improving development speed and consistency.",
      "Built dynamic dashboards with real-time data rendering, filtering, and multi-dimension reporting.",
      "Maintained code quality using Git workflows, pre-commit hooks, and structured deployment practices.",
    ],
  },
]
