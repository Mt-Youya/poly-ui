/**
 * Utility helpers shared across PolyUI framework packages.
 */
import { type ClassValue, clsx } from "clsx"
import { twMerge } from "tailwind-merge"

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}

/**
 * Creates a display name for dev tools (React DevTools, Vue DevTools, etc.)
 */
export function createDisplayName(pkg: string, name: string): string {
  return `@polyui/${pkg}/${name}`
}

/**
 * Checks if code is running in a browser environment.
 * Safe to use in SSR contexts (Next.js, Nuxt, SvelteKit, SolidStart).
 */
export const isBrowser = typeof window !== "undefined"

/**
 * No-op function for default callback props.
 */
// eslint-disable-next-line @typescript-eslint/no-empty-function
export const noop = (): void => {}
