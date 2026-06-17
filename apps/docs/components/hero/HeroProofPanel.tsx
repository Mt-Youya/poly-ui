"use client"

import type { RefObject } from "react"
import { Button } from "@polyui/react/button"
import { Input } from "@polyui/react/input"
import { Label } from "@polyui/react/label"
import { CODE, FWS, PRESETS, type FW } from "./hero-data"

interface HeroProofPanelProps {
  fw: FW
  hue: number
  radius: number
  isDark: boolean
  preset: string
  tokenText: string
  tabsRef: RefObject<HTMLDivElement | null>
  codeRef: RefObject<HTMLDivElement | null>
  cardRef: RefObject<HTMLDivElement | null>
  themeRef: RefObject<HTMLDivElement | null>
  tokenPanRef: RefObject<HTMLPreElement | null>
  onSwitchFw: (next: FW, btn: HTMLElement) => void
  onHueChange: (event: React.ChangeEvent<HTMLInputElement>) => void
  onRadiusChange: (event: React.ChangeEvent<HTMLInputElement>) => void
  onToggleDark: () => void
  onApplyPreset: (preset: (typeof PRESETS)[number]) => void
  onCardEnter: () => void
  onCardLeave: () => void
}

export function HeroProofPanel({
  fw,
  hue,
  radius,
  isDark,
  preset,
  tokenText,
  tabsRef,
  codeRef,
  cardRef,
  themeRef,
  tokenPanRef,
  onSwitchFw,
  onHueChange,
  onRadiusChange,
  onToggleDark,
  onApplyPreset,
  onCardEnter,
  onCardLeave,
}: HeroProofPanelProps) {
  return (
    <div
      className="flex flex-col gap-0 rounded-2xl overflow-hidden border border-border bg-card"
      style={{ boxShadow: `0 0 0 1px oklch(from var(--border) l c h / 0.3), 0 24px 64px oklch(0% 0 0 / 0.35)` }}
    >
      <FrameworkTabs fw={fw} tabsRef={tabsRef} onSwitchFw={onSwitchFw} />

      <div className="grid grid-cols-[1fr_auto] gap-0">
        <CodePanel fw={fw} codeRef={codeRef} />
        <LoginCardDemo cardRef={cardRef} onCardEnter={onCardEnter} onCardLeave={onCardLeave} />
      </div>

      <ThemeBar
        hue={hue}
        radius={radius}
        isDark={isDark}
        preset={preset}
        themeRef={themeRef}
        onHueChange={onHueChange}
        onRadiusChange={onRadiusChange}
        onToggleDark={onToggleDark}
        onApplyPreset={onApplyPreset}
      />

      <pre
        ref={tokenPanRef}
        className="m-0 font-mono text-xs bg-background leading-[1.7] text-primary py-[0.875rem] px-5"
        style={{
          borderTop: `1px solid oklch(from var(--border) l c h / 0.5)`,
          transition: `opacity var(--duration-fast) var(--ease-out)`,
        }}
      >
        <code>{tokenText}</code>
      </pre>
    </div>
  )
}

function FrameworkTabs({
  fw,
  tabsRef,
  onSwitchFw,
}: {
  fw: FW
  tabsRef: RefObject<HTMLDivElement | null>
  onSwitchFw: (next: FW, btn: HTMLElement) => void
}) {
  return (
    <div
      ref={tabsRef}
      role="tablist"
      aria-label="Select framework"
      onKeyDown={(e) => {
        const tabs = Array.from(e.currentTarget.querySelectorAll<HTMLButtonElement>('[role="tab"]'))
        const idx = tabs.indexOf(document.activeElement as HTMLButtonElement)
        if (idx === -1) return
        if (e.key === "ArrowRight") {
          e.preventDefault()
          const next = tabs[(idx + 1) % tabs.length]
          next.focus()
          onSwitchFw(FWS[(idx + 1) % FWS.length], next)
        } else if (e.key === "ArrowLeft") {
          e.preventDefault()
          const prev = tabs[(idx - 1 + tabs.length) % tabs.length]
          prev.focus()
          onSwitchFw(FWS[(idx - 1 + FWS.length) % FWS.length], prev)
        } else if (e.key === "Home") {
          e.preventDefault()
          tabs[0].focus()
          onSwitchFw(FWS[0], tabs[0])
        } else if (e.key === "End") {
          e.preventDefault()
          const last = tabs[tabs.length - 1]
          last.focus()
          onSwitchFw(FWS[FWS.length - 1], last)
        }
      }}
      className="relative flex p-2 gap-1 bg-muted overflow-hidden border-b border-border"
    >
      {FWS.map((f) => (
        <button
          key={f}
          role="tab"
          aria-selected={fw === f}
          tabIndex={fw === f ? 0 : -1}
          onClick={(e) => onSwitchFw(f, e.currentTarget)}
          className="flex-1 py-[0.4rem] px-3 font-mono text-xs font-medium cursor-pointer"
          style={{
            background: fw === f ? `oklch(from var(--primary) l c h / 0.12)` : "transparent",
            border: fw === f ? `1px solid oklch(from var(--primary) l c h / 0.35)` : "1px solid transparent",
            borderRadius: "calc(var(--radius) - 2px)",
            color: fw === f ? `var(--primary)` : `var(--foreground-muted)`,
            transition: `background var(--duration-fast) var(--ease-out),
                         border-color var(--duration-fast) var(--ease-out),
                         color var(--duration-instant) var(--ease-out)`,
          }}
        >
          {f}
        </button>
      ))}
    </div>
  )
}

