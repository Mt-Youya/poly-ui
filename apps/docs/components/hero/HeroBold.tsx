"use client"

import { useCallback, useRef, useState } from "react"
import gsap from "gsap"
import { useGSAP } from "@gsap/react"
import type { Dictionary, Lang } from "@/lib/i18n"
import { HeroNav } from "./HeroNav"
import { HeroProofPanel } from "./HeroProofPanel"
import { PRESETS, type FW } from "./hero-data"

gsap.registerPlugin()

interface HeroBoldProps {
  dict: Dictionary
  lang: Lang
}

export function HeroBold({ dict, lang }: HeroBoldProps) {
  const [fw, setFw] = useState<FW>("React")
  const [hue, setHue] = useState(55)
  const [radius, setRadius] = useState(8)
  const [isDark, setIsDark] = useState(true)
  const [preset, setPreset] = useState("amber")

  const heroRef = useRef<HTMLElement>(null)
  const rightRef = useRef<HTMLDivElement>(null)
  const headRef = useRef<HTMLHeadingElement>(null)
  const subRef = useRef<HTMLParagraphElement>(null)
  const ctasRef = useRef<HTMLDivElement>(null)
  const tabsRef = useRef<HTMLDivElement>(null)
  const codeRef = useRef<HTMLDivElement>(null)
  const cardRef = useRef<HTMLDivElement>(null)
  const themeRef = useRef<HTMLDivElement>(null)
  const tokenPanRef = useRef<HTMLPreElement>(null)

  useGSAP(
    () => {
      const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches
      if (reduced) return

      const words = headRef.current?.querySelectorAll(".gsap-word")
      const tl = gsap.timeline({ delay: 0.15 })

      if (words?.length) {
        tl.from(words, { y: 40, opacity: 0, duration: 0.65, ease: "power3.out", stagger: 0.07 })
      }

      if (subRef.current) {
        tl.from(subRef.current, { y: 20, opacity: 0, duration: 0.5, ease: "power2.out" }, "-=0.35")
      }

      if (ctasRef.current?.children) {
        tl.from(
          Array.from(ctasRef.current.children),
          { y: 16, opacity: 0, duration: 0.4, ease: "power2.out", stagger: 0.08 },
          "-=0.25"
        )
      }

      if (rightRef.current) {
        tl.from(rightRef.current, { x: 32, opacity: 0, duration: 0.7, ease: "power3.out" }, "-=0.55")
      }

      if (cardRef.current) {
        tl.from(cardRef.current, { scale: 0.91, opacity: 0, duration: 0.65, ease: "back.out(1.15)" }, "-=0.5")
      }

      if (themeRef.current) {
        tl.from(themeRef.current, { y: 14, opacity: 0, duration: 0.45, ease: "power2.out" }, "-=0.3")
      }
    },
    { scope: heroRef }
  )

  const switchFw = useCallback(
    (next: FW) => {
      if (next === fw) return

      if (codeRef.current) {
        gsap.to(codeRef.current, {
          opacity: 0,
          duration: 0.12,
          ease: "power1.in",
          onComplete: () => {
            setFw(next)
            gsap.to(codeRef.current!, { opacity: 1, duration: 0.15, ease: "power1.out" })
          },
        })
      } else {
        setFw(next)
      }
    },
    [fw]
  )

  const applyVars = useCallback((h: number, r: number, dark: boolean) => {
    const root = document.documentElement
    if (dark) {
      root.removeAttribute("data-theme")
      root.style.setProperty("--primary", `oklch(0.72 0.18 ${h})`)
      root.style.setProperty("--ring", `oklch(0.72 0.18 ${h})`)
      root.style.setProperty("--primary-foreground", `oklch(0.15 0.01 ${h})`)
    } else {
      root.setAttribute("data-theme", "light")
      root.style.setProperty("--primary", `oklch(0.48 0.20 ${h})`)
      root.style.setProperty("--ring", `oklch(0.48 0.20 ${h})`)
      root.style.setProperty("--primary-foreground", `oklch(0.98 0.002 ${h})`)
    }
    root.style.setProperty("--radius", `${r}px`)
    try {
      localStorage.setItem("polyui-theme", dark ? "dark" : "light")
    } catch {
      /* noop */
    }
  }, [])

  const handleHue = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = Number(e.target.value)
    setHue(value)
    setPreset("custom")
    applyVars(value, radius, isDark)
  }

  const handleRadius = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = Number(e.target.value)
    setRadius(value)
    applyVars(hue, value, isDark)
  }

  const toggleDark = () => {
    const next = !isDark
    setIsDark(next)
    applyVars(hue, radius, next)
  }

  const applyPreset = (nextPreset: (typeof PRESETS)[number]) => {
    setPreset(nextPreset.id)
    setHue(nextPreset.hue)
    applyVars(nextPreset.hue, radius, isDark)
  }

  const onCardEnter = () => {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches
    if (reduced || !cardRef.current) return
    gsap.to(cardRef.current, {
      rotateY: 5,
      rotateX: -3,
      scale: 1.025,
      duration: 0.35,
      ease: "power2.out",
      transformPerspective: 900,
    })
  }

  const onCardLeave = () => {
    if (!cardRef.current) return
    gsap.to(cardRef.current, { rotateY: 0, rotateX: 0, scale: 1, duration: 0.55, ease: "back.out(1.15)" })
  }

  const selector = isDark ? ":root" : '[data-theme="light"]'
  const lightness = isDark ? "0.72" : "0.48"
  const chroma = isDark ? "0.18" : "0.20"
  const tokenText = `${selector} {\n  --primary: oklch(${lightness} ${chroma} ${hue});\n  --radius:  ${radius}px;\n}`

  return (
    <>
      <HeroNav dict={dict} lang={lang} isDark={isDark} onToggleDark={toggleDark} />

      <div className="overflow-hidden w-full max-w-full">
        <section
          ref={heroRef}
          aria-label="PolyUI self-proving demo"
          className="grid grid-cols-1 items-center relative z-[1] pt-24 pb-16 px-6 min-h-dvh"
        >
          <div className="hero-split">
            <HeroCopy dict={dict} headRef={headRef} subRef={subRef} ctasRef={ctasRef} />

            <div ref={rightRef}>
              <HeroProofPanel
                fw={fw}
                hue={hue}
                radius={radius}
                isDark={isDark}
                preset={preset}
                tokenText={tokenText}
                tabsRef={tabsRef}
                codeRef={codeRef}
                cardRef={cardRef}
                themeRef={themeRef}
                tokenPanRef={tokenPanRef}
                onSwitchFw={switchFw}
                onHueChange={handleHue}
                onRadiusChange={handleRadius}
                onToggleDark={toggleDark}
                onApplyPreset={applyPreset}
                onCardEnter={onCardEnter}
                onCardLeave={onCardLeave}
              />
            </div>
          </div>
        </section>
      </div>
    </>
  )
}

