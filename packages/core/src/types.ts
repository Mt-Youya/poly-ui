/**
 * Shared type utilities for PolyUI components.
 * These types ensure consistent prop contracts across all four framework packages.
 */

/** Shared component size variants */
export type ComponentSize = "sm" | "default" | "lg" | "icon"

/** Shared button / action variants */
export type ButtonVariant = "default" | "destructive" | "outline" | "secondary" | "ghost" | "link"

/** Shared badge variants */
export type BadgeVariant = "default" | "secondary" | "destructive" | "outline"

/** Shared input variants */
export type InputVariant = "default" | "ghost"

/** Props every component should accept */
export interface BaseProps {
  /** Additional CSS class names — merged via cn() */
  className?: string
}

/** Async-aware event handler */
export type EventHandler<T = Event> = (event: T) => void | Promise<void>
