/**
 * @polyui/sveltekit
 * SvelteKit integration helpers for PolyUI.
 *
 * Usage (src/routes/+layout.svelte):
 *   import "@polyui/tokens"
 *   import { PolyUIProvider } from "@polyui/sveltekit"
 */
export { isBrowser } from "@polyui/core"

/** Initializes theme from localStorage — call in +layout.svelte onMount */
export function initTheme(defaultTheme: "light" | "dark" = "dark"): void {
  if (typeof document === "undefined") return
  const saved = localStorage.getItem("polyui-theme")
  const resolved = saved ?? defaultTheme
  document.documentElement.classList.toggle("dark", resolved === "dark")
}
