import { ComponentPreview } from "@/components/ComponentPreview"
import { LANGS, type Lang } from "@/lib/i18n"

export function generateStaticParams() {
  return LANGS.map((lang) => ({ lang }))
}

export default async function PreviewPage({ params }: { params: Promise<{ lang: Lang }> }) {
  const { lang } = await params
  return <ComponentPreview lang={lang} />
}
