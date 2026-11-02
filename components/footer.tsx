import { GithubIcon, LinkedinIcon } from "@/components/icons"
import { GITHUB_URL, LINKEDIN_URL } from "@/lib/data"

export function Footer() {
  return (
    <footer className="px-6 py-10 border-t border-border/40">
      <div className="mx-auto max-w-2xl flex items-center justify-between gap-4">
        <p className="text-xs text-muted-foreground/70 font-mono">
          © {new Date().getFullYear()} Raj Shah. All rights reserved.
        </p>
        <div className="flex items-center gap-4">
          <a
            href={GITHUB_URL}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="GitHub"
            className="text-muted-foreground/70 hover:text-foreground hover:-translate-y-0.5 transition-[color,transform] inline-flex"
          >
            <GithubIcon className="size-4" />
          </a>
          <a
            href={LINKEDIN_URL}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="LinkedIn"
            className="text-muted-foreground/70 hover:text-foreground hover:-translate-y-0.5 transition-[color,transform] inline-flex"
          >
            <LinkedinIcon className="size-4" />
          </a>
        </div>
      </div>
    </footer>
  )
}
