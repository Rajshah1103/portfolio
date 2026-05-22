"use client"

import { motion } from "framer-motion"
import { fadeUp, staggerContainer, viewportOnce } from "@/lib/animations"
import { distributedExpertise } from "@/lib/data"

export function DistributedSystems() {
  return (
    <section className="px-6 py-10">
      <div className="mx-auto max-w-2xl">
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={viewportOnce}
        >
          <motion.h2 variants={fadeUp} className="text-sm font-semibold text-foreground mb-5">
            Distributed systems
          </motion.h2>

          <div className="space-y-4">
            {distributedExpertise.map((item) => (
              <motion.div key={item.title} variants={fadeUp}>
                <p className="text-sm font-medium text-foreground">{item.title}</p>
                <p className="mt-1 text-sm text-muted-foreground leading-6">{item.description}</p>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  )
}
