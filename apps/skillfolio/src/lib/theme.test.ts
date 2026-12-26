// @vitest-environment jsdom

import type { MouseEvent } from "react"
import { beforeEach, describe, expect, it, vi } from "vitest"

import { applyTheme, toggleTheme } from "./theme"

const isDark = () => document.documentElement.classList.contains("dark")
const deviceIsDark = (matches: boolean) =>
  vi.stubGlobal("matchMedia", () => ({ matches }))

beforeEach(() => {
  localStorage.clear()
  document.documentElement.className = ""
})

describe("Theme", () => {
  it("follows the device until a choice is stored", () => {
    deviceIsDark(true)
    applyTheme()
    expect(isDark()).toBe(true)

    localStorage.setItem("theme", "light")
    applyTheme()
    expect(isDark()).toBe(false)
  })

  it("remembers a toggle", () => {
    deviceIsDark(false)
    applyTheme()
    toggleTheme({} as MouseEvent<HTMLElement>)
    expect(isDark()).toBe(true)

    applyTheme()
    expect(isDark()).toBe(true)
  })
})
