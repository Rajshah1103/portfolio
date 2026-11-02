"use client"

import { motion } from "framer-motion"
import { fadeUp, staggerContainer, viewportOnce } from "@/lib/animations"
import { SectionHeading } from "@/components/section-heading"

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
          <motion.div variants={fadeUp}>
            <SectionHeading index={1} title="About" />
          </motion.div>

          <motion.div variants={fadeUp} className="space-y-4 text-sm text-muted-foreground leading-6">
            <p>
              I&apos;m a backend engineer who cares deeply about the things that happen below the product surface:
              how data moves reliably between services, how systems behave when a dependency is slow or down,
              and how operators understand what&apos;s happening in production at 2am.
            </p>
            <p>
              My primary stack is Python and Go. At GrayQuest I build fee-collection, payment and
              admissions backends — FastAPI and Django services, async and Airflow pipelines, observability,
              and Kubernetes tooling. I like problems where the correctness model matters — where
              &quot;it mostly works&quot; isn&apos;t good enough.
            </p>
            <p>
              Outside of work I build Kafka-based side projects and developer tooling, and I think about
              clean API design and the economics of operational complexity.
            </p>
          </motion.div>
        </motion.div>
      </div>
    </section>
  )
}
