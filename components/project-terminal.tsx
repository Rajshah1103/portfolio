// Adapted from opensourceui.in's Terminal Log (components/others/terminal-log-card).
// Kept the fixed dark chrome — a terminal window rendering dark regardless of page
// theme is how real terminal/code-block treatments normally work — but dropped the
// heavy `shadow-2xl` for a thin border, matching the site's restrained chrome.

type TerminalLine = {
  type: "cmd" | "out" | "ok"
  text: string
}

const PLACEHOLDER_LINES: TerminalLine[] = [
  { type: "cmd", text: "pullmate sync" },
  { type: "out", text: "checking 8 configured repos..." },
  { type: "ok", text: "// real dashboard output — screenshot coming soon" },
]

const LINE_COLOR: Record<TerminalLine["type"], string> = {
  cmd: "text-emerald-400",
  out: "text-neutral-500",
  ok: "text-sky-400",
}

export function ProjectTerminal({ prompt = "~" }: { prompt?: string }) {
  return (
    <div className="w-full max-w-sm overflow-hidden rounded-lg border border-neutral-800 bg-[#0d0d0d] font-mono text-[11px]">
      <div className="flex items-center gap-2 border-b border-neutral-800 px-3 py-2">
        <div className="flex gap-1.5">
          <span className="size-2.5 rounded-full bg-[#ff5f57]" />
          <span className="size-2.5 rounded-full bg-[#febc2e]" />
          <span className="size-2.5 rounded-full bg-[#28c840]" />
        </div>
        <span className="flex-1 truncate text-center text-[10px] text-neutral-600">
          pullmate — zsh
        </span>
      </div>

      <div className="space-y-1 px-3 py-3 leading-relaxed">
        {PLACEHOLDER_LINES.map((line) => (
          <p key={line.text} className={`break-all ${LINE_COLOR[line.type]}`}>
            {line.type === "cmd" && <span className="text-neutral-600">{prompt} </span>}
            {line.text}
          </p>
        ))}
        <p className="text-neutral-600">
          <span className="text-emerald-500">{prompt}</span>
          <span className="ml-1 inline-block h-3 w-1.5 animate-pulse bg-emerald-400" />
        </p>
      </div>
    </div>
  )
}
