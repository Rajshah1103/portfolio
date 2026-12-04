"use client"

import { motion } from "framer-motion"
import { fadeUp, staggerContainer, viewportOnce } from "@/lib/animations"
import { DOCS_URL, projects } from "@/lib/data"
import { GithubIcon } from "@/components/icons"
import { ButtonLink } from "@/components/motion/button"
import { SectionHeading } from "@/components/section-heading"

export function Projects() {
  const highlighted = projects.filter((project) => project.highlight)

  return (
    <section id="projects" className="px-6 py-10">
      <div className="mx-auto max-w-2xl">
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={viewportOnce}
        >
          <motion.div variants={fadeUp} className="mb-5">
            <SectionHeading index={3} title="Projects" />
          </motion.div>

          <div className="space-y-4">
            {highlighted.map((project) => (
              <motion.div key={project.name} variants={fadeUp} className="group">
                <div className="flex items-baseline justify-between gap-3">
                  <p className="text-sm text-foreground group-hover:text-primary transition-colors duration-200">{project.name}</p>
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
                <p className="text-sm text-muted-foreground mt-0.5 leading-6">
                  {project.description}
                </p>
                <p className="text-xs font-mono text-muted-foreground/70 mt-1">
                  {project.tags.join(" · ")}
                </p>
              </motion.div>
            ))}
          </div>

          <motion.div variants={fadeUp} className="pt-4 flex flex-wrap gap-2">
            <ButtonLink href="/projects" variant="ghost" size="sm">
              view all projects ↓
            </ButtonLink>
            <ButtonLink href={DOCS_URL} target="_blank" rel="noopener noreferrer" variant="ghost" size="sm">
              software docs & setup ↗
            </ButtonLink>
          </motion.div>
        </motion.div>
      </div>
    </section>
  )
}
