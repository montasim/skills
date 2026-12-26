import { HeadContent, Scripts, createRootRoute } from "@tanstack/react-router"

import { SiteFooter } from "@/components/site-footer"
import { SiteHeader } from "@/components/site-header"
import { Button } from "@/components/ui/button"
import { SupportKoriWidget } from "@/components/supportkori-widget"
import { applyTheme } from "@/lib/theme"
import appCss from "../styles.css?url"

export const Route = createRootRoute({
  head: () => ({
    meta: [
      {
        charSet: "utf-8",
      },
      {
        name: "viewport",
        content: "width=device-width, initial-scale=1",
      },
      { name: "color-scheme", content: "light dark" },
      {
        name: "keywords",
        content:
          "AI agent skills, Codex skills, Claude Code skills, developer tools, agent workflows",
      },
    ],
    links: [
      {
        rel: "stylesheet",
        href: appCss,
      },
      {
        rel: "icon",
        href: "/favicon.svg",
        type: "image/svg+xml",
        sizes: "any",
      },
      {
        rel: "apple-touch-icon",
        href: "/apple-touch-icon.png",
        sizes: "180x180",
      },
      { rel: "manifest", href: "/manifest.json" },
      { rel: "preconnect", href: "https://raw.githubusercontent.com" },
    ],
  }),
  notFoundComponent: () => (
    <main className="shell flex min-h-[70vh] grow flex-col items-start justify-center py-20">
      <p className="text-sm font-medium text-brand">404</p>
      <h1 className="mt-3 max-w-2xl text-page-title font-light">
        That page does not exist.
      </h1>
      <Button asChild size="lg" className="mt-8">
        <a href="/">Return to the library</a>
      </Button>
    </main>
  ),
  shellComponent: RootDocument,
})

function RootDocument({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" dir="ltr" suppressHydrationWarning>
      <head>
        <script
          suppressHydrationWarning
          dangerouslySetInnerHTML={{ __html: `(${applyTheme})()` }}
        />
        <meta
          name="theme-color"
          content="#faf9f8"
          media="(prefers-color-scheme: light)"
        />
        <meta
          name="theme-color"
          content="#161929"
          media="(prefers-color-scheme: dark)"
        />
        <HeadContent />
      </head>
      <body className="flex min-h-svh flex-col text-ink antialiased selection:bg-brand-soft selection:text-ink">
        <SiteHeader />
        {children}
        <SiteFooter />
        <SupportKoriWidget />
        <Scripts />
      </body>
    </html>
  )
}
