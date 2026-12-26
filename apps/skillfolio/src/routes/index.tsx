import { useEffect, useRef, useState } from "react"
import { Link, createFileRoute } from "@tanstack/react-router"

import { CopyButton } from "@/components/copy-button"
import { SkillFilePreview } from "@/components/skill-file-preview"
import {
  SkillPlatformBadges,
  platformLabel,
} from "@/components/skill-platform-badges"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import {
  ArrowDownIcon,
  GithubLogoIcon,
  PackageCheckIcon,
  SearchIcon,
  SearchXIcon,
} from "@/components/ui/icons"
import { Input } from "@/components/ui/input"
import { installCommandFor, skillCatalog } from "@/lib/skills"
import { publishing, site } from "@/lib/site"

export const Route = createFileRoute("/")({
  head: () => ({
    meta: publishing.pageMeta({
      title: site.title,
      description: site.description,
    }),
    links: [{ rel: "canonical", href: publishing.absoluteUrl("/") }],
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify(publishing.homeStructuredData()),
      },
    ],
  }),
  component: App,
})

const categories = skillCatalog.categories()
const platforms = skillCatalog.platforms()

function App() {
  const [query, setQuery] = useState("")
  const [category, setCategory] = useState("All")
  const [platform, setPlatform] = useState("All")

  const search = useRef<HTMLInputElement>(null)

  // "/" jumps to the search, unless something is being typed or a dialog is open
  useEffect(() => {
    const jump = (event: KeyboardEvent) => {
      if (event.key !== "/" || event.ctrlKey || event.metaKey || event.altKey)
        return
      if (
        event.target instanceof Element &&
        event.target.closest("input, textarea, select, [role=dialog]")
      )
        return
      event.preventDefault()
      search.current?.focus()
    }
    addEventListener("keydown", jump)
    return () => removeEventListener("keydown", jump)
  }, [])

  const visibleSkills = skillCatalog.discover({ query, category, platform })

  return (
    <main>
      <section className="shell grid items-center gap-12 pt-14 pb-20 lg:pt-20 lg:pb-28 xl:grid-cols-2 xl:gap-20">
        <div className="animate-in duration-700 fade-in slide-in-from-bottom-3 motion-reduce:animate-none">
          <h1 className="text-display font-light text-balance">
            Teach your AI agent{" "}
            <span className="text-brand">to do one job well.</span>
          </h1>
          <p className="mt-6 max-w-lg text-lg leading-relaxed text-muted-foreground">
            Skillfolio is a library of {skillCatalog.summary().total} skills for
            Codex, Claude Code and other coding agents. Pick one, run its
            install command, and your agent knows how to do the job.
          </p>
          <Button asChild size="lg" className="mt-8">
            <a href="#library">
              Browse skills{" "}
              <ArrowDownIcon className="transition-transform group-hover/button:translate-y-1" />
            </a>
          </Button>
        </div>
        <SkillFilePreview skill={skillCatalog.featured()} />
      </section>

      <section id="library" className="shell scroll-mt-24 pb-24">
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-center">
          <h2 className="text-section-title font-light">Choose a capability</h2>
          <div className="flex flex-col gap-3 sm:flex-row">
            <label className="relative">
              <span className="sr-only">Agent</span>
              <select
                value={platform}
                onChange={(event) => setPlatform(event.target.value)}
                className="h-12 w-full cursor-pointer appearance-none rounded-full raise pr-11 pl-5 text-base outline-none focus-visible:ring-3 focus-visible:ring-ring/50 sm:w-52 [&>option]:bg-popover [&>option]:text-foreground"
              >
                <option value="All">Any agent</option>
                {platforms.map((item) => (
                  <option key={item} value={item}>
                    {platformLabel(item)}
                  </option>
                ))}
              </select>
              <ArrowDownIcon className="pointer-events-none absolute top-1/2 right-4.5 size-4 -translate-y-1/2 text-muted-foreground" />
            </label>
            <label className="relative block w-full sm:flex-1 lg:w-72">
              <span className="sr-only">Search skills</span>
              <Input
                ref={search}
                type="search"
                aria-keyshortcuts="/"
                value={query}
                onChange={(event) => setQuery(event.target.value)}
                placeholder="Search skills"
                className="peer pl-12"
              />
              <SearchIcon className="pointer-events-none absolute top-1/2 left-4.5 size-5 -translate-y-1/2 text-muted-foreground" />
              <kbd
                aria-hidden="true"
                className="pointer-events-none absolute top-1/2 right-4 hidden -translate-y-1/2 rounded-md border bg-muted px-2 py-0.5 font-sans text-xs text-muted-foreground peer-not-placeholder-shown:hidden! peer-focus:hidden! md:block"
              >
                /
              </kbd>
            </label>
          </div>
        </div>

        <div
          role="group"
          className="mt-6 flex flex-wrap gap-2"
          aria-label="Filter skills"
        >
          {["All", ...categories].map((item) => (
            <Button
              key={item}
              type="button"
              variant={category === item ? "default" : "outline"}
              aria-pressed={category === item}
              onClick={() => setCategory(item)}
            >
              {item}
            </Button>
          ))}
        </div>

        {visibleSkills.length ? (
          <div className="mt-10 grid gap-5 md:grid-cols-2 xl:grid-cols-3">
            {visibleSkills.map((skill, index) => {
              const agent =
                platform === "All" ? skill.compatibility[0] : platform
              const command = installCommandFor(skill, agent)
              const copyLabel = command.includes("--target")
                ? `Copy install for ${platformLabel(agent)}`
                : "Copy install command"
              return (
                <Card
                  key={skill.slug}
                  style={{ animationDelay: `${Math.min(index, 8) * 40}ms` }}
                  className="relative rise gap-0 p-6 transition-transform duration-200 has-[h3_a:focus-visible]:outline-3 has-[h3_a:hover]:-translate-y-1"
                >
                  <div className="flex items-baseline justify-between gap-4 text-muted-foreground">
                    <p>{skill.category}</p>
                    <p>v{skill.version}</p>
                  </div>
                  <h3 className="mt-2 text-xl leading-tight font-medium tracking-tight">
                    {/* the link covers the whole card */}
                    <Link
                      to="/skills/$slug"
                      params={{ slug: skill.slug }}
                      viewTransition
                      className="outline-none after:absolute after:inset-0"
                    >
                      {skill.name}
                    </Link>
                  </h3>
                  <p className="mt-3 mb-5 text-[0.9375rem] leading-relaxed text-muted-foreground">
                    {skill.summary}
                  </p>
                  <SkillPlatformBadges
                    platforms={skill.compatibility}
                    className="mt-auto"
                  />
                  <div className="mt-5 flex items-center justify-between border-t pt-4">
                    <CopyButton
                      value={command}
                      label={`${copyLabel}: ${skill.name}`}
                      variant="ghost"
                      className="relative z-1 -ml-4 px-4 text-brand"
                    >
                      {copyLabel}
                    </CopyButton>
                    <Button
                      asChild
                      variant="ghost"
                      size="icon"
                      className="relative z-1 -mr-2 text-muted-foreground"
                    >
                      <a
                        href={skill.packageUrl ?? skill.repository}
                        target="_blank"
                        rel="noreferrer"
                        aria-label={
                          skill.packageUrl
                            ? `${skill.name} on npm`
                            : `${skill.name} source on GitHub`
                        }
                      >
                        {skill.packageUrl ? (
                          <PackageCheckIcon className="size-5" />
                        ) : (
                          <GithubLogoIcon className="size-5" />
                        )}
                      </a>
                    </Button>
                  </div>
                </Card>
              )
            })}
          </div>
        ) : (
          <div
            role="status"
            aria-live="polite"
            className="mt-10 grid justify-items-center py-16 text-center"
          >
            <span className="grid size-16 place-items-center rounded-full raise text-brand">
              <SearchXIcon className="size-7" />
            </span>
            <h3 className="mt-6 text-section-title font-light">
              No skills match
            </h3>
            <p className="mt-2 text-muted-foreground">
              Try another keyword, or clear the filters.
            </p>
            <Button
              variant="outline"
              className="mt-6"
              onClick={() => {
                setQuery("")
                setCategory("All")
                setPlatform("All")
              }}
            >
              Clear filters
            </Button>
          </div>
        )}
      </section>

      <section id="principles" className="shell scroll-mt-24 pb-24">
        <div className="grid reveal gap-10 border-t pt-14 lg:grid-cols-[0.75fr_1.25fr] lg:gap-20 lg:pt-20">
          <h2 className="text-section-title font-light">
            Built from work,
            <br />
            not theory
          </h2>
          <dl className="grid gap-8 sm:grid-cols-3">
            {[
              [
                "Specific",
                "One clear job, with boundaries that keep the agent focused.",
              ],
              [
                "Tested",
                "Shaped by real repositories, edge cases, and revision.",
              ],
              [
                "Portable",
                "Useful across projects without losing its point of view.",
              ],
            ].map(([title, description]) => (
              <div key={title}>
                <dt className="text-lg font-medium tracking-tight">{title}</dt>
                <dd className="mt-2 leading-relaxed text-muted-foreground">
                  {description}
                </dd>
              </div>
            ))}
          </dl>
        </div>
      </section>
    </main>
  )
}
