"use client"

import { useCallback, useMemo } from "react"
import { useRouter, usePathname } from "next/navigation"
import { useTheme } from "next-themes"
import {
  Contact as ContactIcon,
  FileText,
  Layers,
  Moon,
  Radio,
  Sparkles,
  Sun,
  User,
  Wrench,
} from "lucide-react"
import { CommandPalette, type CommandItem } from "@/components/motion/command-palette"
import { DOCS_URL, EMAIL, GITHUB_URL, LINKEDIN_URL } from "@/lib/data"
import { useToast } from "@/components/toast-provider"
import { GithubIcon, LinkedinIcon } from "@/components/icons"

const SECTION_ITEMS = [
  { id: "about", label: "About", icon: User },
  { id: "experience", label: "Experience", icon: Layers },
  { id: "projects", label: "Featured projects", icon: Sparkles },
  { id: "stack", label: "Tech stack", icon: Wrench },
  { id: "principles", label: "Philosophy", icon: FileText },
  { id: "now", label: "Now", icon: Radio },
  { id: "contact", label: "Contact", icon: ContactIcon },
] as const

export function CommandMenu() {
  const router = useRouter()
  const pathname = usePathname()
  const { theme, setTheme } = useTheme()
  const { showToast } = useToast()

  const jumpToSection = useCallback(
    (id: string) => {
      if (pathname === "/") {
        document.getElementById(id)?.scrollIntoView({ behavior: "smooth" })
        window.history.replaceState(null, "", `#${id}`)
      } else {
        router.push(`/#${id}`)
      }
    },
    [pathname, router],
  )

  const copyEmail = useCallback(() => {
    navigator.clipboard.writeText(EMAIL).then(() => {
      showToast({ title: "Email copied", description: EMAIL, status: "success", duration: 2200 })
    })
  }, [showToast])

  const items = useMemo<CommandItem[]>(
    () => [
      ...SECTION_ITEMS.map((s) => ({
        id: `section-${s.id}`,
        label: s.label,
        group: "Jump to",
        icon: s.icon,
        onSelect: () => jumpToSection(s.id),
      })),
      {
        id: "all-projects",
        label: "View all projects",
        group: "Navigate",
        icon: Sparkles,
        onSelect: () => router.push("/projects"),
      },
      {
        id: "docs",
        label: "Open software docs & setup",
        group: "Navigate",
        icon: FileText,
        onSelect: () => window.open(DOCS_URL, "_blank"),
      },
      {
        id: "toggle-theme",
        label: theme === "dark" ? "Switch to light theme" : "Switch to dark theme",
        group: "Actions",
        icon: theme === "dark" ? Sun : Moon,
        onSelect: () => setTheme(theme === "dark" ? "light" : "dark"),
      },
      {
        id: "copy-email",
        label: "Copy email address",
        group: "Actions",
        icon: ContactIcon,
        hint: EMAIL,
        onSelect: copyEmail,
      },
      {
        id: "resume",
        label: "Open resume",
        group: "Actions",
        icon: FileText,
        onSelect: () => window.open("/resume", "_blank"),
      },
      {
        id: "github",
        label: "Open GitHub",
        group: "Actions",
        icon: (props: { className?: string }) => <GithubIcon {...props} />,
        onSelect: () => window.open(GITHUB_URL, "_blank"),
      },
      {
        id: "linkedin",
        label: "Open LinkedIn",
        group: "Actions",
        icon: (props: { className?: string }) => <LinkedinIcon {...props} />,
        onSelect: () => window.open(LINKEDIN_URL, "_blank"),
      },
    ],
    [jumpToSection, router, theme, setTheme, copyEmail],
  )

  return <CommandPalette items={items} />
}
