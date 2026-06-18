"use client"

import { type ReactElement, useId, useState } from "react"
import { cn } from "@polyui/core/lib/utils"
import { CopyButton } from "./CopyButton"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@polyui/react"

type Framework = "React" | "Vue" | "Svelte" | "Solid"

const langLabel: Record<Framework, string> = {
  React: "tsx",
  Vue: "vue",
  Svelte: "svelte",
  Solid: "tsx",
}

/* ── Framework brand icons ───────────────────────────────────────── */

type IconProps = { active: boolean }

function ReactIcon(_: IconProps) {
  // 三条描边椭圆轨道 + 中心实心圆点 — 还原官方 React atom logo
  return (
    <svg viewBox="0 0 24 24" width="14" height="14" fill="none" aria-hidden>
      {/* center dot */}
      <circle cx="12" cy="12" r="2.05" fill="currentColor" />
      {/* orbit 1 — horizontal */}
      <ellipse cx="12" cy="12" rx="10" ry="3.8" stroke="currentColor" strokeWidth="1.15" />
      {/* orbit 2 — rotated 60° */}
      <ellipse cx="12" cy="12" rx="10" ry="3.8" stroke="currentColor" strokeWidth="1.15" transform="rotate(60 12 12)" />
      {/* orbit 3 — rotated 120° */}
      <ellipse
        cx="12"
        cy="12"
        rx="10"
        ry="3.8"
        stroke="currentColor"
        strokeWidth="1.15"
        transform="rotate(120 12 12)"
      />
    </svg>
  )
}

function VueIcon(_: IconProps) {
  return (
    <svg viewBox="0 0 24 24" width="14" height="14" fill="currentColor" aria-hidden>
      <path d="M24 1.61h-9.94L12 5.16 9.94 1.61H0l12 20.78ZM12 14.08 5.16 2.23H9.59L12 6.41l2.41-4.18h4.43Z" />
    </svg>
  )
}

function SvelteIcon(_: IconProps) {
  return (
    <svg viewBox="0 0 24 24" width="14" height="14" fill="currentColor" aria-hidden>
      <path d="M10.354 21.125a4.44 4.44 0 0 1-4.765-1.767 4.109 4.109 0 0 1-.703-3.107 3.898 3.898 0 0 1 .134-.522l.105-.321.287.21a7.21 7.21 0 0 0 2.186 1.092l.208.063-.02.208a1.253 1.253 0 0 0 .226.83 1.337 1.337 0 0 0 1.435.533 1.231 1.231 0 0 0 .343-.15l5.59-3.562a1.164 1.164 0 0 0 .524-.778 1.242 1.242 0 0 0-.211-.937 1.337 1.337 0 0 0-1.435-.533 1.231 1.231 0 0 0-.343.15l-2.133 1.36a4.078 4.078 0 0 1-1.135.499 4.44 4.44 0 0 1-4.765-1.766 4.109 4.109 0 0 1-.703-3.108 3.855 3.855 0 0 1 1.742-2.582l5.589-3.563a4.072 4.072 0 0 1 1.135-.499 4.44 4.44 0 0 1 4.765 1.767 4.109 4.109 0 0 1 .703 3.107 3.948 3.948 0 0 1-.134.522l-.105.321-.287-.21a7.204 7.204 0 0 0-2.186-1.092l-.208-.063.02-.208a1.253 1.253 0 0 0-.226-.83 1.337 1.337 0 0 0-1.435-.533 1.228 1.228 0 0 0-.343.15L8.62 8.822a1.167 1.167 0 0 0-.524.778 1.242 1.242 0 0 0 .211.937 1.338 1.338 0 0 0 1.435.533 1.235 1.235 0 0 0 .344-.151l2.132-1.36a4.067 4.067 0 0 1 1.135-.498 4.44 4.44 0 0 1 4.765 1.766 4.109 4.109 0 0 1 .703 3.108 3.857 3.857 0 0 1-1.742 2.583l-5.589 3.562a4.072 4.072 0 0 1-1.135.499z" />
    </svg>
  )
}

