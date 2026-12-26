import type { SVGProps } from "react"

import { cn } from "@/lib/utils"

/** A skill file with a prompt inside. The same drawing as public/favicon.svg. */
export function BrandMark({ className, ...props }: SVGProps<SVGSVGElement>) {
  return (
    <svg
      viewBox="0 0 40 40"
      aria-hidden="true"
      focusable="false"
      className={cn("size-9", className)}
      {...props}
    >
      <rect width="40" height="40" rx="10.5" fill="#C04A16" />
      <path
        d="M12.5 7h10L31 15.5v15a2.5 2.5 0 0 1-2.5 2.5h-16a2.5 2.5 0 0 1-2.5-2.5v-21A2.5 2.5 0 0 1 12.5 7Z"
        fill="#fff"
      />
      <path d="M22.5 7 31 15.5h-6a2.5 2.5 0 0 1-2.5-2.5Z" fill="#FFB787" />
      <path
        d="m14.5 18.5 4 4-4 4M21 27h5.5"
        fill="none"
        stroke="#C04A16"
        strokeWidth="2.6"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  )
}

/** The mark with the name beside it. */
export function BrandLogo() {
  return (
    <span className="flex items-center gap-2.5 text-xl tracking-tight">
      <BrandMark />
      <span>
        <span className="font-semibold">Skill</span>
        <span className="font-light">folio</span>
      </span>
    </span>
  )
}
