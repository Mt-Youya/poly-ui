"use client"

import { useEffect, useMemo, useRef, useState } from "react"
import { Button } from "@polyui/react/button"
import { Input } from "@polyui/react/input"
import { Label } from "@polyui/react/label"
import { Badge } from "@polyui/react/badge"
import { Card, CardHeader, CardTitle, CardContent } from "@polyui/react/card"
import type { Dictionary } from "@/lib/i18n"

/* ── ④ Playground：实时 token.css 编辑器 ─────────────────────────
   两面板布局——左侧代码编辑器，右侧实时预览。
   共享一个 rounded-2xl 容器，形成精密仪器分屏感。
────────────────────────────────────────────────────────────── */

const INITIAL_TOKENS = `:root {
  --primary: oklch(0.72 0.18 55);
  --radius:  8px;
}`

/**
 * 只解析第一个 :root {} 块内的自定义属性。
 * 忽略 .dark、[data-theme] 等其他选择器，
 * 防止后续声明覆盖 :root 的值导致预览错乱。
 */
function parseTokens(css: string): Record<string, string> {
  const result: Record<string, string> = {}
  // 提取第一个 :root { ... } 块
  const rootMatch = css.match(/:root\s*\{([^}]*)\}/)
  const block = rootMatch ? rootMatch[1] : css
  const regex = /--([\w-]+)\s*:\s*([^;]+);/g
  let m: RegExpExecArray | null
  while ((m = regex.exec(block)) !== null) {
    result[`--${m[1]}`] = m[2].trim()
  }
  return result
}

