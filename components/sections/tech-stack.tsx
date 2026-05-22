"use client"

import { motion } from "framer-motion"
import { fadeUp, staggerContainer, viewportOnce } from "@/lib/animations"
import { techStack } from "@/lib/data"

export function TechStack() {
  const allItems = techStack.flatMap((cat) => cat.items)

  return (
    <section id="stack" className="px-6 py-10">
      <div className="mx-auto max-w-2xl">
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={viewportOnce}
        >
          <motion.h2 variants={fadeUp} className="text-sm font-semibold text-foreground mb-5">
            Stack
          </motion.h2>

          <motion.div variants={fadeUp} className="flex flex-wrap gap-1.5">
            {allItems.map((item) => (
              <span
                key={item}
                className="text-xs font-mono text-muted-foreground/70 rounded border border-border/50 bg-muted/20 px-2.5 py-1 cursor-default select-none transition-all duration-150 hover:text-foreground hover:border-border hover:bg-muted/50"
              >
                {item}
              </span>
            ))}
          </motion.div>
        </motion.div>
      </div>
    </section>
  )
}
