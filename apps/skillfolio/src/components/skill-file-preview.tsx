import { SkillInstall } from "@/components/skill-install"
import { FileDocIcon } from "@/components/ui/icons"
import type { Skill } from "@/lib/skills"

/** What a skill is, shown: the opening of a real SKILL.md, then how to get it. */
export function SkillFilePreview({ skill }: { skill: Skill }) {
  return (
    <figure className="min-w-0 rounded-2xl raise">
      <figcaption className="flex items-center gap-2.5 border-b px-6 py-4 text-sm font-medium">
        <FileDocIcon className="size-5 text-brand" /> SKILL.md
        <span className="ml-auto font-normal text-muted-foreground">
          {skill.name}
        </span>
      </figcaption>
      {/* abridged from github.com/montasim/skills, skills/write-complete-project-readme */}
      <div className="mask-b-from-70% px-6 pt-5 pb-6 font-mono text-[0.8125rem] leading-relaxed text-muted-foreground">
        <p>---</p>
        <p>
          <span className="text-brand">name:</span>{" "}
          write-complete-project-readme
        </p>
        <p>
          <span className="text-brand">description:</span> Create or regenerate
          a software project&apos;s root README.md from verified repository
          evidence.
        </p>
        <p>---</p>
        <p className="mt-4 font-semibold text-foreground">
          # Write Complete Project README
        </p>
        <p className="mt-2">
          Create one complete, evidence-based project document.
        </p>
        <p className="mt-4 font-semibold text-foreground">
          ## Enforce the output contract
        </p>
        <p className="mt-2">- Write only the root README.md.</p>
        <p>- Preserve accurate project knowledge and useful links.</p>
      </div>
      <div className="border-t p-4 sm:p-5">
        <SkillInstall skill={skill} />
      </div>
    </figure>
  )
}
