import { getDocsDict, t } from "@/lib/docs-i18n"
import { type Lang } from "@/lib/i18n"
import Link from "next/link"

interface Props {
  params: Promise<{ lang: Lang }>
}

const COMPONENTS = [
  {
    categoryKey: "categories.base",
    items: [
      { name: "Alert",        slug: "alert",        descKey: "pages.componentsIndex.alert.description" },
      { name: "Avatar",       slug: "avatar",       descKey: "pages.componentsIndex.avatar.description" },
      { name: "Badge",        slug: "badge",        descKey: "pages.componentsIndex.badge.description" },
      { name: "Button",       slug: "button",       descKey: "pages.componentsIndex.button.description" },
      { name: "Button Group", slug: "button-group", descKey: "pages.componentsIndex.buttonGroup.description" },
      { name: "Card",         slug: "card",         descKey: "pages.componentsIndex.card.description" },
      { name: "Kbd",          slug: "kbd",          descKey: "pages.componentsIndex.kbd.description" },
      { name: "Label",        slug: "label",        descKey: "pages.componentsIndex.label.description" },
      { name: "Separator",    slug: "separator",    descKey: "pages.componentsIndex.separator.description" },
      { name: "Skeleton",     slug: "skeleton",     descKey: "pages.componentsIndex.skeleton.description" },
      { name: "Spinner",      slug: "spinner",      descKey: "pages.componentsIndex.spinner.description" },
    ],
  },
  {
    categoryKey: "categories.form",
    items: [
      { name: "Checkbox",    slug: "checkbox",    descKey: "pages.componentsIndex.checkbox.description" },
      { name: "Combobox",    slug: "combobox",    descKey: "pages.componentsIndex.combobox.description" },
      { name: "Input",       slug: "input",       descKey: "pages.componentsIndex.input.description" },
      { name: "Progress",    slug: "progress",    descKey: "pages.componentsIndex.progress.description" },
      { name: "Radio Group", slug: "radio-group", descKey: "pages.componentsIndex.radioGroup.description" },
      { name: "Select",      slug: "select",      descKey: "pages.componentsIndex.select.description" },
      { name: "Slider",      slug: "slider",      descKey: "pages.componentsIndex.slider.description" },
      { name: "Switch",      slug: "switch",      descKey: "pages.componentsIndex.switch.description" },
      { name: "Textarea",    slug: "textarea",    descKey: "pages.componentsIndex.textarea.description" },
      { name: "Toggle",      slug: "toggle",      descKey: "pages.componentsIndex.toggle.description" },
    ],
  },
  {
    categoryKey: "categories.navigation",
    items: [
      { name: "Accordion",   slug: "accordion",   descKey: "pages.componentsIndex.accordion.description" },
      { name: "Breadcrumb",  slug: "breadcrumb",  descKey: "pages.componentsIndex.breadcrumb.description" },
      { name: "Pagination",  slug: "pagination",  descKey: "pages.componentsIndex.pagination.description" },
      { name: "Tabs",        slug: "tabs",        descKey: "pages.componentsIndex.tabs.description" },
    ],
  },
  {
    categoryKey: "categories.overlay",
    items: [
      { name: "Alert Dialog",    slug: "alert-dialog",    descKey: "pages.componentsIndex.alertDialog.description" },
      { name: "Dialog",          slug: "dialog",          descKey: "pages.componentsIndex.dialog.description" },
      { name: "Drawer",          slug: "drawer",          descKey: "pages.componentsIndex.drawer.description" },
      { name: "Dropdown Menu",   slug: "dropdown-menu",   descKey: "pages.componentsIndex.dropdownMenu.description" },
      { name: "Hover Card",      slug: "hover-card",      descKey: "pages.componentsIndex.hoverCard.description" },
      { name: "Popover",         slug: "popover",         descKey: "pages.componentsIndex.popover.description" },
      { name: "Sheet",           slug: "sheet",           descKey: "pages.componentsIndex.sheet.description" },
      { name: "Sonner",          slug: "sonner",          descKey: "pages.componentsIndex.sonner.description" },
      { name: "Tooltip",         slug: "tooltip",         descKey: "pages.componentsIndex.tooltip.description" },
    ],
  },
  {
    categoryKey: "categories.data",
    items: [
      { name: "Calendar",    slug: "calendar",    descKey: "pages.componentsIndex.calendar.description" },
      { name: "Carousel",    slug: "carousel",    descKey: "pages.componentsIndex.carousel.description" },
      { name: "Collapsible", slug: "collapsible", descKey: "pages.componentsIndex.collapsible.description" },
      { name: "Command",     slug: "command",     descKey: "pages.componentsIndex.command.description" },
      { name: "Scroll Area", slug: "scroll-area", descKey: "pages.componentsIndex.scrollArea.description" },
      { name: "Table",       slug: "table",       descKey: "pages.componentsIndex.table.description" },
    ],
  },
]

export default async function ComponentsPage({ params }: Props) {
  const { lang } = await params
  const dict = getDocsDict(lang)

  return (
    <div className="space-y-10">
      <div>
        <h1 className="font-display font-bold text-4xl text-foreground tracking-tight mb-3">
          {t(dict, "pages.componentsIndex.title")}
        </h1>
        <p className="font-body text-lg text-foreground-muted leading-relaxed">
          {t(dict, "pages.componentsIndex.description")}
        </p>
      </div>

      {COMPONENTS.map(({ categoryKey, items }) => (
        <section key={categoryKey}>
          <h2 className="font-display font-bold text-xl text-foreground mb-4">{t(dict, categoryKey)}</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {items.map(({ name, slug, descKey }) => (
              <Link
                key={slug}
                href={`/${lang}/docs/components/${slug}`}
                className="group flex flex-col gap-1 rounded-lg border border-border px-4 py-3 hover:border-primary/50 hover:bg-primary/5 transition-colors no-underline"
              >
                <span className="font-mono text-sm font-semibold text-foreground group-hover:text-primary transition-colors">
                  {name}
                </span>
                <span className="font-body text-xs text-foreground-muted leading-relaxed">{t(dict, descKey)}</span>
              </Link>
            ))}
          </div>
        </section>
      ))}
    </div>
  )
}
