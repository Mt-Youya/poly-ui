/**
 * Re-export shared utilities from @polyui/core.
 * This file exists as `@/lib/utils` so shadcn CLI can resolve imports
 * it writes into generated components.
 */
export { cn, isBrowser, noop, createDisplayName } from "@polyui/core/lib/utils"