function SolidIcon(_: IconProps) {
  // 始终渲染彩色渐变版，opacity 由外层 span 控制（对齐 React/Vue/Svelte 的 currentColor 机制）
  // 渐变 ID 用 useId 隔离，避免多实例冲突
  const uid = useId().replace(/:/g, "")
  return (
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 166 155.3" width="14" height="14" aria-hidden>
      <defs>
        <linearGradient id={`${uid}a`} gradientUnits="userSpaceOnUse" x1="27.5" y1="3" x2="152" y2="63.5">
          <stop offset=".1" stopColor="#76b3e1" />
          <stop offset=".3" stopColor="#dcf2fd" />
          <stop offset="1" stopColor="#76b3e1" />
        </linearGradient>
        <linearGradient id={`${uid}b`} gradientUnits="userSpaceOnUse" x1="95.8" y1="32.6" x2="74" y2="105.2">
          <stop offset="0" stopColor="#76b3e1" />
          <stop offset=".5" stopColor="#4377bb" />
          <stop offset="1" stopColor="#1f3b77" />
        </linearGradient>
        <linearGradient id={`${uid}c`} gradientUnits="userSpaceOnUse" x1="18.4" y1="64.2" x2="144.3" y2="149.8">
          <stop offset="0" stopColor="#315aa9" />
          <stop offset=".5" stopColor="#518ac8" />
          <stop offset="1" stopColor="#315aa9" />
        </linearGradient>
        <linearGradient id={`${uid}d`} gradientUnits="userSpaceOnUse" x1="75.2" y1="74.5" x2="24.4" y2="260.8">
          <stop offset="0" stopColor="#4377bb" />
          <stop offset=".5" stopColor="#1a336b" />
          <stop offset="1" stopColor="#1a336b" />
        </linearGradient>
      </defs>
      <path d="M163 35S110-4 69 5l-3 1c-6 2-11 5-14 9l-2 3-15 26 26 5c11 7 25 10 38 7l46 9 18-30z" fill="#76b3e1" />
      <path
        d="M163 35S110-4 69 5l-3 1c-6 2-11 5-14 9l-2 3-15 26 26 5c11 7 25 10 38 7l46 9 18-30z"
        opacity=".3"
        fill={`url(#${uid}a)`}
      />
      <path d="M52 35l-4 1c-17 5-22 21-13 35 10 13 31 20 48 15l62-21S92 26 52 35z" fill="#518ac8" />
      <path
        d="M52 35l-4 1c-17 5-22 21-13 35 10 13 31 20 48 15l62-21S92 26 52 35z"
        opacity=".3"
        fill={`url(#${uid}b)`}
      />
      <path d="M134 80a45 45 0 00-48-15L24 85 4 120l112 19 20-36c4-7 3-15-2-23z" fill={`url(#${uid}c)`} />
      <path d="M114 115a45 45 0 00-48-15L4 120s53 40 94 30l3-1c17-5 23-21 13-34z" fill={`url(#${uid}d)`} />
    </svg>
  )
}

const FrameworkIcon: Record<Framework, (props: IconProps) => ReactElement> = {
  React: ReactIcon,
  Vue: VueIcon,
  Svelte: SvelteIcon,
  Solid: SolidIcon,
}

/* ── Brand colors (used when active) ────────────────────────────── */
const frameworkColor: Record<Framework, string> = {
  React: "#61DAFB",
  Vue: "#4FC08D",
  Svelte: "#FF3E00",
  Solid: "#2C4F7C",
}

interface FrameworkCodeClientProps {
  rendered: Record<string, string>
  rawCodes: Record<string, string>
  frameworks: Framework[]
  defaultFramework: Framework
  className?: string
}

export function FrameworkCodeClient({
  rendered,
  rawCodes,
  frameworks,
  defaultFramework,
  className,
}: FrameworkCodeClientProps) {
  const [active, setActive] = useState<Framework>(defaultFramework)

  return (
    <div className={className}>
      <div className="flex gap-1 mb-2">
        <Tabs defaultValue={defaultFramework}>
          <TabsList>
            {frameworks.map((fw, idx) => {
              const Icon = FrameworkIcon[fw]
              return (
                <TabsTrigger
                  key={fw + idx}
                  value={fw}
                  onClick={() => setActive(fw)}
                  className="group flex items-center gap-1.5"
                >
                  {fw === "Solid" ? (
                    // Solid 用渐变 SVG，无法响应 currentColor，改用 opacity 模拟暗/亮
                    // group-hover 在 TabsTrigger（button）被悬浮时触发
                    <span
                      className={cn(
                        "transition-opacity duration-150",
                        active === fw ? "opacity-100" : "opacity-40 group-hover:opacity-75"
                      )}
                    >
                      <Icon active={active === fw} />
                    </span>
                  ) : (
                    // React / Vue / Svelte 用 currentColor，激活时注入品牌色
                    <span style={{ color: active === fw ? frameworkColor[fw] : undefined, transition: "color 150ms" }}>
                      <Icon active={active === fw} />
                    </span>
                  )}
                  {fw}
                </TabsTrigger>
              )
            })}
          </TabsList>

          {frameworks.map((fw, idx) => (
            <TabsContent key={idx} value={fw}>
              <div className="rounded-xl overflow-hidden border border-border overflow-auto">
                <div
                  className="flex items-center justify-between px-4 py-2 border-b border-[#30363d]"
                  style={{ background: "#1c2128" }}
                >
                  <span className="font-mono text-xs" style={{ color: "#768390" }}>
                    {langLabel[active]}
                  </span>
                  <CopyButton code={rawCodes[fw] ?? ""} />
                </div>
                <div
                  className="[&>pre]:m-0! [&>pre]:rounded-none! [&>pre]:overflow-x-auto [&>pre]:p-4 [&>pre]:text-sm [&>pre]:leading-relaxed"
                  dangerouslySetInnerHTML={{ __html: rendered[fw] ?? "" }}
                />
              </div>
            </TabsContent>
          ))}
        </Tabs>
      </div>
    </div>
  )
}
