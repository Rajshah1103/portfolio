"use client"

import { useMemo, useState } from "react"
import { motion } from "framer-motion"
import { fadeUp, staggerContainer } from "@/lib/animations"
import type { Project } from "@/lib/data"
import { GithubIcon } from "@/components/icons"
import { TagFilter } from "@/components/motion/tag-filter"
import { ProjectTerminal } from "@/components/project-terminal"

const ALL = "All"

export function ProjectsList({ projects }: { projects: Project[] }) {
  const [activeTag, setActiveTag] = useState(ALL)

  const tags = useMemo(
    () => [ALL, ...Array.from(new Set(projects.flatMap((p) => p.tags)))],
    [projects],
  )
  const filtered = useMemo(
    () => (activeTag === ALL ? projects : projects.filter((p) => p.tags.includes(activeTag))),
    [projects, activeTag],
  )

  return (
    <div className="mt-10">
      <TagFilter options={tags} active={activeTag} onChange={setActiveTag} />

      <motion.div
        key={activeTag}
        variants={staggerContainer}
        initial="hidden"
        animate="visible"
        className="mt-6 divide-y divide-border/30"
      >
      {filtered.map((project) => (
        <motion.div key={project.name} variants={fadeUp} className="group py-6 first:pt-0">
          <div className="flex items-baseline justify-between gap-3">
            <p className="text-sm font-medium text-foreground group-hover:text-primary transition-colors duration-200">
              {project.name}
            </p>
            <a
              href={project.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`${project.name} on GitHub`}
              className="shrink-0 inline-flex text-muted-foreground/70 hover:text-muted-foreground hover:-translate-y-0.5 transition-[color,transform]"
            >
              <GithubIcon className="size-3.5" />
            </a>
          </div>
          <p className="text-sm text-muted-foreground mt-2 leading-6">
            {project.longDescription}
          </p>
          <p className="text-xs font-mono text-muted-foreground/70 mt-3">
            {project.tags.join(" · ")}
          </p>
          {project.name === "PullMate" && (
            <div className="mt-4">
              <ProjectTerminal />
            </div>
          )}
        </motion.div>
      ))}
      </motion.div>
    </div>
  )
}
