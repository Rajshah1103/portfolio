export function Footer() {
  return (
    <footer className="px-6 py-10 border-t border-border/40">
      <div className="mx-auto max-w-2xl">
        <p className="text-xs text-muted-foreground/70 font-mono">
          © {new Date().getFullYear()} Raj Shah. All rights reserved.
        </p>
      </div>
    </footer>
  )
}
