import { Badge } from "@/components/ui/badge"

const visiblePlatformLimit = 2

const platformLabels: Record<string, string> = {
  "OpenAI Codex": "Codex",
  "Claude Code": "Claude Code",
  "Gemini CLI": "Gemini CLI",
  "Google Antigravity": "Antigravity",
  "Antigravity CLI": "Antigravity CLI",
  Cursor: "Cursor",
  "GitHub Copilot": "GitHub Copilot",
  OpenCode: "OpenCode",
}

export function platformLabel(platform: string) {
  return platformLabels[platform] ?? platform
}

function platformBadgeClass(platform: string) {
  if (platform === "OpenAI Codex") {
    return "bg-ink/7 text-ink"
  }

  if (platform === "Claude Code") {
    return "bg-brand-soft/60 text-brand"
  }

  return "bg-fog text-ink/80"
}

type SkillPlatformBadgesProps = {
  platforms: readonly string[]
  label?: string
  showAll?: boolean
  className?: string
}

export function SkillPlatformBadges({
  platforms,
  label = "Documented format",
  showAll = false,
  className,
}: SkillPlatformBadgesProps) {
  const visiblePlatforms = showAll
    ? platforms
    : platforms.slice(0, visiblePlatformLimit)
  const remainingPlatforms = showAll
    ? []
    : platforms.slice(visiblePlatformLimit)
  const remainingLabel = `+${remainingPlatforms.length} ${
    remainingPlatforms.length === 1 ? "platform" : "platforms"
  }`

  return (
    <div className={className}>
      <p className="mb-2 text-xs text-muted-foreground">{label}</p>
      <ul className="flex flex-wrap gap-1.5" aria-label={label}>
        {visiblePlatforms.map((platform) => (
          <li key={platform}>
            <Badge variant="outline" className={platformBadgeClass(platform)}>
              {platformLabel(platform)}
            </Badge>
          </li>
        ))}
        {remainingPlatforms.length ? (
          <li>
            <Badge
              variant="outline"
              className="border-ink/15 text-muted-foreground"
              title={`Also documented for ${remainingPlatforms.join(", ")}`}
              aria-label={`Also documented for ${remainingPlatforms.join(", ")}`}
            >
              {remainingLabel}
            </Badge>
          </li>
        ) : null}
      </ul>
    </div>
  )
}
