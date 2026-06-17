import { readFile, writeFile } from "node:fs/promises"
import { join } from "node:path"

const clientEntries = [
  "avatar",
  "button",
  "checkbox",
  "dialog",
  "input",
  "label",
  "popover",
  "progress",
  "separator",
  "slider",
  "switch",
  "tabs",
  "textarea",
  "tooltip",
]

for (const name of clientEntries) {
  const file = join(import.meta.dirname, "..", "dist", "components", `${name}.js`)
  const source = await readFile(file, "utf8")

  if (!source.startsWith('"use client";')) {
    await writeFile(file, `"use client";\n${source}`)
  }
}
