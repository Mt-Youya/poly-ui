import { cn } from "@polyui/core/lib/utils"

interface PreviewProps {
  children: React.ReactNode
  className?: string
}

/** 组件预览容器，用于文档页面展示真实渲染效果 */
export function Preview({ children, className }: PreviewProps) {
  return (
    <div
      className={cn(
        "flex min-h-32 flex-wrap items-center justify-center gap-4 rounded-xl border border-border p-8",
        "bg-[oklch(from_var(--card)_l_c_h)]",
        className
      )}
    >
      {children}
    </div>
  )
}
