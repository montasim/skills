import { useState } from "react"

import { CopyButton } from "@/components/copy-button"
import { platformLabel } from "@/components/skill-platform-badges"
import { Button } from "@/components/ui/button"
import { installCommandFor } from "@/lib/skills"
import type { Skill } from "@/lib/skills"

/** The install command, written for the agent the visitor picks. */
export function SkillInstall({ skill }: { skill: Skill }) {
  const [platform, setPlatform] = useState(skill.compatibility[0])
  const command = installCommandFor(skill, platform)
  const differs = skill.compatibility.some(
    (other) => installCommandFor(skill, other) !== command
  )

  return (
    <div>
      {differs ? (
        <div
          role="group"
          aria-label="Install for"
          className="mb-3 flex flex-wrap gap-1"
        >
          {skill.compatibility.map((item) => (
            <Button
              key={item}
              type="button"
              variant="ghost"
              aria-pressed={item === platform}
              className="px-3.5 text-muted-foreground aria-pressed:bg-secondary aria-pressed:text-foreground"
              onClick={() => setPlatform(item)}
            >
              {platformLabel(item)}
            </Button>
          ))}
        </div>
      ) : null}
      <div className="flex flex-col gap-3 rounded-xl bg-code p-2 pl-5 text-white max-sm:p-4 sm:flex-row sm:items-center">
        <code className="min-w-0 flex-1 py-2 font-mono text-[0.8125rem] leading-relaxed wrap-anywhere">
          {command}
        </code>
        <CopyButton value={command} label="Copy install command">
          Copy
        </CopyButton>
      </div>
    </div>
  )
}
