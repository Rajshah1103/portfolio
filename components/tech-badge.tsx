import {
  siGo,
  siApachekafka,
  siRedis,
  siPostgresql,
  siDocker,
  siKubernetes,
  siPrometheus,
  siGrafana,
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
  siMysql,
} from "simple-icons"

const iconMap: Record<string, { path: string; hex: string }> = {
  Go: siGo,
  Kafka: siApachekafka,
  "Apache Kafka": siApachekafka,
  Redis: siRedis,
  PostgreSQL: siPostgresql,
  Docker: siDocker,
  Kubernetes: siKubernetes,
  Prometheus: siPrometheus,
  Grafana: siGrafana,
  Python: siPython,
  TypeScript: siTypescript,
  Nginx: siNginx,
  MongoDB: siMongodb,
  Lua: siLua,
  RabbitMQ: siRabbitmq,
  Jaeger: siJaeger,
  FastAPI: siFastapi,
  Django: siDjango,
  React: siReact,
  "Next.js": siNextdotjs,
  Vite: siVite,
  Celery: siCelery,
  JavaScript: siJavascript,
  Java: siOpenjdk,
  "Spring Boot": siSpringboot,
  "Node.js": siNodedotjs,
  Redux: siRedux,
  "Tailwind CSS": siTailwindcss,
  MySQL: siMysql,
}

function hexToRgba(hex: string, alpha: number) {
  const r = parseInt(hex.slice(0, 2), 16)
  const g = parseInt(hex.slice(2, 4), 16)
  const b = parseInt(hex.slice(4, 6), 16)
  return `rgba(${r}, ${g}, ${b}, ${alpha})`
}

export function TechBadge({ name }: { name: string }) {
  const icon = iconMap[name]
  if (!icon) return null

  const color = `#${icon.hex}`
  const borderColor = hexToRgba(icon.hex, 0.35)
  const bgColor = hexToRgba(icon.hex, 0.07)

  return (
    <span
      title={name}
      className="inline-flex items-center justify-center p-1 rounded border border-dashed transition-opacity duration-150 hover:opacity-80"
      style={{ borderColor, backgroundColor: bgColor }}
    >
      <svg
        viewBox="0 0 24 24"
        className="size-4 shrink-0"
        style={{ fill: color }}
        aria-hidden
      >
        <path d={icon.path} />
      </svg>
    </span>
  )
}
