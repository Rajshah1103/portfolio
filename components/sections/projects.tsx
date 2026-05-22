"use client"

import { motion } from "framer-motion"
import { fadeUp, staggerContainer, viewportOnce } from "@/lib/animations"
import { projects } from "@/lib/data"
import { GithubIcon } from "@/components/icons"

export function Projects() {
  return (
    <section id="projects" className="px-6 py-10">
      <div className="mx-auto max-w-2xl">
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={viewportOnce}
        >
          <motion.h2 variants={fadeUp} className="text-sm font-semibold text-foreground mb-5">
            Projects
          </motion.h2>

          <div className="space-y-4">
            {projects.map((project) => (
              <motion.div key={project.name} variants={fadeUp} className="group">
                <div className="flex items-baseline justify-between gap-3">
                  <p className="text-sm text-foreground group-hover:text-primary transition-colors duration-200">{project.name}</p>
                  <a
                    href={project.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`${project.name} on GitHub`}
                    className="shrink-0 text-muted-foreground/70 hover:text-muted-foreground transition-colors"
                  >
                    <GithubIcon className="size-3.5" />
                  </a>
                </div>
                <p className="text-sm text-muted-foreground mt-0.5 leading-6">
                  {project.description}
                </p>
                <p className="text-xs font-mono text-muted-foreground/70 mt-1">
                  {project.tags.join(" · ")}
                </p>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  )
}
