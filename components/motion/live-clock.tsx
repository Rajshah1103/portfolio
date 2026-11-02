"use client"
// Adapted from opensourceui.in's Analog Clock — Minimal (components/widgets/analog-clock-widget)
// Stripped to just the SVG face (no card, no digital readout) for inline use.
// Second hand dropped — a twitchy per-second tick reads as noise sitting inline in a text line.

import { useEffect, useState } from "react"

const TICKS = Array.from({ length: 12 }, (_, hour) => {
  const angle = (hour * 30 * Math.PI) / 180
  const inner = hour % 3 === 0 ? 38 : 40
  const outer = 44
  const f = (n: number) => n.toFixed(2)
  return {
    hour,
    major: hour % 3 === 0,
    x1: f(50 + inner * Math.sin(angle)),
    y1: f(50 - inner * Math.cos(angle)),
    x2: f(50 + outer * Math.sin(angle)),
    y2: f(50 - outer * Math.cos(angle)),
  }
})

export function LiveClock({ className }: { className?: string }) {
  const [now, setNow] = useState<Date | null>(null)

  useEffect(() => {
    const update = () => setNow(new Date())
    update()
    const timer = setInterval(update, 30_000)
    return () => clearInterval(timer)
  }, [])

  const hours = now ? now.getHours() % 12 : 0
  const minutes = now ? now.getMinutes() : 0
  const hourDeg = hours * 30 + minutes * 0.5
  const minuteDeg = minutes * 6

  return (
    <svg
      viewBox="0 0 100 100"
      className={className ?? "size-4 shrink-0"}
      aria-hidden
    >
      <circle cx="50" cy="50" r="46" fill="none" stroke="currentColor" strokeWidth="1" className="text-border" />
      {TICKS.map((tick) => (
        <line
          key={tick.hour}
          x1={tick.x1}
          y1={tick.y1}
          x2={tick.x2}
          y2={tick.y2}
          stroke="currentColor"
          strokeWidth={tick.major ? 3 : 2}
          strokeLinecap="round"
          className="text-muted-foreground/40"
        />
      ))}
      {now && (
        <>
          <line
            x1="50" y1="50" x2="50" y2="28"
            stroke="currentColor" strokeWidth="6" strokeLinecap="round"
            className="text-foreground"
            transform={`rotate(${hourDeg} 50 50)`}
          />
          <line
            x1="50" y1="50" x2="50" y2="20"
            stroke="currentColor" strokeWidth="4" strokeLinecap="round"
            className="text-muted-foreground"
            transform={`rotate(${minuteDeg} 50 50)`}
          />
        </>
      )}
      <circle cx="50" cy="50" r="4" fill="currentColor" className="text-foreground" />
    </svg>
  )
}
