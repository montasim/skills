import type { MouseEvent } from "react"

/** The stored choice wins; before a choice the device decides. Self-contained: it also runs inline in the head. */
export function applyTheme() {
  let stored: string | null = null
  try {
    stored = localStorage.getItem("theme")
  } catch {
    // storage can be blocked; the device setting still works
  }
  document.documentElement.classList.toggle(
    "dark",
    stored
      ? stored === "dark"
      : matchMedia("(prefers-color-scheme: dark)").matches
  )
}

/** Swaps the theme, spreading from the button where the browser can. */
export function toggleTheme(event: MouseEvent<HTMLElement>) {
  const root = document.documentElement
  const swap = () => {
    const dark = root.classList.toggle("dark")
    try {
      localStorage.setItem("theme", dark ? "dark" : "light")
    } catch {
      // the choice then lasts until the page is left
    }
  }

  if (
    !("startViewTransition" in document) ||
    matchMedia("(prefers-reduced-motion: reduce)").matches
  ) {
    swap()
    return
  }

  const box = event.currentTarget.getBoundingClientRect()
  root.style.setProperty("--wipe-x", `${box.x + box.width / 2}px`)
  root.style.setProperty("--wipe-y", `${box.y + box.height / 2}px`)
  root.dataset.wipe = ""
  const done = () => delete root.dataset.wipe
  document.startViewTransition(swap).finished.then(done, done)
}
