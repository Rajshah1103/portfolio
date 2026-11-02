"use client"

import { motion } from "framer-motion"
import { GithubIcon, LinkedinIcon } from "@/components/icons"
import { Mail } from "lucide-react"
import { fadeUp, staggerContainer } from "@/lib/animations"
import { EMAIL, GITHUB_URL, LINKEDIN_URL } from "@/lib/data"
import { MusicWidget } from "@/components/music-widget"
import { TextReveal } from "@/components/motion/text-reveal"

export function Hero() {
  return (
    <section className="px-6">
      <motion.div
        variants={staggerContainer}
        initial="hidden"
        animate="visible"
        className="max-w-2xl mx-auto w-full pt-28 pb-10"
      >
        {/* Name + role */}
        <motion.div variants={fadeUp}>
          <h1 className="text-2xl font-semibold tracking-tight text-foreground">
            <TextReveal text="Raj Shah" split="char" stagger={0.02} blur={6} yOffset="30%" />
          </h1>
          <p className="mt-1 text-sm text-muted-foreground">
            Backend & Platform Engineer · GrayQuest · {EMAIL}
          </p>
        </motion.div>

        {/* Bio */}
        <motion.p
          variants={fadeUp}
          className="mt-4 text-sm text-muted-foreground leading-6 max-w-sm"
        >
          I build backend systems and interfaces that scale — async pipelines,
          event-driven services, and the kind of tooling that makes engineering
          teams faster.
        </motion.p>

        {/* Social links */}
        <motion.div variants={fadeUp} className="mt-5 flex items-center gap-3">
          <span className="text-muted-foreground/50 text-sm select-none">—</span>
          <a
            href={GITHUB_URL}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="GitHub"
            className="text-muted-foreground hover:text-foreground transition-colors"
          >
            <GithubIcon className="size-4" />
          </a>
          <a
            href={LINKEDIN_URL}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="LinkedIn"
            className="text-muted-foreground hover:text-foreground transition-colors"
          >
            <LinkedinIcon className="size-4" />
          </a>
          <a
            href={`mailto:${EMAIL}`}
            aria-label="Email"
            className="text-muted-foreground hover:text-foreground transition-colors"
          >
            <Mail className="size-4" />
          </a>
          <span className="text-muted-foreground/30 text-sm select-none">·</span>
          <a
            href="/resume"
            target="_blank"
            rel="noopener noreferrer"
            className="text-xs font-mono text-muted-foreground hover:text-foreground transition-colors"
          >
            resume ↗
          </a>
        </motion.div>

        {/* Currently listening — inline, like ramx.in */}
        <motion.div variants={fadeUp} className="mt-4">
          <MusicWidget />
        </motion.div>
      </motion.div>
    </section>
  )
}
