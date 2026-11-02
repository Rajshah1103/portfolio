"use client"

import { useState } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { ChevronRight } from "lucide-react"
import { fadeUp, staggerContainer, viewportOnce } from "@/lib/animations"
import { ACCORDION_CHEVRON } from "@/lib/ease"
import { experience } from "@/lib/data"
import { TechBadge } from "@/components/tech-badge"
import { SectionHeading } from "@/components/section-heading"

const COLLAPSED_COUNT = 2

export function Experience() {
  const [expanded, setExpanded] = useState<Record<string, boolean>>({})
  const [showAll, setShowAll] = useState(false)

  const toggle = (key: string) =>
    setExpanded((prev) => ({ ...prev, [key]: !prev[key] }))

  const visible = showAll ? experience : experience.slice(0, COLLAPSED_COUNT)

  return (
    <section id="experience" className="px-6 py-10">
      <div className="mx-auto max-w-2xl">
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={viewportOnce}
        >
          <motion.div variants={fadeUp} className="mb-5">
            <SectionHeading index={2} title="Experience" />
          </motion.div>

          <div className="divide-y divide-border/30">
            {visible.map((role) => {
              const key = `${role.company}-${role.period}`
              const isOpen = expanded[key] ?? false
              const isCurrent = role.period.toLowerCase().includes("now") || role.period.toLowerCase().includes("present")

              return (
                <motion.div key={key} variants={fadeUp} className="-mx-2">
                  <button
                    onClick={() => toggle(key)}
                    className="w-full text-left py-3 px-2 group rounded-md hover:bg-muted/40 transition-colors duration-150"
                  >
                    <div className="flex items-start justify-between gap-3">
                      <div className="min-w-0 flex items-start gap-2">
                        <motion.span
                          animate={{ rotate: isOpen ? 90 : 0 }}
                          transition={ACCORDION_CHEVRON}
                          className="mt-0.5 shrink-0 inline-flex text-muted-foreground/70"
                        >
                          <ChevronRight className="size-3.5" />
                        </motion.span>
                        <div className="min-w-0">
                          <div className="flex items-center gap-2">
                            <p className="text-sm text-foreground">{role.company}</p>
                            {isCurrent && (
                              <span className="inline-flex items-center gap-1 text-xs font-mono text-emerald-500/70">
                                <span className="size-1.5 rounded-full bg-emerald-500/70 inline-block" />
                                now
                              </span>
                            )}
                          </div>
                          <p className="text-sm text-muted-foreground mt-0.5">{role.role}</p>
                        </div>
                      </div>

                      <div className="text-right shrink-0 pt-0.5">
                        <p className="hidden md:block text-xs font-mono text-muted-foreground/60 whitespace-nowrap">
                          {role.period}
                        </p>
                        <p className="md:hidden text-xs font-mono text-muted-foreground/60 whitespace-nowrap">
                          {role.shortPeriod}
                        </p>
                        <p className="hidden md:block text-xs font-mono text-muted-foreground/70 mt-0.5">
                          {role.location}
                        </p>
                        <p className="md:hidden text-xs font-mono text-muted-foreground/70 mt-0.5">
                          {role.shortLocation}
                        </p>
                      </div>
                    </div>
                  </button>

                  <AnimatePresence initial={false}>
                    {isOpen && role.bullets.length > 0 && (
                      <motion.div
                        key="content"
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.22, ease: [0.21, 0.47, 0.32, 0.98] }}
                        className="overflow-hidden"
                      >
                        <div className="pb-3 px-2 pl-7 space-y-3">
                          {role.tags.length > 0 && (
                            <div className="flex flex-wrap gap-1.5">
                              {role.tags.map((tag) => (
                                <TechBadge key={tag} name={tag} />
                              ))}
                            </div>
                          )}
                          <ul className="space-y-1.5">
                            {role.bullets.map((bullet, i) => (
                              <li key={i} className="flex gap-2 text-sm text-muted-foreground leading-6 list-none">
                                <span className="text-muted-foreground/60 font-mono shrink-0 select-none">—</span>
                                <span className="min-w-0">{bullet}</span>
                              </li>
                            ))}
                          </ul>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </motion.div>
              )
            })}
          </div>

          {experience.length > COLLAPSED_COUNT && (
            <motion.div variants={fadeUp} className="pt-3">
              <button
                onClick={() => setShowAll((v) => !v)}
                className="text-xs font-mono text-muted-foreground/60 hover:text-muted-foreground transition-colors"
              >
                {showAll
                  ? "show less ↑"
                  : `show all ${experience.length} experiences ↓`}
              </button>
            </motion.div>
          )}
        </motion.div>
      </div>
    </section>
  )
}
