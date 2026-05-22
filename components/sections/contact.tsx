"use client"

import { useState } from "react"
import { motion } from "framer-motion"
import { Mail } from "lucide-react"
import { fadeUp, staggerContainer, viewportOnce } from "@/lib/animations"
import { GithubIcon, LinkedinIcon } from "@/components/icons"

const EMAIL = "shahraj.1103@gmail.com"

export function Contact() {
  const [copied, setCopied] = useState(false)

  const copyEmail = () => {
    navigator.clipboard.writeText(EMAIL).then(() => {
      setCopied(true)
      setTimeout(() => setCopied(false), 2000)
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
          <motion.h2 variants={fadeUp} className="text-sm font-semibold text-foreground mb-4">
            Get in touch
          </motion.h2>

          <motion.p variants={fadeUp} className="text-sm text-muted-foreground leading-6 max-w-sm mb-5">
            Whether it's a system design conversation, an open-source collaboration, or an
            interesting engineering role — I'm happy to talk.
          </motion.p>

          <motion.div variants={fadeUp} className="flex items-center gap-5">
            <button
              onClick={copyEmail}
              className="text-sm text-muted-foreground hover:text-foreground transition-colors flex items-center gap-2 cursor-pointer"
            >
              <Mail className="size-4 shrink-0" />
              <span className={`transition-all duration-150 ${copied ? "text-emerald-500" : ""}`}>
                {copied ? "copied!" : EMAIL}
              </span>
            </button>
          </motion.div>

          <motion.div variants={fadeUp} className="flex items-center gap-4 mt-6">
            <a
              href="https://github.com/Rajshah1103"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub"
              className="text-muted-foreground hover:text-foreground transition-colors"
            >
              <GithubIcon className="size-[18px]" />
            </a>
            <a
              href="https://linkedin.com/in/raj-shah-917ab6228"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn"
              className="text-muted-foreground hover:text-foreground transition-colors"
            >
              <LinkedinIcon className="size-[18px]" />
            </a>
            {/* <a href="https://twitter.com/rajshah" target="_blank" rel="noopener noreferrer" aria-label="Twitter / X" className="text-muted-foreground hover:text-foreground transition-colors"><XIcon className="size-[18px]" /></a> */}
          </motion.div>
        </motion.div>
      </div>
    </section>
  )
}
