"use client"

import { motion } from "framer-motion"
import { fadeUp, staggerContainer, viewportOnce } from "@/lib/animations"

const now = [
  {
    label: "building",
    text: "A distributed webhook delivery engine with per-tenant rate limiting, automatic retry with exponential backoff, and real-time delivery observability.",
  },
  {
    label: "reading",
    text: "Retrieval-Augmented Generation — how embedding pipelines and vector search actually work under the hood. Also The Psychology of Money by Morgan Housel.",
  },
  {
    label: "thinking about",
    text: "How to guarantee exactly-once delivery across a Kafka consumer and a Postgres write without a distributed transaction — still haven't found an answer I'm fully happy with.",
  },
  {
    label: "location",
    text: "Mumbai, India.",
  },
]

export function Now() {
  return (
    <section id="now" className="px-6 py-10">
      <div className="mx-auto max-w-2xl">
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={viewportOnce}
        >
          <motion.h2 variants={fadeUp} className="text-sm font-semibold text-foreground mb-5">
            Now
          </motion.h2>

          <div className="space-y-4">
            {now.map((item) => (
              <motion.div key={item.label} variants={fadeUp} className="flex gap-4">
                <span className="text-xs font-mono text-muted-foreground w-28 shrink-0 pt-0.5">
                  {item.label}
                </span>
                <p className="text-sm text-muted-foreground leading-6">{item.text}</p>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  )
}
