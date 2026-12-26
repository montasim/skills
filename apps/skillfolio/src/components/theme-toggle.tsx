import { useEffect } from "react"

import { Button } from "@/components/ui/button"
import { MoonIcon, SunIcon } from "@/components/ui/icons"
import { applyTheme, toggleTheme } from "@/lib/theme"

export function ThemeToggle() {
  // again after hydration, in case React had to draw the document anew
  useEffect(applyTheme, [])

  return (
    <Button
      type="button"
      variant="outline"
      size="icon"
      aria-label="Switch between light and dark theme"
      onClick={toggleTheme}
    >
      <MoonIcon className="size-5 dark:hidden" />
      <SunIcon className="hidden size-5 dark:block" />
    </Button>
  )
}
