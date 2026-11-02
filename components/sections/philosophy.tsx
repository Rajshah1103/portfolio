"use client"

import { motion } from "framer-motion"
import { fadeUp, staggerContainer, viewportOnce } from "@/lib/animations"
import { SectionHeading } from "@/components/section-heading"

const principles = [
  "Simplicity scales. Complex systems emerge from simple, well-defined primitives.",
  "A system you can't observe is a system you can't trust.",
  "Design for failure as the expected state, not the exception.",
  "Code is read far more often than it's written. Clarity over cleverness.",
]

export function Philosophy() {
  return (
    <section id="principles" className="px-6 py-10">
      <div className="mx-auto max-w-2xl">
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={viewportOnce}
        >
          <motion.div variants={fadeUp} className="mb-5">
            <SectionHeading index={5} title="Principles" />
          </motion.div>

          <ul className="space-y-2">
            {principles.map((p, i) => (
              <motion.li
                key={i}
                variants={fadeUp}
                className="flex gap-3 text-sm text-muted-foreground leading-6"
              >
                <span className="text-muted-foreground/70 font-mono shrink-0 pt-0.5 text-xs">
                  {String(i + 1).padStart(2, "0")}
                </span>
                {p}
              </motion.li>
            ))}
          </ul>
        </motion.div>
      </div>
    </section>
  )
}
