import { createHighlighter } from "shiki"

type Highlighter = Awaited<ReturnType<typeof createHighlighter>>

let _highlighter: Highlighter | null = null

const LANGS = ["tsx", "jsx", "ts", "js", "vue", "svelte", "css", "bash", "json", "text"] as const

async function getHighlighter(): Promise<Highlighter> {
  if (!_highlighter) {
    _highlighter = await createHighlighter({
      themes: ["github-dark-dimmed"],
      langs: [...LANGS],
    })
  }
  return _highlighter
}

export async function highlight(code: string, lang = "tsx"): Promise<string> {
  const h = await getHighlighter()
  const safeLang = (LANGS as readonly string[]).includes(lang) ? lang : "text"
  return h.codeToHtml(code.trim(), { lang: safeLang, theme: "github-dark-dimmed" })
}
