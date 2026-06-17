import { z } from "zod"

export const frameworkSchema = z.enum(["react", "next", "vue", "nuxt", "svelte", "sveltekit", "solid", "solidstart"])
export type Framework = z.infer<typeof frameworkSchema>

export const configSchema = z.object({
  /** Target framework or meta-framework */
  framework: frameworkSchema,
  /** Built-in theme preset: "default" | "amber" | "violet" | "blue" | "green" */
  style: z.string().default("default"),
  /** Path to user token.css overrides */
  tokens: z.string().default("./src/styles/token.css"),
  /** Output directory for added components */
  components: z.string().default("./src/components/ui"),
  /** Import aliases */
  aliases: z
    .object({
      ui: z.string().optional(),
      utils: z.string().optional(),
    })
    .optional(),
  tailwind: z.object({ css: z.string().default("./src/app.css") }).optional(),
  /** Next.js App Router: auto-add "use client" to interactive components */
  rsc: z.boolean().optional(),
})

export type PolyUIConfig = z.infer<typeof configSchema>

/** Type-safe config helper — use in polyui.config.ts */
export function defineConfig(config: PolyUIConfig): PolyUIConfig {
  return configSchema.parse(config)
}

/* CSS entry paths by framework */
export const CSS_ENTRY: Record<Framework, string> = {
  react: "src/index.css",
  next: "app/globals.css",
  vue: "src/assets/main.css",
  nuxt: "assets/css/app.css",
  svelte: "src/app.css",
  sveltekit: "src/app.css",
  solid: "src/app.css",
  solidstart: "src/app.css",
}
