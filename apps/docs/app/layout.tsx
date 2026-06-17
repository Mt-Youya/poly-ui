import { Bricolage_Grotesque, Schibsted_Grotesk } from "next/font/google"
import { cookies } from "next/headers"
import { Toaster } from "@polyui/react/sonner"
import "./styles/index.css"

/* ── Fonts — MASTER.md §2 ─────────────────────────────────────────────
   Display: Bricolage Grotesque  — Google Fonts
   Body:    Schibsted Grotesk    — Google Fonts
   Mono:    Iosevka              — Bunny Fonts CDN (not on Google Fonts)
──────────────────────────────────────────────────────────────────────── */
const bricolage = Bricolage_Grotesque({
  subsets: ["latin"],
  weight: ["600", "700", "800"],
  variable: "--font-bricolage",
  display: "swap",
})
const schibsted = Schibsted_Grotesk({
  subsets: ["latin"],
  weight: ["400", "500", "700"],
  variable: "--font-schibsted",
  display: "swap",
})

export default async function RootLayout({ children }: { children: React.ReactNode }) {
  // Read lang preference from cookie to set html[lang] on initial render.
  // Avoids a lang-attribute FOUC while keeping the root layout as a Server Component.
  const cookieStore = await cookies()
  const langCookie = cookieStore.get("polyui-lang")?.value
  const htmlLang = langCookie === "en" ? "en" : "zh-CN"

  return (
    <html lang={htmlLang} suppressHydrationWarning>
      <head>
        {/* Theme FOUC prevention — must run before first paint */}
        <script
          dangerouslySetInnerHTML={{
            __html:
              "try{var t=localStorage.getItem('polyui-theme');if(t==='light')document.documentElement.setAttribute('data-theme','light');}catch(e){}",
          }}
        />
        {/* Iosevka — not on Google Fonts; served by Bunny Fonts CDN */}
        <link rel="preconnect" href="https://fonts.bunny.net" />
        <link href="https://fonts.bunny.net/css?family=iosevka:400,500&display=swap" rel="stylesheet" />
      </head>
      <body
        className={`${bricolage.variable} ${schibsted.variable}`}
        style={
          {
            "--font-display": "var(--font-bricolage)",
            "--font-body": "var(--font-schibsted)",
            "--font-mono": '"Iosevka", "Iosevka Web", ui-monospace, monospace',
          } as React.CSSProperties
        }
      >
        {/* Skip nav — WCAG 2.4.1 bypass blocks */}
        <a href="#main-content" className="skip-nav">
          Skip to main content
        </a>

        {/* noscript: static fallback for Hero demo — MASTER.md §9 */}
        <noscript>
          <div
            className="fixed top-0 left-0 right-0 z-[9998] py-3 px-6 text-[13px]"
            style={{
              background: "oklch(19% 0.006 222)",
              borderBottom: "1px solid oklch(28% 0.008 222)",
              fontFamily: "ui-monospace, monospace",
              color: "oklch(60% 0.008 75)",
            }}
          >
            JavaScript is required for the interactive PolyUI demo. The component library itself is fully
            server-renderable.
          </div>
        </noscript>

        {children}
        <Toaster />
      </body>
    </html>
  )
}
