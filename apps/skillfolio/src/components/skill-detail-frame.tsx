import { Link } from "@tanstack/react-router"

import { SkillDetailLayout } from "@/components/skill-detail-layout"
import { SkillPlatformBadges } from "@/components/skill-platform-badges"
import { SkillInstall } from "@/components/skill-install"
import { SkillReadme } from "@/components/skill-readme"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import {
  ArrowLeftIcon,
  CheckIcon,
  ExternalLinkIcon,
  FileDocIcon,
  GithubLogoIcon,
  PackageCheckIcon,
} from "@/components/ui/icons"
import type { Skill } from "@/lib/skills"

type SkillDetailState =
  { status: "missing" } | { status: "ready"; skill: Skill }

function MissingSkillDetail() {
  return (
    <main className="shell flex min-h-[70vh] flex-col items-start justify-center py-20">
      <p className="text-sm font-medium text-brand">Skill not found</p>
      <h1 className="mt-3 max-w-3xl text-page-title font-light">
        Nothing lives at this slug.
      </h1>
      <Button asChild size="lg" className="mt-8">
        <Link to="/">
          <ArrowLeftIcon /> Back to the library
        </Link>
      </Button>
    </main>
  )
}

function ReadySkillDetail({ skill }: { skill: Skill }) {
  return (
    <SkillDetailLayout
      hero={
        <div>
          <Button asChild variant="ghost" className="mb-4 -ml-4 px-4">
            <Link to="/" hash="library" viewTransition>
              <ArrowLeftIcon /> Back to library
            </Link>
          </Button>
          <h1 className="max-w-3xl text-page-title font-light">{skill.name}</h1>
          <p className="mt-5 max-w-2xl text-lg leading-relaxed text-muted-foreground">
            {skill.summary}
          </p>
          <div className="mt-6 flex flex-wrap items-center gap-1.5">
            <Badge>{skill.category}</Badge>
            <Badge variant="outline">{skill.status}</Badge>
            <Badge variant="outline">v{skill.version}</Badge>
          </div>
        </div>
      }
      install={
        <Card className="gap-4 p-5 sm:p-6">
          <h2 className="flex items-center gap-2 text-base font-medium">
            <PackageCheckIcon className="size-5 text-brand" />{" "}
            {skill.packageUrl ? "Install from npm" : "Install skill"}
          </h2>
          <SkillInstall key={skill.slug} skill={skill} />
        </Card>
      }
      sidebar={
        <aside className="grid gap-8 text-sm sm:grid-cols-2 lg:sticky lg:top-28 lg:grid-cols-1">
          <div>
            <h2 className="text-lg font-medium tracking-tight">Good for</h2>
            <ul className="mt-3 space-y-2.5 text-muted-foreground">
              {skill.uses.map((use) => (
                <li key={use} className="flex gap-2.5">
                  <CheckIcon className="mt-0.5 size-4 shrink-0 text-brand" />
                  {use}
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h2 className="text-lg font-medium tracking-tight">Repository</h2>
            <dl className="mt-1 divide-y">
              <div className="flex justify-between gap-4 py-3">
                <dt className="text-muted-foreground">Owner</dt>
                <dd className="font-medium">{skill.repositoryOwner}</dd>
              </div>
            </dl>
            {skill.packageUrl ? (
              <Button asChild variant="outline" className="mt-3 w-full">
                <a href={skill.packageUrl} target="_blank" rel="noreferrer">
                  <PackageCheckIcon /> View on npm
                </a>
              </Button>
            ) : null}
            <Button asChild variant="outline" className="mt-3 w-full">
              <a href={skill.repository} target="_blank" rel="noreferrer">
                <GithubLogoIcon /> View on GitHub
              </a>
            </Button>
          </div>
          {skill.hostEvidence ? (
            <div>
              <h2 className="text-lg font-medium tracking-tight">
                Compatibility evidence
              </h2>
              <dl className="mt-1 divide-y">
                <div className="py-3">
                  <dt className="text-muted-foreground">Format</dt>
                  <dd className="mt-1 font-medium">
                    {skill.hostEvidence.format}
                  </dd>
                </div>
                <div className="flex justify-between gap-4 py-3">
                  <dt className="text-muted-foreground">Audited</dt>
                  <dd className="font-medium">
                    {skill.hostEvidence.auditedOn}
                  </dd>
                </div>
              </dl>
              <div className="space-y-4 border-t pt-3">
                <SkillPlatformBadges
                  platforms={skill.hostEvidence.runtimeVerified}
                  label="Runtime verified"
                  showAll
                />
                <SkillPlatformBadges
                  platforms={skill.hostEvidence.installerTested}
                  label="Installer tested"
                  showAll
                />
              </div>
            </div>
          ) : null}
        </aside>
      }
      document={
        <article className="min-w-0 overflow-hidden rounded-2xl raise">
          <header className="flex flex-wrap items-center justify-between gap-3 border-b px-6 py-4 sm:px-10 lg:px-14">
            <p className="flex items-center gap-2.5 font-medium">
              <FileDocIcon className="size-5 text-brand" /> README.md
            </p>
            <Button asChild variant="link" className="p-0">
              <a href={skill.readmeSourceUrl} target="_blank" rel="noreferrer">
                View source <ExternalLinkIcon className="-rotate-45" />
              </a>
            </Button>
          </header>
          <SkillReadme skill={skill} />
        </article>
      }
    />
  )
}

export function SkillDetailFrame({ state }: { state: SkillDetailState }) {
  if (state.status === "missing") return <MissingSkillDetail />
  return <ReadySkillDetail skill={state.skill} />
}
