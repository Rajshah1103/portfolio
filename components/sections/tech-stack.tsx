"use client"

import { motion } from "framer-motion"
import { fadeUp, staggerContainer, viewportOnce } from "@/lib/animations"
import { techStack } from "@/lib/data"
import { TechBadge } from "@/components/tech-badge"
import { SectionHeading } from "@/components/section-heading"

export function TechStack() {
  return (
    <section id="stack" className="px-6 py-10">
      <div className="mx-auto max-w-2xl">
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={viewportOnce}
        >
          <motion.div variants={fadeUp} className="mb-5">
            <SectionHeading index={4} title="Stack" />
          </motion.div>

          <dl className="divide-y divide-border/30">
            {techStack.map((category) => (
              <motion.div
                key={category.name}
                variants={fadeUp}
                className="grid gap-2 py-3 first:pt-0 last:pb-0 sm:grid-cols-[8.5rem_1fr] sm:gap-4"
              >
                <dt className="text-xs font-mono text-muted-foreground sm:pt-1.5">
                  {category.name}
                </dt>
                <dd className="flex flex-wrap gap-1.5">
                  {category.items.map((item) => (
                    <TechBadge key={item} name={item} />
                  ))}
                </dd>
              </motion.div>
            ))}
          </dl>
        </motion.div>
      </div>
    </section>
  )
}
