import { getDictionary, LANGS, type Lang } from "@/lib/i18n"
import { HeroBold } from "@/components/hero/HeroBold"
import { ProblemSection } from "@/components/sections/ProblemSection"
import { ArchitectureSection } from "@/components/sections/ArchitectureSection"
import { PlaygroundSection } from "@/components/sections/PlaygroundSection"
import { CodeSection } from "@/components/sections/CodeSection"
import { GallerySection } from "@/components/sections/GallerySection"
import { HonestSection } from "@/components/sections/HonestSection"
import { InstallSection } from "@/components/sections/InstallSection"
import { Footer } from "@/components/Footer"

export function generateStaticParams() {
  return LANGS.map((lang) => ({ lang }))
}

interface Props {
  params: Promise<{ lang: Lang }>
}

export default async function HomePage({ params }: Props) {
  const { lang } = await params
  const dict = await getDictionary(lang)

  return (
    <>
      {/* Hero: fixed nav + proof panel; has own section landmark */}
      <HeroBold dict={dict} lang={lang} />

      {/*
        Main content landmark — skip nav target (#main-content).
        dict passed as serializable props from this Server Component.
      */}
      <main id="main-content">
        <ProblemSection dict={dict} />
        <ArchitectureSection dict={dict} />
        <PlaygroundSection dict={dict} />
        <CodeSection dict={dict} />
        <GallerySection dict={dict} />
        <HonestSection dict={dict} />
        <InstallSection dict={dict} lang={lang} />
        <Footer dict={dict} lang={lang} />
      </main>
    </>
  )
}
