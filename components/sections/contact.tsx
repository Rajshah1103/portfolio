"use client"

import { useEffect, useRef, useState } from "react"
import { motion } from "framer-motion"
import { Check, Mail } from "lucide-react"
import { fadeUp, staggerContainer, viewportOnce } from "@/lib/animations"
import { EMAIL, GITHUB_URL, LINKEDIN_URL } from "@/lib/data"
import { GithubIcon, LinkedinIcon } from "@/components/icons"
import { useToast } from "@/components/toast-provider"
import { SectionHeading } from "@/components/section-heading"

// Icon cross-fade mechanic adapted from opensourceui.in's Copy to Clipboard
// button — kept flat/token-based rather than its raised-keycap chrome.
const COPY_RESET_MS = 1600

export function Contact() {
  const { showToast } = useToast()
  const [copied, setCopied] = useState(false)
  const resetTimer = useRef<ReturnType<typeof setTimeout> | null>(null)

  useEffect(() => {
    return () => {
      if (resetTimer.current) clearTimeout(resetTimer.current)
    }
  }, [])

  const copyEmail = () => {
    navigator.clipboard.writeText(EMAIL).then(() => {
      showToast({ title: "Email copied", description: EMAIL, status: "success", duration: 2200 })
      setCopied(true)
      if (resetTimer.current) clearTimeout(resetTimer.current)
      resetTimer.current = setTimeout(() => setCopied(false), COPY_RESET_MS)
    })
  }

  return (
    <section id="contact" className="px-6 py-10">
      <div className="mx-auto max-w-2xl">
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={viewportOnce}
        >
          <motion.div variants={fadeUp} className="mb-4">
            <SectionHeading index={7} title="Get in touch" />
          </motion.div>

          <motion.p variants={fadeUp} className="text-sm text-muted-foreground leading-6 max-w-sm mb-5">
            Whether it&apos;s a system design conversation, an open-source collaboration, or an
            interesting engineering role — I&apos;m happy to talk.
          </motion.p>

          <motion.div variants={fadeUp} className="flex items-center gap-5">
            <button
              onClick={copyEmail}
              className={`text-sm transition-colors flex items-center gap-2 cursor-pointer ${
                copied ? "text-emerald-600 dark:text-emerald-400" : "text-muted-foreground hover:text-foreground"
              }`}
            >
              <span className="relative size-4 shrink-0">
                <Mail
                  className={`absolute inset-0 size-4 transition-opacity duration-200 ${copied ? "opacity-0" : "opacity-100 delay-200 duration-300"}`}
                />
                <Check
                  className={`absolute inset-0 size-4 transition-opacity duration-200 ${copied ? "opacity-100 delay-200 duration-300" : "opacity-0"}`}
                />
              </span>
              <span>{copied ? "Copied" : EMAIL}</span>
            </button>
          </motion.div>

          <motion.div variants={fadeUp} className="flex items-center gap-4 mt-6">
            <a
              href={GITHUB_URL}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub"
              className="text-muted-foreground hover:text-foreground hover:-translate-y-0.5 transition-[color,transform]"
            >
              <GithubIcon className="size-[18px]" />
            </a>
            <a
              href={LINKEDIN_URL}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn"
              className="text-muted-foreground hover:text-foreground hover:-translate-y-0.5 transition-[color,transform]"
            >
              <LinkedinIcon className="size-[18px]" />
            </a>
          </motion.div>
        </motion.div>
      </div>
    </section>
  )
}
