// Small-caps eyebrow-index convention, inspired by opensourceui.in's own
// "COMPONENTS / DOCS" breadcrumbs — unifies the six sections that previously
// each repeated a plain <h2 className="text-sm font-semibold ..."> heading.
export function SectionHeading({ index, title }: { index: number; title: string }) {
  return (
    <h2 className="flex items-baseline gap-2 text-sm font-semibold text-foreground">
      <span className="text-xs font-mono font-normal text-muted-foreground/50">
        {String(index).padStart(2, "0")}
      </span>
      {title}
    </h2>
  )
}
