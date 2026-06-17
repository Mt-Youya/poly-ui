import { clsx, type ClassValue } from "clsx"
import { twMerge } from "tailwind-merge"

/**
 * Merges Tailwind CSS classes with conflict resolution.
 * Mirrors @polyui/core cn() — available here without a workspace import.
 */
export function cn(...inputs: ClassValue[]): string {
  return twMerge(clsx(inputs))
}
