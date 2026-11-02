"use client"
// Adapted from beui.dev/components/blocks/not-found (spotlight variant).

import { useRef } from "react"
import {
  motion,
  useMotionTemplate,
  useMotionValue,
  useReducedMotion,
} from "framer-motion"
import { useHoverCapable } from "@/lib/hooks/use-hover-capable"
import { cn } from "@/lib/utils"
import { ButtonLink } from "@/components/motion/button"

interface NotFoundProps {
  homeHref?: string
  homeLabel?: string
  browseHref?: string
  browseLabel?: string
}

export function NotFound({
  homeHref = "/",
  homeLabel = "Back home",
  browseHref = "/projects",
  browseLabel = "View projects",
}: NotFoundProps) {
  const ref = useRef<HTMLDivElement>(null)
  const reduce = useReducedMotion()
  const canHover = useHoverCapable()
  const enabled = !reduce && canHover

  const mx = useMotionValue(50)
  const my = useMotionValue(50)
  const mask = useMotionTemplate`radial-gradient(220px circle at ${mx}% ${my}%, #000 25%, transparent 72%)`

  const onMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const el = ref.current
    if (!el || !enabled) return
    const rect = el.getBoundingClientRect()
    mx.set(((e.clientX - rect.left) / rect.width) * 100)
    my.set(((e.clientY - rect.top) / rect.height) * 100)
  }

  return (
    <div className="flex min-h-[420px] w-full flex-col items-center justify-center gap-8 px-4 text-center">
      <motion.div
        ref={ref}
        onMouseMove={onMove}
        className="relative isolate flex aspect-[16/9] w-full max-w-xl items-center justify-center overflow-hidden rounded-2xl border border-border bg-neutral-950"
      >
        <span
          aria-hidden
          className="select-none font-bold leading-none tracking-tighter text-white/10 [font-size:clamp(5rem,16vw,10rem)]"
        >
          404
        </span>
        <motion.h1
          aria-label="404"
          style={enabled ? { WebkitMaskImage: mask, maskImage: mask } : undefined}
          className={cn(
            "absolute select-none font-bold leading-none tracking-tighter text-white [font-size:clamp(5rem,16vw,10rem)]",
            !enabled && "text-white/90",
          )}
        >
          <span aria-hidden>404</span>
        </motion.h1>
      </motion.div>

      <div className="flex flex-col items-center gap-2">
        <p className="text-lg font-semibold text-foreground">Page not found</p>
        <p className="max-w-sm text-sm text-muted-foreground">
          The page you&apos;re looking for moved, vanished, or never existed.
        </p>
      </div>

      <div className="flex items-center gap-3">
        <ButtonLink href={homeHref} variant="primary" size="md">
          {homeLabel}
        </ButtonLink>
        <ButtonLink href={browseHref} variant="outline" size="md">
          {browseLabel}
        </ButtonLink>
      </div>
    </div>
  )
}