function CodePanel({ fw, codeRef }: { fw: FW; codeRef: RefObject<HTMLDivElement | null> }) {
  return (
    <div
      ref={codeRef}
      role="tabpanel"
      aria-label={`${fw} code`}
      className="hero-code-panel bg-background overflow-hidden p-5 min-h-[260px]"
      style={{ borderRight: `1px solid oklch(from var(--border) l c h / 0.5)` }}
    >
      <div
        className="flex items-center gap-2 mb-3 pb-3"
        style={{ borderBottom: `1px solid oklch(from var(--border) l c h / 0.4)` }}
      >
        {["#ff5f57", "#febc2e", "#28c840"].map((c) => (
          <span key={c} className="inline-block w-2.5 h-2.5 rounded-full" style={{ background: c }} />
        ))}
        <span className="font-mono text-xs text-foreground-subtle ml-1">
          LoginCard.{fw === "Vue" ? "vue" : fw === "Svelte" ? "svelte" : "tsx"}
        </span>
      </div>
      <pre className="m-0 font-mono text-xs whitespace-pre-wrap leading-[1.75] break-words">
        <code>
          {CODE[fw].map((seg, i) => (
            <span
              key={i}
              className={
                seg.t === "kw"
                  ? "syn-kw"
                  : seg.t === "tag"
                    ? "syn-tag"
                    : seg.t === "prop"
                      ? "syn-prop"
                      : seg.t === "cmt"
                        ? "syn-cmt"
                        : seg.t === "str"
                          ? "syn-str"
                          : ""
              }
            >
              {seg.v}
            </span>
          ))}
        </code>
      </pre>
    </div>
  )
}

function LoginCardDemo({
  cardRef,
  onCardEnter,
  onCardLeave,
}: {
  cardRef: RefObject<HTMLDivElement | null>
  onCardEnter: () => void
  onCardLeave: () => void
}) {
  return (
    <div
      ref={cardRef}
      className="shadow-demo gsap-card hero-card-mobile-hidden flex flex-col w-[220px] p-6 gap-[0.875rem] bg-card-elevated cursor-default"
      onMouseEnter={onCardEnter}
      onMouseLeave={onCardLeave}
      role="img"
      aria-label="Live PolyUI login card - updates with theme controls"
      style={{ transformStyle: "preserve-3d" }}
    >
      <div>
        <h2 className="font-display font-bold text-lg text-foreground tracking-[-0.01em] mb-[0.2rem]">Sign in</h2>
        <p className="font-body text-xs text-foreground-muted m-0">Continue to your account</p>
      </div>

      {["Email", "Password"].map((lbl, i) => (
        <div key={lbl} className="flex flex-col gap-1">
          <Label className="text-xs">{lbl}</Label>
          <Input
            type={i === 0 ? "email" : "password"}
            readOnly
            tabIndex={-1}
            placeholder={i === 0 ? "you@example.com" : "••••••••"}
            className="h-7 text-xs"
          />
        </div>
      ))}

      <Button tabIndex={-1} className="w-full h-7 text-xs" size="sm">
        Sign in
      </Button>

      <p className="font-body text-xs text-foreground-muted text-center m-0">
        Forgot password? <span className="text-primary">Reset</span>
      </p>
    </div>
  )
}