function validateTokens(tokens: Record<string, string>): string[] {
  if (typeof CSS === "undefined") return []
  const errors: string[] = []
  for (const [prop, value] of Object.entries(tokens)) {
    const v = value.trim()
    if (/oklch\(|rgb\(|hsl\(|color\(|#[0-9a-fA-F]/i.test(v)) {
      if (!CSS.supports("background-color", v)) {
        errors.push(`${prop}: invalid — "${v.slice(0, 40)}"`)
      }
    } else if (/[\d.]+\s*(rem|px|em|vw|vh|ch|%)$/.test(v)) {
      if (!CSS.supports("border-radius", v)) {
        errors.push(`${prop}: invalid — "${v.slice(0, 40)}"`)
      }
    }
  }
  return errors
}

export function PlaygroundSection({ dict }: { dict: Dictionary }) {
  const editorRef = useRef<HTMLTextAreaElement>(null)
  const [previewTokens, setPreviewTokens] = useState(() => parseTokens(INITIAL_TOKENS))
  const validationErrors = useMemo(() => validateTokens(previewTokens), [previewTokens])

  useEffect(() => {
    const id = window.setInterval(() => {
      const value = editorRef.current?.value
      if (typeof value === "string") {
        setPreviewTokens((current) => {
          const next = parseTokens(value)
          return JSON.stringify(current) === JSON.stringify(next) ? current : next
        })
      }
    }, 150)

    return () => window.clearInterval(id)
  }, [])

  const handleChange = (e: React.ChangeEvent<HTMLTextAreaElement> | React.FormEvent<HTMLTextAreaElement>) => {
    setPreviewTokens(parseTokens(e.currentTarget.value))
  }

  const reset = () => {
    if (editorRef.current) {
      editorRef.current.value = INITIAL_TOKENS
    }
    setPreviewTokens(parseTokens(INITIAL_TOKENS))
  }

  const primary = previewTokens["--primary"] ?? "oklch(0.72 0.18 55)"
  const primaryForeground = previewTokens["--primary-foreground"] ?? "oklch(0.15 0.01 55)"
  const radius = previewTokens["--radius"] ?? "8px"

  return (
    <section id="playground" className="section px-6 md:px-10" aria-labelledby="playground-heading">
      {/* ── Section header ──────────────────────────────────────────── */}
      <p className="font-mono text-xs text-foreground-subtle tracking-[0.06em] uppercase mb-3">
        {dict.playground.eyebrow}
      </p>
      <h2 id="playground-heading" className="font-display font-bold text-3xl tracking-[-0.02em] text-foreground mb-3">
        {dict.playground.heading}
      </h2>
      <p className="prose-width mb-10 font-body text-lg text-foreground-muted leading-relaxed">{dict.playground.sub}</p>

      {/* ── Split-panel instrument ──────────────────────────────────── */}
      <div
        className="grid md:grid-cols-2 max-w-4xl overflow-hidden rounded-2xl border border-border"
        style={{
          boxShadow: `0 0 0 1px oklch(from var(--border) l c h / 0.3), 0 8px 32px oklch(0% 0 0 / 0.28)`,
        }}
      >
        {/* ── Left: editor ──────────────────────────────────────────── */}
        <div className="flex flex-col bg-background border-r border-border">
          {/* File-tab header */}
          <div className="flex items-center justify-between px-4 py-2.5 bg-muted border-b border-border">
            <div className="flex items-center gap-2">
              {/* amber dot — matches Hero LIVE dot */}
              <span
                className="inline-block w-[7px] h-[7px] rounded-full bg-primary shrink-0"
                style={{ animation: "pulse 2s infinite" }}
              />
              <span className="font-mono text-xs text-foreground-muted">token.css</span>
            </div>
            <button
              onClick={reset}
              className="font-mono text-xs text-foreground-subtle bg-transparent border-0 cursor-pointer"
              style={{ transition: `color var(--duration-fast) var(--ease-out)` }}
              onMouseEnter={(e) => (e.currentTarget.style.color = `var(--foreground)`)}
              onMouseLeave={(e) => (e.currentTarget.style.color = `var(--foreground-subtle)`)}
            >
              {dict.playground.reset}
            </button>
          </div>

          {/* Textarea — blends into the panel surface */}
          <textarea
            ref={editorRef}
            defaultValue={INITIAL_TOKENS}
            onChange={handleChange}
            onInput={handleChange}
            aria-label={dict.playground.editorLabel}
            spellCheck={false}
            className="token-editor rounded-none flex-1 font-mono text-sm border-0 bg-background resize-none caret-primary min-h-[260px]"
          />

          {/* Validation errors — minimal, inline */}
          {validationErrors.length > 0 && (
            <div className="border-t border-destructive/35 bg-destructive/[0.06] py-[0.625rem] px-4">
              {validationErrors.map((err, i) => (
                <p key={i} className="font-mono text-xs text-destructive leading-relaxed">
                  ✕ {err}
                </p>
              ))}
            </div>
          )}

          {/* Hint */}
          <div className="px-4 py-2.5 border-t border-border bg-muted">
            <p className="font-mono text-xs text-foreground-subtle leading-relaxed">{dict.playground.hint}</p>
          </div>
        </div>

        {/* ── Right: live preview ──────────────────────────────────── */}
        <div className="flex flex-col bg-card">
          {/* Preview header — mirrors Hero LIVE badge */}
          <div className="flex items-center justify-between px-4 py-2.5 bg-muted border-b border-border">
            <span className="font-mono text-xs text-foreground-muted tracking-[0.04em] uppercase">
              {dict.playground.previewLabel}
            </span>

            {/* Exact copy of Hero LIVE badge */}
            <div className="flex items-center gap-[0.3rem] py-[0.2rem] px-2 bg-primary/10 border border-primary/30 rounded-full">
              <span className="w-1.5 h-1.5 rounded-full bg-primary" style={{ animation: "pulse 2s infinite" }} />
              <span className="font-mono text-[9px] text-primary tracking-[0.04em]">LIVE</span>
            </div>
          </div>

          {/*
            Components — inject only what the editor controls.
            Tailwind v4 utilities use --color-* aliases, so inject those too.
            Tailwind v4 @theme registers --radius-* as computed properties at :root,
            so setting --radius alone won't cascade into them.
            We must inject all --radius-* explicitly so rounded-* utilities respond.
          */}
          <div
            className="flex flex-col gap-5 p-6"
            style={
              {
                "--primary": primary,
                "--primary-foreground": primaryForeground,
                "--ring": primary,
                "--color-primary": primary,
                "--color-primary-foreground": primaryForeground,
                "--color-ring": primary,
                "--radius": radius,
                "--radius-xs": `calc(${radius} * 0.5)`,
                "--radius-sm": `calc(${radius} * 0.75)`,
                "--radius-md": radius,
                "--radius-lg": `calc(${radius} * 1.5)`,
                "--radius-xl": `calc(${radius} * 2)`,
                "--radius-2xl": `calc(${radius} * 3)`,
              } as React.CSSProperties
            }
          >
            {/* Buttons */}
            <div className="flex gap-3 flex-wrap">
              <Button>{dict.playground.btn1}</Button>
              <Button variant="outline">{dict.playground.btn2}</Button>
            </div>

            {/* Input */}
            <div className="flex flex-col gap-1.5">
              <Label>{dict.playground.inputLabel}</Label>
              <Input readOnly tabIndex={-1} placeholder={dict.playground.inputPlaceholder} />
            </div>

            {/* Badges */}
            <div className="flex gap-2 flex-wrap">
              <Badge>{dict.playground.badge1}</Badge>
              <Badge variant="secondary">{dict.playground.badge2}</Badge>
              <Badge variant="outline">{dict.playground.badge3}</Badge>
            </div>

            {/* Card */}
            <Card>
              <CardHeader className="pb-2 pt-4 px-4">
                <CardTitle className="text-sm">{dict.playground.cardTitle}</CardTitle>
              </CardHeader>
              <CardContent className="px-4 pb-4 pt-0">
                <p className="text-xs text-muted-foreground leading-relaxed">{dict.playground.cardBody}</p>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </section>
  )
}
