import { describe, expect, it } from "vitest"
import { buttonVariants, cn, separatorVariants } from "./index"

describe("@polyui/core", () => {
  it("builds shared button variant classes", () => {
    const classes = buttonVariants({ variant: "outline", size: "lg" })

    expect(classes).toContain("border-input")
    expect(classes).toContain("h-10")
  })

  it("merges conflicting Tailwind classes predictably", () => {
    expect(cn("px-2 text-sm", "px-4")).toBe("text-sm px-4")
  })

  it("defaults separator orientation to horizontal", () => {
    expect(separatorVariants()).toContain("h-[1px]")
    expect(separatorVariants({ orientation: "vertical" })).toContain("w-[1px]")
  })
})