function ThemeBar({
  hue,
  radius,
  isDark,
  preset,
  themeRef,
  onHueChange,
  onRadiusChange,
  onToggleDark,
  onApplyPreset,
}: {
  hue: number
  radius: number
  isDark: boolean
  preset: string
  themeRef: RefObject<HTMLDivElement | null>
  onHueChange: (event: React.ChangeEvent<HTMLInputElement>) => void
  onRadiusChange: (event: React.ChangeEvent<HTMLInputElement>) => void
  onToggleDark: () => void
  onApplyPreset: (preset: (typeof PRESETS)[number]) => void
}) {
  return (
    <div
      ref={themeRef}
      className="flex flex-wrap items-center gap-x-3 gap-y-3 bg-muted px-5 py-3 border-t border-border"
    >
      <div
        role="radiogroup"
        aria-label="Color presets"
        className="flex gap-1.5 shrink-0 order-1"
        onKeyDown={(e) => {
          const radios = Array.from(e.currentTarget.querySelectorAll<HTMLButtonElement>('[role="radio"]'))
          const idx = radios.indexOf(document.activeElement as HTMLButtonElement)
          if (idx === -1) return
          if (e.key === "ArrowRight" || e.key === "ArrowDown") {
            e.preventDefault()
            const next = radios[(idx + 1) % radios.length]
            next.focus()
            onApplyPreset(PRESETS[(idx + 1) % PRESETS.length])
          } else if (e.key === "ArrowLeft" || e.key === "ArrowUp") {
            e.preventDefault()
            const prev = radios[(idx - 1 + radios.length) % radios.length]
            prev.focus()
            onApplyPreset(PRESETS[(idx - 1 + PRESETS.length) % PRESETS.length])
          }
        }}
      >
        {PRESETS.map((p) => (
          <button
            key={p.id}
            role="radio"
            aria-checked={preset === p.id}
            aria-label={`${p.id} preset`}
            tabIndex={preset === p.id ? 0 : -1}
            onClick={() => onApplyPreset(p)}
            className="w-7 h-7 rounded-full border-0 cursor-pointer shrink-0"
            style={{
              background: `oklch(${isDark ? 72 : 50}% ${p.c} ${p.hue})`,
              outline: preset === p.id ? `2px solid var(--ring)` : "2px solid transparent",
              outlineOffset: "2px",
            }}
          />
        ))}
      </div>

      <div className="flex items-center gap-2 shrink-0 ml-auto sm:ml-0 order-2 sm:order-3">
        <button
          role="switch"
          aria-checked={!isDark}
          aria-label="Toggle dark/light mode"
          onClick={onToggleDark}
          onKeyDown={(e) => {
            if (e.key === " " || e.key === "Enter") {
              e.preventDefault()
              onToggleDark()
            }
          }}
          className="font-mono text-[9px] text-foreground-muted tracking-[0.04em] whitespace-nowrap cursor-pointer rounded-full bg-transparent py-[0.35rem] px-[0.65rem] border border-border"
        >
          {isDark ? "DARK" : "LIGHT"}
        </button>

        <div className="flex items-center gap-[0.3rem] py-[0.2rem] px-2 rounded-full bg-primary/10 border border-primary/30">
          <span className="w-1.5 h-1.5 rounded-full bg-primary" style={{ animation: "pulse 2s infinite" }} />
          <span className="font-mono text-[9px] text-primary tracking-[0.04em]">LIVE</span>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-[minmax(9rem,1fr)_5.5rem] gap-3 flex-1 basis-full sm:basis-[16rem] min-w-0 order-3 sm:order-2">
        <label className="grid gap-1.5 min-w-0">
          <span className="font-mono text-[9px] text-foreground-subtle tracking-[0.04em]">HUE {hue}°</span>
          <input
            type="range"
            min={0}
            max={360}
            step={1}
            value={hue}
            onChange={onHueChange}
            aria-label="Primary hue"
            className="w-full appearance-none h-1 rounded-full cursor-pointer"
            style={{
              background: `linear-gradient(to right,
                oklch(65% 0.2 0),oklch(65% 0.2 60),oklch(65% 0.2 120),
                oklch(65% 0.2 180),oklch(65% 0.2 240),oklch(65% 0.2 300),oklch(65% 0.2 360))`,
            }}
          />
        </label>

        <label className="grid gap-1.5 min-w-0">
          <span className="font-mono text-[9px] text-foreground-subtle tracking-[0.04em]">R {radius}px</span>
          <input
            type="range"
            min={0}
            max={16}
            step={1}
            value={radius}
            onChange={onRadiusChange}
            aria-label="Corner radius"
            className="w-full appearance-none h-1 rounded-full cursor-pointer"
            style={{
              background: `linear-gradient(to right,
                var(--primary) 0%, var(--primary) ${(radius / 16) * 100}%,
                var(--border) ${(radius / 16) * 100}%, var(--border) 100%)`,
            }}
          />
        </label>
      </div>
    </div>
  )
}
