import type { CSSProperties } from "react"
import {
  siGo,
  siApachekafka,
  siApacheairflow,
  siTemporal,
  siOpensearch,
  siRedis,
  siPostgresql,
  siDocker,
  siKubernetes,
  siHelm,
  siArgo,
  siJenkins,
  siLinux,
  siPrometheus,
  siGrafana,
  siSentry,
  siMixpanel,
  siPython,
  siTypescript,
  siNginx,
  siMongodb,
  siLua,
  siRabbitmq,
  siJaeger,
  siFastapi,
  siDjango,
  siReact,
  siNextdotjs,
  siVite,
  siCelery,
  siJavascript,
  siOpenjdk,
  siSpringboot,
  siNodedotjs,
  siRedux,
  siTailwindcss,
  siRadixui,
  siAstro,
  siSwr,
  siMysql,
  siReactquery,
  siVitest,
  siClaude,
  siGithubcopilot,
} from "simple-icons"
import { cn } from "@/lib/utils"
import { customIcons } from "@/components/custom-icons"

type Icon = { path: string; hex: string }

const iconMap: Record<string, Icon> = {
  Go: siGo,
  Java: siOpenjdk,
  Python: siPython,
  TypeScript: siTypescript,
  JavaScript: siJavascript,
  Lua: siLua,
  React: siReact,
  "Next.js": siNextdotjs,
  Vite: siVite,
  Redux: siRedux,
  "TanStack Query": siReactquery,
  SWR: siSwr,
  "Tailwind CSS": siTailwindcss,
  "Radix UI": siRadixui,
  Astro: siAstro,
  FastAPI: siFastapi,
  Django: siDjango,
  "Spring Boot": siSpringboot,
  "Node.js": siNodedotjs,
  Celery: siCelery,
  Kafka: siApachekafka,
  "Apache Kafka": siApachekafka,
  RabbitMQ: siRabbitmq,
  Redis: siRedis,
  Airflow: siApacheairflow,
  Temporal: siTemporal,
  OpenSearch: siOpensearch,
  PostgreSQL: siPostgresql,
  MySQL: siMysql,
  MongoDB: siMongodb,
  Nginx: siNginx,
  Docker: siDocker,
  Kubernetes: siKubernetes,
  Helm: siHelm,
  "Argo CD": siArgo,
  Jenkins: siJenkins,
  Linux: siLinux,
  Prometheus: siPrometheus,
  Grafana: siGrafana,
  Loki: siGrafana,
  Tempo: siGrafana,
  Jaeger: siJaeger,
  Sentry: siSentry,
  Mixpanel: siMixpanel,
  Vitest: siVitest,
  "Claude Code": siClaude,
  Copilot: siGithubcopilot,
}

/** Relative luminance (WCAG) of a 6-digit hex colour, 0 (black) to 1 (white). */
function luminance(hex: string) {
  const [r, g, b] = [0, 2, 4]
    .map((i) => parseInt(hex.slice(i, i + 2), 16) / 255)
    .map((v) => (v <= 0.03928 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4))
  return 0.2126 * r + 0.7152 * g + 0.0722 * b
}

/**
 * Brand colours that are near-black (Kafka, Next.js, Django, ...) vanish on the dark
 * surface and near-white ones (JavaScript, Linux, ...) vanish on the light one.
 * For those, fall back to the theme foreground in the affected theme only.
 */
function iconColors(hex: string) {
  const l = luminance(hex)
  const brand = `#${hex}`
  return {
    light: l > 0.6 ? "var(--foreground)" : brand,
    dark: l < 0.12 ? "var(--foreground)" : brand,
  }
}

export function TechBadge({ name, className }: { name: string; className?: string }) {
  const custom = customIcons[name]
  const icon = custom ? undefined : iconMap[name]
  const colors = icon ? iconColors(icon.hex) : null

  return (
    <span
      className={cn(
        "inline-flex h-7 items-center gap-1.5 rounded-md border border-border/70 bg-muted/30 px-2",
        "text-xs font-mono text-foreground/90 transition-colors duration-150 hover:bg-muted/70 hover:border-border",
        className,
      )}
      style={
        colors
          ? ({ "--icon-light": colors.light, "--icon-dark": colors.dark } as CSSProperties)
          : undefined
      }
    >
      {custom && (
        <svg viewBox={custom.viewBox} className="size-3.5 shrink-0" aria-hidden>
          {custom.paths.map((p, i) => (
            <path key={i} fill={p.fill} d={p.d} />
          ))}
        </svg>
      )}
      {icon && (
        <svg
          viewBox="0 0 24 24"
          className="size-3.5 shrink-0 fill-[var(--icon-light)] dark:fill-[var(--icon-dark)]"
          aria-hidden
        >
          <path d={icon.path} />
        </svg>
      )}
      {name}
    </span>
  )
}
