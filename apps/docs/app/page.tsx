import { redirect } from "next/navigation"

// Middleware at middleware.ts handles language detection and redirects / to /zh or /en.
// This fallback fires only if middleware is bypassed (e.g. direct server-side access).
export default function RootPage() {
  redirect("/zh")
}
