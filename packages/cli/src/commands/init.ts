import { Command } from "commander"
import ora from "ora"
import chalk from "chalk"
import prompts from "prompts"
import fs from "fs-extra"
import path from "path"
import { type Framework, CSS_ENTRY } from "../config"

export const initCommand = new Command("init")
  .description("Initialize PolyUI in your project")
  .option("-f, --framework <framework>", "Target framework (next|nuxt|sveltekit|solidstart|react|vue|svelte|solid)")
  .option("-t, --theme <theme>", "Color theme preset (default|amber|violet|blue|green)", "default")
  .option("-y, --yes", "Skip all confirmation prompts")
  .action(async (options) => {
    console.log(chalk.bold("\n✦ PolyUI — Initialize\n"))

    const framework = (options.framework as Framework | undefined) ?? (await promptFramework())
    const theme: string = options.theme ?? "default"
    const spinner = ora("Setting up PolyUI...").start()

    try {
      await writeTokenCss(framework, theme)
      await writePolyUIConfig(framework, theme)
      spinner.succeed(chalk.green("PolyUI initialized!"))
      printNextSteps(framework)
    } catch (err) {
      spinner.fail("Initialization failed")
      console.error(err)
      process.exit(1)
    }
  })

async function promptFramework(): Promise<Framework> {
  const { framework } = await prompts({
    type: "select",
    name: "framework",
    message: "Which framework are you using?",
    choices: [
      { title: "Next.js (App Router)", value: "next" },
      { title: "Nuxt", value: "nuxt" },
      { title: "SvelteKit", value: "sveltekit" },
      { title: "SolidStart", value: "solidstart" },
      { title: "React (Vite / CRA)", value: "react" },
      { title: "Vue 3 (Vite)", value: "vue" },
      { title: "Svelte (Vite)", value: "svelte" },
      { title: "Solid (Vite)", value: "solid" },
    ],
  })
  return framework as Framework
}

const TOKEN_CSS = (theme: string): string => `\
/* PolyUI token overrides — edit to customize your design system.
   See: https://polyui.dev/docs/theming
*/
@import "@polyui/tokens";${theme !== "default" ? `\n@import "@polyui/tokens/themes/${theme}";` : ""}

/* Uncomment and edit to override individual tokens:
:root {
  --primary:   oklch(0.72 0.18 55);  /* amber-copper */
  --radius:    0.625rem;
}
.dark {
  --primary:   oklch(0.72 0.18 55);
}
*/
`

async function writeTokenCss(framework: Framework, theme: string): Promise<void> {
  const cssPath = CSS_ENTRY[framework]
  const fullPath = path.join(process.cwd(), cssPath)

  if (await fs.pathExists(fullPath)) {
    const existing = await fs.readFile(fullPath, "utf-8")
    if (!existing.includes("@polyui/tokens")) {
      await fs.writeFile(fullPath, TOKEN_CSS(theme) + "\n" + existing)
    }
  } else {
    await fs.ensureFile(fullPath)
    await fs.writeFile(fullPath, TOKEN_CSS(theme))
  }
}

async function writePolyUIConfig(framework: Framework, theme: string): Promise<void> {
  const configPath = path.join(process.cwd(), "polyui.config.ts")
  if (await fs.pathExists(configPath)) return

  const rscLine = framework === "next" ? '\n  rsc: true,          // Next.js App Router: auto-add "use client"' : ""
  const content = `import { defineConfig } from "@polyui/cli/config"

export default defineConfig({
  framework: "${framework}",
  style: "${theme}",
  tokens: "./src/styles/token.css",
  components: "./src/components/ui",
  tailwind: { css: "${CSS_ENTRY[framework]}" },${rscLine}
})
`
  await fs.writeFile(configPath, content)
}

const FRAMEWORK_PKG: Record<Framework, string> = {
  react: "@polyui/react",
  next: "@polyui/react",
  vue: "@polyui/vue",
  nuxt: "@polyui/vue",
  svelte: "@polyui/svelte",
  sveltekit: "@polyui/svelte",
  solid: "@polyui/solid",
  solidstart: "@polyui/solid",
}

function printNextSteps(framework: Framework): void {
  const pkg = FRAMEWORK_PKG[framework]!
  console.log(chalk.dim("\nNext steps:"))
  console.log(chalk.cyan(`  pnpm add ${pkg} @polyui/tokens @polyui/tailwind`))
  console.log(chalk.cyan(`  pnpm dlx polyui add button card dialog`))
  console.log()
}
