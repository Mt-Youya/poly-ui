/**
 * @polyui/next
 * Next.js App Router integration helpers for PolyUI.
 *
 * Usage (app/layout.tsx):
 *   import { PolyUIProvider } from "@polyui/next"
 *   export default function RootLayout({ children }) {
 *     return <html><body><PolyUIProvider>{children}</PolyUIProvider></body></html>
 *   }
 */
export { PolyUIProvider } from "./provider"
export type { PolyUIProviderProps } from "./provider"
