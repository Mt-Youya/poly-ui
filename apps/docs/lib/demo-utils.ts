import fs from "node:fs"
import path from "node:path"

/**
 * 读取 demos/ 目录下的源文件为字符串。
 * process.cwd() 在 monorepo 下可能是根目录，逐候选路径尝试。
 */
export function readDemoFile(relativePath: string): string {
  const candidates = [
    path.join(process.cwd(), "demos", relativePath),
    path.join(process.cwd(), "apps", "docs", "demos", relativePath),
  ]
  for (const fullPath of candidates) {
    try {
      const content = fs.readFileSync(fullPath, "utf-8")
      if (content) return content
    } catch {
      // 继续尝试下一个
    }
  }
  return ""
}

/**
 * 从带有多个 `export function` 的源文件里，按函数名提取单个函数的代码。
 * import 只保留函数体中实际用到的标识符，多行 import 块也会被裁剪精简。
 */
export function extractExportFn(source: string, fnName: string): string {
  const lines = source.split("\n")

  // 找到目标函数的起始行
  const startIdx = lines.findIndex((l) => new RegExp(`^export\\s+function\\s+${fnName}\\s*\\(`).test(l))
  if (startIdx === -1) return ""

  // 花括号计数定位函数结尾
  let depth = 0
  let started = false
  let endIdx = startIdx
  for (let i = startIdx; i < lines.length; i++) {
    for (const ch of lines[i]) {
      if (ch === "{") {
        depth++
        started = true
      }
      if (ch === "}") depth--
    }
    if (started && depth === 0) {
      endIdx = i
      break
    }
  }

  const body = lines.slice(startIdx, endIdx + 1).join("\n")

  // ── 收集文件头部完整的 import 块（包括多行 import）─────────────────
  const SKIP = new Set(['"use client"', "'use client'", "// @ts-nocheck"])
  const importBlocks: string[] = []
  let currentBlock: string[] = []
  let inImport = false

  for (const line of lines.slice(0, startIdx)) {
    const trimmed = line.trim()

    if (!trimmed || SKIP.has(trimmed)) {
      if (currentBlock.length > 0) {
        importBlocks.push(currentBlock.join("\n"))
        currentBlock = []
      }
      inImport = false
      continue
    }

    if (line.trimStart().startsWith("import ")) {
      if (currentBlock.length > 0) {
        importBlocks.push(currentBlock.join("\n"))
        currentBlock = []
      }
      currentBlock = [line]
      inImport = true
      const isSingleLine =
        / from ['"]/.test(line) && (trimmed.endsWith('"') || trimmed.endsWith("'") || trimmed.endsWith(";"))
      if (isSingleLine) {
        importBlocks.push(currentBlock.join("\n"))
        currentBlock = []
        inImport = false
      }
    } else if (inImport) {
      currentBlock.push(line)
      if (/^\s*\}?\s*from\s+['"]/.test(line)) {
        importBlocks.push(currentBlock.join("\n"))
        currentBlock = []
        inImport = false
      }
    }
  }
  if (currentBlock.length > 0) importBlocks.push(currentBlock.join("\n"))

  // ── 裁剪每个 import 块，只保留函数体实际用到的标识符 ─────────────
  const filtered = importBlocks.map((block) => trimImportToUsed(block, body)).filter(Boolean) as string[]

  return [filtered.join("\n"), "", body].filter(Boolean).join("\n").trim()
}

/**
 * 对单个 import 块进行精简：
 * - named import `{ A, B, C }` → 只保留 body 中用到的，单行形式输出
 * - default / namespace import → 整块保留或丢弃
 * - 副作用 import（无标识符）→ 始终保留
 * - `import type` → 丢弃（运行时不需要）
 *
 * 返回 null 表示整个 block 都不需要。
 */
function trimImportToUsed(block: string, body: string): string | null {
  // 跳过 type-only import
  if (/^import\s+type\b/.test(block.trimStart())) return null

  const fromMatch = block.match(/from\s+(['"][^'"]+['"])/)

  // Named import: { A, B as localB, C }
  const namedMatch = block.match(/\{([^}]+)\}/)
  if (namedMatch && fromMatch) {
    const from = fromMatch[1]

    // 解析所有 named 标识符（考虑 "A as localA" 形式）
    const entries = namedMatch[1]
      .split(",")
      .map((n) => {
        const raw = n.trim()
        if (!raw) return null
        const asPart = raw.match(/^(.+?)\s+as\s+(\w+)$/)
        return asPart ? { raw, local: asPart[2] } : { raw, local: raw }
      })
      .filter(Boolean) as { raw: string; local: string }[]

    // 只保留 body 中实际出现的
    const used = entries.filter(({ local }) => new RegExp(`\\b${local}\\b`).test(body))

    if (used.length === 0) return null

    // 单行输出（简洁）
    return `import { ${used.map((e) => e.raw).join(", ")} } from ${from}`
  }

  // Default import: import Foo from "..."
  const defaultMatch = block.match(/^import\s+(\w+)\s+from/m)
  if (defaultMatch) {
    const name = defaultMatch[1]
    if (name === "type") return null
    return new RegExp(`\\b${name}\\b`).test(body) ? block.trim() : null
  }

  // Namespace import: import * as Foo from "..."
  const nsMatch = block.match(/import\s+\*\s+as\s+(\w+)/)
  if (nsMatch) {
    return new RegExp(`\\b${nsMatch[1]}\\b`).test(body) ? block.trim() : null
  }

  // 副作用 import（无标识符）—— 始终保留
  return block.trim()
}
