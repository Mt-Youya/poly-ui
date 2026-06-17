import { describe, expect, it } from "vitest"
import { renderToStaticMarkup } from "react-dom/server"
import { Badge, Button, Card, CardContent, CardHeader, CardTitle, Input, Progress, Separator, Textarea } from "./index"

describe("@polyui/react components", () => {
  it("renders button variants with shared variant classes", () => {
    const html = renderToStaticMarkup(
      <Button variant="outline" size="sm">
        Save
      </Button>
    )

    expect(html).toContain("Save")
    expect(html).toContain("border")
    expect(html).toContain("h-8")
  })

  it("renders form and display primitives", () => {
    const html = renderToStaticMarkup(
      <Card>
        <CardHeader>
          <CardTitle>Account</CardTitle>
        </CardHeader>
        <CardContent>
          <Input placeholder="Email" />
          <Textarea placeholder="Notes" />
          <Badge>Default</Badge>
        </CardContent>
      </Card>
    )

    expect(html).toContain("Account")
    expect(html).toContain('placeholder="Email"')
    expect(html).toContain('placeholder="Notes"')
    expect(html).toContain("Default")
  })

  it("keeps separator and progress aria-safe defaults", () => {
    const separator = renderToStaticMarkup(<Separator />)
    const progress = renderToStaticMarkup(<Progress value={40} />)

    expect(separator).toContain('role="none"')
    expect(progress).toContain("translateX(-60%)")
  })
})
