"use client"

import { useEffect, useState } from "react"
import Link from "next/link"
import { ThemeToggle } from "./theme-toggle"
import { useActiveSection } from "@/hooks/use-active-section"

const navLinks = [
  { label: "work", href: "#projects" },
  { label: "writing", href: "#writing" },
  { label: "now", href: "#now" },
  { label: "contact", href: "#contact" },
]

const SECTION_IDS = [
  "experience", "projects", "writing", "stack", "principles", "now", "contact",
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
          {navLinks.map((link) => (
            <Link
              key={link.label}
              href={link.href}
              className={`text-sm transition-colors ${
                activeSection && link.href === `#${activeSection}`
                  ? "text-foreground"
                  : "text-muted-foreground hover:text-foreground"
              }`}
            >
              {link.label}
            </Link>
          ))}
          <ThemeToggle />
        </div>
      </nav>
    </header>
  )
}
