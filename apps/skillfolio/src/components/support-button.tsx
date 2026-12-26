import { Button } from "@/components/ui/button"
import { CoffeeIcon, XIcon } from "@/components/ui/icons"

/**
 * Opens the SupportKori panel in place of the widget's own button, which cannot
 * be reached by keyboard. Without the widget it is a link to the same page.
 */
export function SupportButton() {
  return (
    <Button asChild variant="outline" className="max-sm:size-11 max-sm:p-0">
      <a
        href="https://www.supportkori.com/montasim"
        target="_blank"
        rel="noreferrer"
        aria-label="Support this project"
        onClick={(event) => {
          const widget = document.querySelector<HTMLElement>(".sk-widget-btn")
          if (!widget) return
          event.preventDefault()
          widget.click()
        }}
      >
        <CoffeeIcon className="text-brand in-[body:has(.sk-widget-iframe-container.open)]:hidden" />
        <XIcon className="hidden in-[body:has(.sk-widget-iframe-container.open)]:block" />
        <span className="max-sm:hidden">Support</span>
      </a>
    </Button>
  )
}
