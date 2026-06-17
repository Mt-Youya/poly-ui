/* ── i18n types + getDictionary ──────────────────────────────────── */

export type Lang = "zh" | "en"
export const LANGS: Lang[] = ["zh", "en"]
export const DEFAULT_LANG: Lang = "zh"

/* Explicit structural type — avoids literal-type conflicts between zh.ts and en.ts */
export type Dictionary = {
  meta: { title: string; description: string }
  nav: {
    architecture: string
    components: string
    honest: string
    docs: string
    getStarted: string
  }
  hero: { sub: string; cta1: string; cta2: string }
  problem: {
    eyebrow: string
    heading: string
    sub: string
    beforeLabel: string
    afterLabel: string
    beforeFooter: string
    afterFooter: string
    coreDesc: string
  }
  architecture: {
    eyebrow: string
    heading: string
    sub: string
    layer3badge: string
    layer3heading: string
    layer3desc: string
    adapterDesc: string
    layer2badge: string
    layer2heading: string
    layer2desc: string
    layer1badge: string
    layer1heading: string
    layer1desc: string
    footnote: string
  }
  playground: {
    eyebrow: string
    heading: string
    sub: string
    editorLabel: string
    reset: string
    hint: string
    previewLabel: string
    btn1: string
    btn2: string
    inputLabel: string
    inputPlaceholder: string
    badge1: string
    badge2: string
    badge3: string
    cardTitle: string
    cardBody: string
  }
  code: {
    eyebrow: string
    heading: string
    sub: string
    renderLabel: string
    dialogHeading: string
    dialogBody: string
    dialogBtn: string
    footerNote: string
  }
  gallery: {
    eyebrow: string
    heading: string
    sub: string
    group1: string
    group2: string
    group3: string
    group3badge: string
    group4: string
    group4badge: string
    footerNote: string
    footerNoteLink: string
    tableBasic: string
    advanced: Array<{ name: string; engine: string; note: string }>
    visualParity: Array<{ name: string; engine: string; note: string }>
  }
  honest: {
    eyebrow: string
    heading: string
    sub: string
    footnote: string
    constraints: Array<{ title: string; body: string }>
  }
  install: {
    eyebrow: string
    heading: string
    sub: string
    copyBtn: string
    copiedBtn: string
    cta1: string
    cta2: string
    ariaSelectFramework: string
    ariaCopy: string
  }
  footer: {
    navLabel: string
    links: {
      components: string
      architecture: string
      honest: string
      install: string
      changelog: string
      github: string
    }
  }
}

const dictionaries: Record<Lang, () => Promise<Dictionary>> = {
  zh: () => import("./zh").then((m) => m.zh),
  en: () => import("./en").then((m) => m.en),
}

export async function getDictionary(lang: Lang) {
  return (dictionaries[lang] ?? dictionaries[DEFAULT_LANG])()
}
