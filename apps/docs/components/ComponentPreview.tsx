"use client"

import { Alert, AlertDescription, AlertTitle } from "@polyui/react/alert"
import { Avatar, AvatarFallback, AvatarImage } from "@polyui/react/avatar"
import { Badge } from "@polyui/react/badge"
import { Button } from "@polyui/react/button"
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@polyui/react/card"
import { Checkbox } from "@polyui/react/checkbox"
import { Input } from "@polyui/react/input"
import { Label } from "@polyui/react/label"
import { Progress } from "@polyui/react/progress"
import { Separator } from "@polyui/react/separator"
import { Skeleton } from "@polyui/react/skeleton"
import { Slider } from "@polyui/react/slider"
import { Switch } from "@polyui/react/switch"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@polyui/react/tabs"
import { Textarea } from "@polyui/react/textarea"
import { getDocsDict } from "@/lib/docs-i18n"
import type { Lang } from "@/lib/i18n"

export function ComponentPreview({ lang }: { lang: Lang }) {
  const dict = getDocsDict(lang)

  return (
    <main id="main-content" className="min-h-dvh px-6 py-24">
      <div className="mx-auto max-w-4xl">
        <div className="mb-10">
          <p className="font-mono text-xs text-primary tracking-[0.04em] mb-3">REACT PREVIEW</p>
          <h1 className="font-display text-3xl font-bold text-foreground mb-3">{dict.ui.componentPreview.heading}</h1>
          <p className="font-body text-lg leading-relaxed text-foreground-muted max-w-2xl">
            {dict.ui.componentPreview.description}
          </p>
        </div>

        <div className="grid gap-6 md:grid-cols-2">
          <Card>
            <CardHeader>
              <CardTitle>Controls</CardTitle>
              <CardDescription>Button、Input、Checkbox、Switch、Slider</CardDescription>
            </CardHeader>
            <CardContent className="grid gap-4">
              <div className="flex gap-2 flex-wrap">
                <Button>Primary</Button>
                <Button variant="outline">Outline</Button>
                <Button variant="secondary">Secondary</Button>
              </div>
              <div className="grid gap-2">
                <Label htmlFor="preview-email">Email</Label>
                <Input id="preview-email" placeholder="you@example.com" />
              </div>
              <div className="grid gap-2">
                <Label htmlFor="preview-notes">Notes</Label>
                <Textarea id="preview-notes" placeholder="Write a short note" />
              </div>
              <div className="flex items-center gap-3">
                <Checkbox id="preview-checkbox" defaultChecked />
                <Label htmlFor="preview-checkbox">Receive updates</Label>
              </div>
              <div className="flex items-center gap-3">
                <Switch defaultChecked aria-label="Enable preview mode" />
                <span className="text-sm text-foreground-muted">Preview mode</span>
              </div>
              <Slider defaultValue={[60]} aria-label="Preview slider" />
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Status</CardTitle>
              <CardDescription>Badge、Alert、Progress、Avatar、Skeleton</CardDescription>
            </CardHeader>
            <CardContent className="grid gap-4">
              <div className="flex gap-2 flex-wrap">
                <Badge>Default</Badge>
                <Badge variant="secondary">Secondary</Badge>
                <Badge variant="outline">Outline</Badge>
              </div>
              <Alert>
                <AlertTitle>Token ready</AlertTitle>
                <AlertDescription>Components share the same runtime CSS variables.</AlertDescription>
              </Alert>
              <Progress value={64} aria-label="Preview progress" />
              <div className="flex items-center gap-3">
                <Avatar>
                  <AvatarImage src="https://github.com/shadcn.png" alt="Preview avatar" />
                  <AvatarFallback>PU</AvatarFallback>
                </Avatar>
                <div className="grid gap-2 flex-1">
                  <Skeleton className="h-3 w-1/2" />
                  <Skeleton className="h-3 w-3/4" />
                </div>
              </div>
            </CardContent>
            <CardFooter>
              <Separator />
            </CardFooter>
          </Card>

          <Card className="md:col-span-2">
            <CardHeader>
              <CardTitle>Tabs</CardTitle>
              <CardDescription>Base UI primitive wrapper preview</CardDescription>
            </CardHeader>
            <CardContent>
              <Tabs defaultValue="react">
                <TabsList>
                  <TabsTrigger value="react">React</TabsTrigger>
                  <TabsTrigger value="vue">Vue</TabsTrigger>
                  <TabsTrigger value="svelte">Svelte</TabsTrigger>
                </TabsList>
                <TabsContent value="react">React package uses Base UI primitives and shared variants.</TabsContent>
                <TabsContent value="vue">Vue package mirrors the same token and props contract.</TabsContent>
                <TabsContent value="svelte">Svelte package shares the same core recipes.</TabsContent>
              </Tabs>
            </CardContent>
          </Card>
        </div>
      </div>
    </main>
  )
}
