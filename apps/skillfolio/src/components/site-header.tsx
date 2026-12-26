import { Link } from "@tanstack/react-router"

import { BrandLogo } from "@/components/brand-mark"
import { SupportButton } from "@/components/support-button"
import { ThemeToggle } from "@/components/theme-toggle"
import { Button } from "@/components/ui/button"
import {
  GithubLogoIcon,
  LibraryIcon,
  MenuIcon,
  ShieldCheckIcon,
} from "@/components/ui/icons"
import {
  Sheet,
  SheetClose,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet"

const nav = [
  { label: "Library", href: "/#library", icon: LibraryIcon },
  { label: "Principles", href: "/#principles", icon: ShieldCheckIcon },
]

export function SiteHeader() {
  return (
    <header className="sticky top-0 z-50 border-b border-ink/5 bg-background/90 backdrop-blur-xl">
      <nav
        className="shell flex h-18 items-center justify-between"
        aria-label="Primary navigation"
      >
        <Link to="/" aria-label="Skillfolio, home">
          <BrandLogo />
        </Link>

        <div className="flex items-center gap-2">
          <div className="hidden items-center gap-1 sm:flex">
            {nav.map((item) => (
              <Button key={item.label} asChild variant="ghost">
                <a href={item.href}>{item.label}</a>
              </Button>
            ))}
            <Button asChild variant="outline" className="ml-2">
              <a
                href="https://github.com/montasim/skills"
                target="_blank"
                rel="noreferrer"
              >
                <GithubLogoIcon /> GitHub
              </a>
            </Button>
          </div>

          <SupportButton />
          <ThemeToggle />
          <Sheet>
            <SheetTrigger asChild>
              <Button
                variant="outline"
                size="icon"
                className="sm:hidden"
                aria-label="Open menu"
              >
                <MenuIcon />
              </Button>
            </SheetTrigger>
            <SheetContent>
              <SheetHeader className="p-6">
                <SheetTitle className="text-2xl font-light tracking-tight">
                  Skillfolio
                </SheetTitle>
                <SheetDescription>
                  Reusable judgment for AI agents.
                </SheetDescription>
              </SheetHeader>
              <div className="flex flex-col px-3">
                {nav.map(({ label, href, icon: Icon }) => (
                  <SheetClose key={label} asChild>
                    <a
                      href={href}
                      className="flex min-h-12 items-center gap-3 rounded-lg px-3 text-lg hover:bg-muted"
                    >
                      <Icon className="size-5 text-brand" /> {label}
                    </a>
                  </SheetClose>
                ))}
              </div>
            </SheetContent>
          </Sheet>
        </div>
      </nav>
    </header>
  )
}
