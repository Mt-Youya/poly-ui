/**
 * Generates static registry JSON files from package component sources.
 */
import fs from "node:fs/promises"
import path from "node:path"

const root = path.resolve(import.meta.dirname, "..", "..")
const outDir = path.join(import.meta.dirname, "dist")

const frameworks = [
  { name: "react", packageDir: "react", extension: ".tsx" },
  { name: "vue", packageDir: "vue", extension: ".vue" },
  { name: "svelte", packageDir: "svelte", extension: ".svelte" },
  { name: "solid", packageDir: "solid", extension: ".tsx" },
]

const metaFrameworkAliases = {
  next: "react",
  nuxt: "vue",
  sveltekit: "svelte",
  solidstart: "solid",
}

async function build() {
  await fs.rm(outDir, { recursive: true, force: true })
  await fs.mkdir(path.join(outDir, "components"), { recursive: true })

  const index = []

  for (const framework of frameworks) {
    const components = await buildFramework(framework)
    index.push({ framework: framework.name, components: components.map(({ name }) => name) })
  }

  for (const [alias, target] of Object.entries(metaFrameworkAliases)) {
    await copyDir(path.join(outDir, "components", target), path.join(outDir, "components", alias))
  }

  await fs.writeFile(path.join(outDir, "index.json"), `${JSON.stringify({ frameworks: index }, null, 2)}\n`)
  console.log(`Registry built: ${index.reduce((total, item) => total + item.components.length, 0)} components`)
}

async function buildFramework(framework) {
  const sourceDir = path.join(root, "packages", framework.packageDir, "src", "components")
  const targetDir = path.join(outDir, "components", framework.name)
  const files = (await fs.readdir(sourceDir)).filter((file) => file.endsWith(framework.extension))
  const components = []

  await fs.mkdir(targetDir, { recursive: true })

  for (const file of files) {
    const name = path.basename(file, framework.extension)
    const source = await fs.readFile(path.join(sourceDir, file), "utf8")
    const manifest = {
      name,
      type: "registry:ui",
      framework: framework.name,
      files: [{ path: file, type: "registry:ui", content: source }],
    }

    components.push({ name })
    await fs.writeFile(path.join(targetDir, `${name}.json`), `${JSON.stringify(manifest, null, 2)}\n`)
  }

  return components
}

async function copyDir(from, to) {
  await fs.mkdir(to, { recursive: true })
  const files = await fs.readdir(from)

  for (const file of files) {
    await fs.copyFile(path.join(from, file), path.join(to, file))
  }
}

build().catch((error) => {
  console.error(error)
  process.exit(1)
})