function HeroCopy({
  dict,
  headRef,
  subRef,
  ctasRef,
}: {
  dict: Dictionary
  headRef: React.RefObject<HTMLHeadingElement | null>
  subRef: React.RefObject<HTMLParagraphElement | null>
  ctasRef: React.RefObject<HTMLDivElement | null>
}) {
  return (
    <div className="flex flex-col gap-[1.75rem]">
      <p className="font-mono text-xs text-primary tracking-[0.04em] m-0">React · Vue · Svelte · Solid</p>

      <h1
        ref={headRef}
        className="font-display font-extrabold text-foreground m-0 max-w-[660px] leading-[1.04] tracking-[-0.035em]"
        style={{ fontSize: "clamp(3.2rem, 5vw, 5.2rem)" }}
      >
        <span className="gsap-word">Same</span> <span className="gsap-word">Component.</span>
        <br />
        <span className="gsap-word text-primary">Four</span> <span className="gsap-word text-primary">Frameworks.</span>
      </h1>

      <p ref={subRef} className="font-body text-lg text-foreground-muted leading-relaxed max-w-[420px] m-0">
        {dict.hero.sub}
      </p>

      <div ref={ctasRef} className="flex gap-[0.875rem] flex-wrap">
        <a
          href="#install"
          className="inline-flex items-center gap-[0.4rem] bg-primary text-primary-foreground font-body font-semibold text-sm no-underline rounded-md tracking-[0.01em] py-[0.7rem] px-6"
        >
          {dict.hero.cta1}
          <svg width="14" height="14" viewBox="0 0 16 16" fill="none" aria-hidden="true">
            <path
              d="M3 8h10M9 4l4 4-4 4"
              stroke="currentColor"
              strokeWidth="1.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </a>
        <a
          href="#gallery"
          className="inline-flex items-center bg-transparent text-foreground font-body font-medium text-sm no-underline rounded-md py-[0.7rem] px-6 border border-border"
        >
          {dict.hero.cta2}
        </a>
      </div>

      <div className="flex gap-6 pt-2" style={{ borderTop: `1px solid oklch(from var(--border) l c h / 0.4)` }}>
        {["React / Vue / Svelte / Solid", "Tailwind v4 + OKLCH tokens", "MIT License"].map((label) => (
          <span key={label} className="font-mono text-xs text-foreground-subtle">
            {label}
          </span>
        ))}
      </div>
    </div>
  )
}
