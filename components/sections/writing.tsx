"use client"

import { motion } from "framer-motion"
import { fadeUp, staggerContainer, viewportOnce } from "@/lib/animations"
import { writing } from "@/lib/data"

export function Writing() {
  return (
    <section id="writing" className="px-6 py-10">
      <div className="mx-auto max-w-2xl">
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={viewportOnce}
        >
          <motion.h2 variants={fadeUp} className="text-sm font-semibold text-foreground mb-5">
            Writing
          </motion.h2>

          <div className="space-y-3">
            {writing.map((article) => (
              <motion.div key={article.title} variants={fadeUp}>
                <a
                  href={article.url}
                  className="group flex items-baseline justify-between gap-4"
                >
                  <p className="text-sm text-muted-foreground group-hover:text-foreground transition-colors flex items-baseline gap-1">
                    {article.title}
                    <span className="opacity-0 group-hover:opacity-100 -translate-x-1 group-hover:translate-x-0 transition-all duration-200 text-muted-foreground/50 text-xs select-none">↗</span>
                  </p>
                  <span className="shrink-0 text-xs font-mono text-muted-foreground/70 whitespace-nowrap">
                    {article.date}
                  </span>
                </a>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  )
}
