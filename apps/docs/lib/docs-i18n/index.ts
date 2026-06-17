import type { Lang } from "@/lib/i18n"
import zhDict from "./zh.json"
import enDict from "./en.json"

export type DocsDict = typeof zhDict

const dicts: Record<Lang, DocsDict> = {
  zh: zhDict,
  en: enDict,
}

/** 获取文档 UI 翻译字典 */
export function getDocsDict(lang: Lang): DocsDict {
  return dicts[lang] ?? dicts.zh
}

/**
 * 按点分路径取翻译字符串，找不到时返回 key 本身。
 * 用法：t(dict, "sections.preview")  → "预览" | "Preview"
 */
export function t(dict: DocsDict, key: string): string {
  const parts = key.split(".")
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  let cur: any = dict
  for (const p of parts) {
    if (cur == null || typeof cur !== "object") return key
    cur = cur[p]
  }
  return typeof cur === "string" ? cur : key
}
