"use client"
// Adapted from beui.dev/components/motion/text-animation

import { motion, type Transition, useReducedMotion } from "framer-motion"
import { type ElementType, type ReactNode } from "react"
import { EASE_OUT } from "@/lib/ease"
import { cn } from "@/lib/utils"

type SplitMode = "word" | "char"

export interface TextRevealProps {
  text: string | string[]
  as?: ElementType
  className?: string
  split?: SplitMode
  stagger?: number
  delay?: number
  blur?: number
  yOffset?: string | number
  spring?: { stiffness?: number; damping?: number; mass?: number }
  children?: ReactNode
}

const DEFAULT_SPRING = { stiffness: 140, damping: 26, mass: 1.2 }

export function TextReveal({
  text,
  as: Comp = "span",
  className,
  split = "word",
  stagger = 0.09,
  delay = 0,
  blur = 12,
  yOffset = "40%",
  spring,
  children,
}: TextRevealProps) {
  const reduce = useReducedMotion()

  const lines = Array.isArray(text) ? text : [text]
  const s = { ...DEFAULT_SPRING, ...spring }

  const lineUnits = lines.map((line) => (split === "word" ? line.split(" ") : Array.from(line)))
  const lineStartIndex = lineUnits.reduce<number[]>((acc, units, i) => {
    acc.push(i === 0 ? 0 : acc[i - 1] + lineUnits[i - 1].length)
    return acc
  }, [])

  return (
    <Comp className={cn("block", className)}>
      {lineUnits.map((units, lineIdx) => {
        return (
          <span key={`${lines[lineIdx]}-${lineIdx}`} className="block">
            {units.map((unit, i) => {
              const d = delay + (lineStartIndex[lineIdx] + i) * stagger
              const initial = reduce
                ? { opacity: 0 }
                : { y: yOffset, opacity: 0, filter: `blur(${blur}px)` }
              const animate = reduce
                ? { opacity: 1 }
                : { y: 0, opacity: 1, filter: "blur(0px)" }
              const transition: Transition = reduce
                ? { opacity: { duration: 0.25, ease: EASE_OUT, delay: d * 0.3 } }
                : {
                    y: { type: "spring" as const, ...s, delay: d },
                    opacity: { duration: 0.7, ease: EASE_OUT, delay: d },
                    filter: { duration: 0.9, ease: EASE_OUT, delay: d },
                  }
              return (
                <motion.span
                  key={`${unit}-${i}`}
                  initial={initial}
                  animate={animate}
                  transition={transition}
                  className="inline-block will-change-transform"
                >
                  {unit === " " ? " " : unit}
                  {split === "word" && i < units.length - 1 ? (
                    <span className="inline-block">&nbsp;</span>
                  ) : null}
                </motion.span>
              )
            })}
          </span>
        )
      })}
      {children}
    </Comp>
  )
}
