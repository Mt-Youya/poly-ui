import { Command } from "commander"
import chalk from "chalk"
import fs from "fs-extra"
import path from "path"

export const diffCommand = new Command("diff")
  .description("Show differences between your local component and the latest registry version")
  .argument("<component>", "Component to diff")
  .option("--cwd <dir>", "Working directory", process.cwd())
  .action(async (component: string, options: { cwd?: string }) => {
    const cwd = path.resolve(options.cwd ?? process.cwd())
    const localPath = path.join(cwd, "src", "components", "ui", `${component}.tsx`)
    const registryPath = path.resolve(
      process.cwd(),
      "apps",
      "registry",
      "dist",
      "components",
      "react",
      `${component}.json`
    )

    if (!(await fs.pathExists(localPath))) {
      console.log(chalk.yellow(`Local component not found: ${path.relative(cwd, localPath)}`))
      return
    }

    if (!(await fs.pathExists(registryPath))) {
      console.log(
        chalk.yellow(`Registry component not found. Run ${chalk.cyan("pnpm --filter @polyui/registry build")} first.`)
      )
      return
    }

    const local = await fs.readFile(localPath, "utf8")
    const manifest = (await fs.readJson(registryPath)) as { files: Array<{ content: string }> }
    const latest = manifest.files[0]?.content ?? ""

    if (local === latest) {
      console.log(`Diff for ${chalk.cyan(component)}: no differences found`)
      return
    }

    console.log(chalk.yellow(`Diff for ${chalk.cyan(component)}: local file differs from registry version`))
  })
