import { NextRequest, NextResponse } from "next/server"
import { LANGS, DEFAULT_LANG, type Lang } from "@/lib/i18n"

export function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl

  // Pass through if pathname already starts with a supported locale
  const hasLocale = LANGS.some((l) => pathname.startsWith(`/${l}/`) || pathname === `/${l}`)
  if (hasLocale) return

  // Determine preferred locale: cookie → Accept-Language header → default
  const cookieLang = request.cookies.get("polyui-lang")?.value as Lang | undefined
  const preferredLang: Lang =
    cookieLang && LANGS.includes(cookieLang)
      ? cookieLang
      : request.headers.get("Accept-Language")?.includes("zh")
        ? "zh"
        : DEFAULT_LANG

  return NextResponse.redirect(new URL(`/${preferredLang}${pathname === "/" ? "" : pathname}`, request.url))
}

export const config = {
  // Skip Next.js internals, API routes, and static files
  matcher: ["/((?!_next|api|favicon\\.ico|.*\\..*).*)"],
}
