"use client"

import { useEffect, useState } from "react"
import Link from "next/link"
import { motion } from "framer-motion"
import { ThemeToggle } from "@/components/motion/theme-toggle"
import { useActiveSection } from "@/hooks/use-active-section"

const navLinks = [
  { label: "about", href: "#about" },
  { label: "work", href: "#projects" },
  { label: "now", href: "#now" },
  { label: "contact", href: "#contact" },
]

const SECTION_IDS = [
  "about", "experience", "projects", "stack", "principles", "now", "contact",
] as const

export function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const activeSection = useActiveSection(SECTION_IDS)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8)
    window.addEventListener("scroll", onScroll, { passive: true })
    return () => window.removeEventListener("scroll", onScroll)
  }, [])

  return (
    <header
      className={`sticky top-0 z-50 transition-all duration-300 ${
        scrolled
          ? "bg-background/70 backdrop-blur-md border-b border-border/50 supports-backdrop-filter:bg-background/60"
          : "bg-background"
      }`}
    >
      <nav className="mx-auto flex h-11 max-w-2xl items-center justify-between px-6">
        <Link
          href="/"
          className="text-sm text-foreground/80 hover:text-foreground transition-colors"
        >
          raj
        </Link>
        <div className="flex items-center gap-5">
          {navLinks.map((link) => {
            const isActive = Boolean(activeSection) && link.href === `#${activeSection}`
            return (
              <Link
                key={link.label}
                href={link.href}
                className={`relative text-sm transition-colors ${
                  isActive ? "text-foreground" : "text-muted-foreground hover:text-foreground"
                }`}
              >
                {link.label}
                {isActive && (
                  <motion.span
                    layoutId="navbar-active-indicator"
                    className="absolute -bottom-1 left-0 right-0 h-px bg-foreground"
                    transition={{ type: "spring", stiffness: 500, damping: 40 }}
                  />
                )}
              </Link>
            )
          })}
          <button
            type="button"
            aria-label="Open command menu"
            onClick={() =>
              window.dispatchEvent(new KeyboardEvent("keydown", { key: "k", ctrlKey: true }))
            }
            className="hidden sm:inline-flex items-center gap-1 rounded border border-border/60 px-1.5 py-0.5 text-[10px] font-mono text-muted-foreground/70 hover:text-muted-foreground hover:border-border transition-colors"
          >
            <span className="text-[11px]">⌘</span>K
          </button>
          <ThemeToggle
            variant="circle"
            start="top-right"
            className="size-8 rounded-md text-muted-foreground hover:text-foreground hover:bg-muted transition-colors"
            iconClassName="size-4"
          />
        </div>
      </nav>
    </header>
  )
}
