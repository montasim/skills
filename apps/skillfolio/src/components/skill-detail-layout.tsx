import type { ReactNode } from "react"

type SkillDetailLayoutProps = {
  label?: string
  hero: ReactNode
  install: ReactNode
  sidebar: ReactNode
  document: ReactNode
}

export function SkillDetailLayout({
  label,
  hero,
  install,
  sidebar,
  document,
}: SkillDetailLayoutProps) {
  return (
    <main aria-label={label}>
      <section className="shell grid items-end gap-10 pt-8 pb-14 lg:pt-12 lg:pb-20 xl:grid-cols-2 xl:gap-20">
        <div className="min-w-0">{hero}</div>
        <div className="min-w-0">{install}</div>
      </section>
      <section className="shell grid items-start gap-10 pb-20 lg:grid-cols-[280px_minmax(0,1fr)] lg:gap-20">
        {sidebar}
        {document}
      </section>
    </main>
  )
}
