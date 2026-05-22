"use client"

import { motion } from "framer-motion"
import { fadeUp, staggerContainer, viewportOnce } from "@/lib/animations"

export function About() {
  return (
    <section id="about" className="px-6 py-10">
      <div className="mx-auto max-w-2xl">
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={viewportOnce}
          className="space-y-4"
        >
          <motion.h2 variants={fadeUp} className="text-sm font-semibold text-foreground">
            About
          </motion.h2>

          <motion.div variants={fadeUp} className="space-y-4 text-base text-muted-foreground leading-7">
            <p>
              I'm a backend engineer who cares deeply about the things that happen below the product surface:
              how data moves reliably between services, how systems behave when a dependency is slow or down,
              and how operators understand what's happening in production at 2am.
            </p>
            <p>
              My work spans high-throughput Kafka pipelines, distributed rate limiters, saga-based
              transaction systems, and the API infrastructure that ties microservices together. I like
              problems where the correctness model matters — where "it mostly works" isn't good enough.
            </p>
            <p>
              Outside of systems engineering, I think about clean API design, the economics of
              operational complexity, and why most distributed systems bugs are actually coordination bugs.
            </p>
          </motion.div>
        </motion.div>
      </div>
    </section>
  )
}
