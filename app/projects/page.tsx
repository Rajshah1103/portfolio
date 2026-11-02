import type { Metadata } from "next"
import Link from "next/link"
import { projects } from "@/lib/data"
import { ProjectsList } from "@/components/sections/projects-list"

export const metadata: Metadata = {
  title: "Projects — Raj Shah",
  description: "A closer look at what I've built — event-driven pipelines, dev tooling, and infrastructure projects.",
}

export default function ProjectsPage() {
  return (
    <main className="px-6">
      <div className="mx-auto max-w-2xl pt-28 pb-16">
        <Link
          href="/"
          className="text-xs font-mono text-muted-foreground hover:text-foreground transition-colors"
        >
          ← back
        </Link>

        <h1 className="mt-5 text-2xl font-semibold tracking-tight text-foreground">
          Projects
        </h1>
        <p className="mt-1 text-sm text-muted-foreground max-w-sm">
          Everything on GitHub worth a longer look.
        </p>

        <ProjectsList projects={projects} />
      </div>
    </main>
  )
}
