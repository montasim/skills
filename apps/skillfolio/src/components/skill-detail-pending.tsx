import { SkillDetailLayout } from "@/components/skill-detail-layout"
import { ReadmeSkeleton } from "@/components/readme-skeleton"
import { Card } from "@/components/ui/card"
import { Skeleton } from "@/components/ui/skeleton"

export function SkillDetailPending() {
  return (
    <SkillDetailLayout
      label="Loading skill"
      hero={
        <div>
          <Skeleton className="mb-7 h-5 w-32" />
          <Skeleton className="h-14 w-3/4" />
          <Skeleton className="mt-6 h-5 w-full max-w-2xl" />
          <Skeleton className="mt-3 h-5 w-4/5 max-w-xl" />
          <Skeleton className="mt-6 h-6 w-48" />
        </div>
      }
      install={
        <Card className="gap-4 p-5 sm:p-6">
          <Skeleton className="h-6 w-24" />
          <Skeleton className="h-16 w-full" />
        </Card>
      }
      sidebar={
        <aside className="hidden space-y-4 lg:block">
          <Skeleton className="h-6 w-24" />
          <Skeleton className="h-24 w-full" />
          <Skeleton className="h-6 w-28" />
          <Skeleton className="h-32 w-full" />
        </aside>
      }
      document={
        <article className="min-w-0 overflow-hidden rounded-2xl raise">
          <header className="flex h-19 items-center border-b px-6 sm:px-10 lg:px-14">
            <Skeleton className="h-5 w-28" />
          </header>
          <ReadmeSkeleton />
        </article>
      }
    />
  )
}
