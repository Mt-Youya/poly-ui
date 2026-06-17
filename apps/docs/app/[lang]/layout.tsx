import type { Metadata } from "next"
import { getDictionary, LANGS, type Lang } from "@/lib/i18n"

export async function generateStaticParams() {
  return LANGS.map((lang) => ({ lang }))
}

interface Props {
  params: Promise<{ lang: Lang }>
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { lang } = await params
  const dict = await getDictionary(lang)
  return {
    title: dict.meta.title,
    description: dict.meta.description,
  }
}

export default function LangLayout({ children }: { children: React.ReactNode }) {
  // This layout exists solely to provide per-language metadata.
  // Fonts and HTML structure live in the root app/layout.tsx.
  return <>{children}</>
}
