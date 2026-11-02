"use client"
// Sliding-pill segmented control — visual idea from opensourceui.in's Segmented
// Control (Buttons) and reactbits' Glide Select, implemented with framer-motion's
// layoutId (already a project dependency) instead of vendoring either source —
// their hardcoded 2-5-option width/offset maps don't generalize to an arbitrary
// tag list. Restyled flat/token-based rather than opensourceui's neumorphic shell.

import { motion } from "framer-motion"

export function TagFilter({
  options,
  active,
  onChange,
}: {
  options: string[]
  active: string
  onChange: (value: string) => void
}) {
  return (
    <div
      role="tablist"
      aria-label="Filter projects by tag"
      className="inline-flex flex-wrap gap-1 rounded-lg border border-border/50 bg-muted/20 p-1"
    >
      {options.map((option) => {
        const isActive = option === active
        return (
          <button
            key={option}
            type="button"
            role="tab"
            aria-selected={isActive}
            onClick={() => onChange(option)}
            className={`relative rounded-md px-3 py-1 text-xs font-mono transition-colors duration-150 ${
              isActive ? "text-foreground" : "text-muted-foreground hover:text-foreground"
            }`}
          >
            {isActive && (
              <motion.span
                layoutId="tag-filter-pill"
                className="absolute inset-0 rounded-md border border-border bg-background shadow-sm"
                transition={{ type: "spring", stiffness: 500, damping: 40 }}
              />
            )}
            <span className="relative z-10">{option}</span>
          </button>
        )
      })}
    </div>
  )
}
