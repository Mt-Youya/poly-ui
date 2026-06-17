// @ts-nocheck — asChild 示例代码，供 ?raw 代码展示用，不在文档站渲染
import { Button } from "@polyui/react/button"

export function ButtonAsChild() {
  return (
    <div className="flex gap-2">
      <Button asChild>
        <a href="/signup">Get Started</a>
      </Button>
      <Button asChild variant="outline">
        <a href="/docs">Read the docs</a>
      </Button>
    </div>
  )
}
