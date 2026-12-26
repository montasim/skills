import { BrandLogo } from "@/components/brand-mark"

export function SiteFooter() {
  return (
    <footer className="mt-auto border-t bg-card/60">
      <div className="shell flex flex-col justify-between gap-8 pt-10 pb-24 sm:flex-row sm:items-center">
        <div>
          <BrandLogo />
          <p className="mt-3 text-sm text-muted-foreground">
            Small files. Serious leverage. © 2026
          </p>
        </div>
        <nav
          aria-label="Footer"
          className="flex gap-6 text-sm text-muted-foreground *:flex *:min-h-11 *:items-center *:transition-colors *:hover:text-brand"
        >
          <a href="/#library">Library</a>
          <a href="/#principles">Principles</a>
          <a
            href="https://github.com/montasim/skills"
            target="_blank"
            rel="noreferrer"
          >
            GitHub
          </a>
        </nav>
      </div>
    </footer>
  )
}
