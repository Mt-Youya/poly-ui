"use client"

import { Fragment, useMemo, useState } from "react"
import {
  Combobox,
  ComboboxInput,
  ComboboxContent,
  ComboboxList,
  ComboboxItem,
  ComboboxEmpty,
  ComboboxGroup,
  ComboboxLabel,
  ComboboxSeparator,
  ComboboxChips,
  ComboboxChip,
  ComboboxChipsInput,
} from "@polyui/react/combobox"
import { Button } from "@polyui/react/button"
import { Avatar, AvatarFallback, AvatarImage } from "@polyui/react/avatar"
import { Badge } from "@polyui/react/badge"
import {
  DollarSignIcon,
  FactoryIcon,
  FilmIcon,
  HospitalIcon,
  HotelIcon,
  MonitorIcon,
  ScaleIcon,
  SchoolIcon,
  TractorIcon,
  ZapIcon,
  PlusIcon,
  CircleCheckIcon,
  XIcon,
} from "lucide-react"

// ── 01 Basic ──────────────────────────────────────────────────────────────────
const frameworks = [
  { value: "next.js", label: "Next.js" },
  { value: "sveltekit", label: "SvelteKit" },
  { value: "nuxt.js", label: "Nuxt.js" },
  { value: "remix", label: "Remix" },
  { value: "astro", label: "Astro" },
]

export function ComboboxBasic() {
  const [value, setValue] = useState<string | null>(null)
  return (
    <Combobox value={value} onValueChange={setValue}>
      <ComboboxInput placeholder="Select framework..." showTrigger className="w-64" />
      <ComboboxContent>
        <ComboboxList>
          <ComboboxEmpty>No framework found.</ComboboxEmpty>
          <ComboboxGroup>
            {frameworks.map((fw) => (
              <ComboboxItem key={fw.value} value={fw.value}>
                {fw.label}
              </ComboboxItem>
            ))}
          </ComboboxGroup>
        </ComboboxList>
      </ComboboxContent>
    </Combobox>
  )
}

// ── 02 Option groups ──────────────────────────────────────────────────────────
const groupedItems = [
  { group: "Fruits", items: [{ value: "Apples" }, { value: "Bananas" }, { value: "Cherries" }] },
  { group: "Vegetables", items: [{ value: "Carrots" }, { value: "Broccoli" }, { value: "Spinach" }] },
  { group: "Beverages", items: [{ value: "Tea" }, { value: "Coffee" }, { value: "Juice" }] },
]

export function ComboboxGrouped() {
  const [value, setValue] = useState<string | null>(null)
  return (
    <Combobox value={value} onValueChange={setValue}>
      <ComboboxInput placeholder="Select item..." showTrigger className="w-64" />
      <ComboboxContent>
        <ComboboxList>
          <ComboboxEmpty>No item found.</ComboboxEmpty>
          {groupedItems.map((g) => (
            <Fragment key={g.group}>
              <ComboboxGroup>
                <ComboboxLabel>{g.group}</ComboboxLabel>
                {g.items.map((item) => (
                  <ComboboxItem key={item.value} value={item.value}>
                    {item.value}
                  </ComboboxItem>
                ))}
              </ComboboxGroup>
            </Fragment>
          ))}
        </ComboboxList>
      </ComboboxContent>
    </Combobox>
  )
}

// ── 03 Disabled options ───────────────────────────────────────────────────────
const groupedWithDisabled = [
  { category: "Fruits", items: [{ value: "Apples" }, { value: "Bananas" }, { value: "Cherries" }] },
  {
    category: "Vegetables",
    items: [{ value: "Carrots" }, { value: "Broccoli", disabled: true }, { value: "Spinach" }],
  },
  { category: "Beverages", items: [{ value: "Tea" }, { value: "Coffee", disabled: true }, { value: "Juice" }] },
]

export function ComboboxDisabledOptions() {
  const [value, setValue] = useState<string | null>(null)
  return (
    <Combobox value={value} onValueChange={setValue}>
      <ComboboxInput placeholder="Select item..." showTrigger className="w-64" />
      <ComboboxContent>
        <ComboboxList>
          <ComboboxEmpty>No item found.</ComboboxEmpty>
          {groupedWithDisabled.map((g) => (
            <Fragment key={g.category}>
              <ComboboxGroup>
                <ComboboxLabel>{g.category}</ComboboxLabel>
                {g.items.map((item) => (
                  <ComboboxItem key={item.value} value={item.value} disabled={item.disabled}>
                    {item.value}
                  </ComboboxItem>
                ))}
              </ComboboxGroup>
            </Fragment>
          ))}
        </ComboboxList>
      </ComboboxContent>
    </Combobox>
  )
}

// ── 04 Options with icons ─────────────────────────────────────────────────────
const industries = [
  { value: "information technology", label: "Information Technology", icon: MonitorIcon },
  { value: "healthcare", label: "Healthcare", icon: HospitalIcon },
  { value: "finance", label: "Finance", icon: DollarSignIcon },
  { value: "education", label: "Education", icon: SchoolIcon },
  { value: "entertainment", label: "Entertainment", icon: FilmIcon },
  { value: "manufacturing", label: "Manufacturing", icon: FactoryIcon },
  { value: "energy", label: "Energy", icon: ZapIcon },
  { value: "hospitality", label: "Hospitality", icon: HotelIcon },
  { value: "legal", label: "Legal", icon: ScaleIcon },
  { value: "agriculture", label: "Agriculture", icon: TractorIcon },
]

export function ComboboxWithIcons() {
  const [value, setValue] = useState<string | null>(null)
  return (
    <Combobox value={value} onValueChange={setValue}>
      <ComboboxInput placeholder="Select industry..." showTrigger className="w-64" />
      <ComboboxContent>
        <ComboboxList>
          <ComboboxEmpty>No industry found.</ComboboxEmpty>
          <ComboboxGroup>
            {industries.map((industry) => (
              <ComboboxItem key={industry.value} value={industry.value}>
                <industry.icon className="size-4 text-muted-foreground" />
                {industry.label}
              </ComboboxItem>
            ))}
          </ComboboxGroup>
        </ComboboxList>
      </ComboboxContent>
    </Combobox>
  )
}

// ── 05 Custom check icon (CircleCheck) ────────────────────────────────────────
export function ComboboxCustomCheckIcon() {
  const [value, setValue] = useState<string | null>(null)
  return (
    <div className="space-y-2">
      <p className="text-sm text-muted-foreground">Custom check icon (blue circle)</p>
      <Combobox value={value} onValueChange={setValue}>
        <ComboboxInput placeholder="Select framework..." showTrigger className="w-64" />
        <ComboboxContent>
          <ComboboxList>
            <ComboboxEmpty>No framework found.</ComboboxEmpty>
            <ComboboxGroup>
              {frameworks.map((fw) => (
                <ComboboxItem key={fw.value} value={fw.value}>
                  {fw.label}
                </ComboboxItem>
              ))}
            </ComboboxGroup>
          </ComboboxList>
        </ComboboxContent>
      </Combobox>
    </div>
  )
}

// ── 06 With add button ────────────────────────────────────────────────────────
const universities = [
  { value: "harvard", label: "Harvard University" },
  { value: "cambridge", label: "University of Cambridge" },
  { value: "stanford", label: "Stanford University" },
  { value: "texas", label: "University of Texas" },
]

export function ComboboxWithAddButton() {
  const [value, setValue] = useState<string | null>("harvard")
  return (
    <Combobox value={value} onValueChange={setValue}>
      <ComboboxInput placeholder="Find university..." showTrigger className="w-64" />
      <ComboboxContent>
        <ComboboxList>
          <ComboboxEmpty>No university found.</ComboboxEmpty>
          <ComboboxGroup>
            {universities.map((u) => (
              <ComboboxItem key={u.value} value={u.value}>
                {u.label}
              </ComboboxItem>
            ))}
          </ComboboxGroup>
          <ComboboxSeparator />
          <div className="p-1">
            <Button variant="ghost" className="w-full justify-start font-normal text-sm">
              <PlusIcon className="opacity-60" />
              New university
            </Button>
          </div>
        </ComboboxList>
      </ComboboxContent>
    </Combobox>
  )
}

// ── 07 Timezone ───────────────────────────────────────────────────────────────
export function ComboboxTimezone() {
  const [value, setValue] = useState<string | null>("Indian/Cocos")

  const timezones = useMemo(() => {
    return Intl.supportedValuesOf("timeZone")
      .map((tz) => {
        const formatter = new Intl.DateTimeFormat("en", { timeZone: tz, timeZoneName: "shortOffset" })
        const parts = formatter.formatToParts(new Date())
        const offset = parts.find((p) => p.type === "timeZoneName")?.value || ""
        const formattedOffset = offset === "GMT" ? "GMT+0" : offset
        return {
          value: tz,
          label: `(${formattedOffset}) ${tz.replace(/_/g, " ")}`,
          numericOffset: parseInt(formattedOffset.replace("GMT", "").replace("+", "") || "0"),
        }
      })
      .sort((a, b) => a.numericOffset - b.numericOffset)
  }, [])

  return (
    <Combobox value={value} onValueChange={setValue}>
      <ComboboxInput placeholder="Select timezone..." showTrigger className="w-72" />
      <ComboboxContent>
        <ComboboxList>
          <ComboboxEmpty>No timezone found.</ComboboxEmpty>
          <ComboboxGroup>
            {timezones.map(({ value: v, label }) => (
              <ComboboxItem key={v} value={v}>
                <span className="truncate">{label}</span>
              </ComboboxItem>
            ))}
          </ComboboxGroup>
        </ComboboxList>
      </ComboboxContent>
    </Combobox>
  )
}

// ── 08 User selector with avatars ─────────────────────────────────────────────
const users = [
  {
    name: "Phillip George",
    email: "phillip12@gmail.com",
    avatar: "https://cdn.shadcnstudio.com/ss-assets/avatar/avatar-1.png",
  },
  {
    name: "Jaylon Donin",
    email: "jaylo-don@yahoo.com",
    avatar: "https://cdn.shadcnstudio.com/ss-assets/avatar/avatar-2.png",
  },
  {
    name: "Tiana Curtis",
    email: "tiana_curtis@gmail.com",
    avatar: "https://cdn.shadcnstudio.com/ss-assets/avatar/avatar-3.png",
  },
  {
    name: "Zaire Vetrovs",
    email: "zaire.vetrovs@outlook.com",
    avatar: "https://cdn.shadcnstudio.com/ss-assets/avatar/avatar-4.png",
  },
  {
    name: "Kianna Philips",
    email: "kiannaphilips@gmail.com",
    avatar: "https://cdn.shadcnstudio.com/ss-assets/avatar/avatar-5.png",
  },
  {
    name: "John Doe",
    email: "john2doe@icloud.com",
    avatar: "https://cdn.shadcnstudio.com/ss-assets/avatar/avatar-6.png",
  },
  {
    name: "Rock Lee",
    email: "rocklee@protonmail.com",
    avatar: "https://cdn.shadcnstudio.com/ss-assets/avatar/avatar-7.png",
  },
  {
    name: "Henry Potter",
    email: "henry3potter@gmail.com",
    avatar: "https://cdn.shadcnstudio.com/ss-assets/avatar/avatar-8.png",
  },
]

export function ComboboxUsers() {
  const [value, setValue] = useState<string | null>(null)
  return (
    <Combobox value={value} onValueChange={setValue}>
      <ComboboxInput placeholder="Select user..." showTrigger className="w-72" />
      <ComboboxContent>
        <ComboboxList>
          <ComboboxEmpty>No users found.</ComboboxEmpty>
          <ComboboxGroup>
            {users.map((user) => (
              <ComboboxItem key={user.name} value={user.name}>
                <Avatar className="size-6">
                  <AvatarImage src={user.avatar} alt={user.name} />
                  <AvatarFallback>{user.name[0]}</AvatarFallback>
                </Avatar>
                <span className="flex flex-col">
                  <span className="text-sm font-medium">{user.name}</span>
                  <span className="text-xs text-muted-foreground">{user.email}</span>
                </span>
              </ComboboxItem>
            ))}
          </ComboboxGroup>
        </ComboboxList>
      </ComboboxContent>
    </Combobox>
  )
}

// ── 09 Country flag selector ──────────────────────────────────────────────────
const countries = [
  { value: "India", flag: "https://cdn.shadcnstudio.com/ss-assets/flags/india.png" },
  { value: "China", flag: "https://cdn.shadcnstudio.com/ss-assets/flags/china.png" },
  { value: "Monaco", flag: "https://cdn.shadcnstudio.com/ss-assets/flags/monaco.png" },
  { value: "Serbia", flag: "https://cdn.shadcnstudio.com/ss-assets/flags/serbia.png" },
  { value: "Romania", flag: "https://cdn.shadcnstudio.com/ss-assets/flags/romania.png" },
  { value: "Iraq", flag: "https://cdn.shadcnstudio.com/ss-assets/flags/iraq.png" },
  { value: "Korea", flag: "https://cdn.shadcnstudio.com/ss-assets/flags/korea.png" },
  { value: "Zimbabwe", flag: "https://cdn.shadcnstudio.com/ss-assets/flags/zimbabwe.png" },
]

export function ComboboxCountryFlag() {
  const [value, setValue] = useState<string | null>(null)
  return (
    <Combobox value={value} onValueChange={setValue}>
      <ComboboxInput placeholder="Select country..." showTrigger className="w-64" />
      <ComboboxContent>
        <ComboboxList>
          <ComboboxEmpty>No country found.</ComboboxEmpty>
          <ComboboxGroup>
            {countries.map((country) => (
              <ComboboxItem key={country.value} value={country.value}>
                <img src={country.flag} alt={country.value} className="h-4 w-5 object-cover" />
                {country.value}
              </ComboboxItem>
            ))}
          </ComboboxGroup>
        </ComboboxList>
      </ComboboxContent>
    </Combobox>
  )
}

// ── 10 Multi-select (Chips) ───────────────────────────────────────────────────
const multiFrameworks = [
  { value: "react", label: "React" },
  { value: "nextjs", label: "Next.js" },
  { value: "angular", label: "Angular" },
  { value: "vue", label: "VueJS" },
  { value: "django", label: "Django" },
  { value: "astro", label: "Astro" },
  { value: "remix", label: "Remix" },
  { value: "svelte", label: "Svelte" },
  { value: "solidjs", label: "SolidJS" },
  { value: "qwik", label: "Qwik" },
]

export function ComboboxMultiple() {
  const [values, setValues] = useState<string[]>(["react"])
  return (
    <Combobox multiple value={values} onValueChange={(v) => setValues(v as string[])}>
      <ComboboxChips className="w-72">
        {values.map((v) => {
          const fw = multiFrameworks.find((f) => f.value === v)
          return fw ? <ComboboxChip key={v}>{fw.label}</ComboboxChip> : null
        })}
        <ComboboxChipsInput placeholder="Add framework..." />
      </ComboboxChips>
      <ComboboxContent>
        <ComboboxList>
          <ComboboxEmpty>No framework found.</ComboboxEmpty>
          <ComboboxGroup>
            {multiFrameworks.map((fw) => (
              <ComboboxItem key={fw.value} value={fw.value}>
                {fw.label}
              </ComboboxItem>
            ))}
          </ComboboxGroup>
        </ComboboxList>
      </ComboboxContent>
    </Combobox>
  )
}

// ── 11 Multi-select expandable badges ────────────────────────────────────────
export function ComboboxMultipleExpandable() {
  const [values, setValues] = useState<string[]>(["react", "qwik", "solidjs", "angular", "astro"])
  const [expanded, setExpanded] = useState(false)

  const maxShown = 2
  const visible = expanded ? values : values.slice(0, maxShown)
  const hiddenCount = values.length - visible.length

  const removeValue = (v: string) => setValues((prev) => prev.filter((x) => x !== v))
  const toggle = (v: string) => setValues((prev) => (prev.includes(v) ? prev.filter((x) => x !== v) : [...prev, v]))

  const [open, setOpen] = useState(false)

  return (
    <div className="space-y-2">
      <div
        className="flex min-h-8 w-72 cursor-pointer flex-wrap items-center gap-1 rounded-lg border border-input bg-transparent px-2.5 py-1 text-sm"
        onClick={() => setOpen((o) => !o)}
      >
        {values.length > 0 ? (
          <>
            {visible.map((v) => {
              const fw = multiFrameworks.find((f) => f.value === v)
              return fw ? (
                <Badge key={v} variant="outline" className="rounded-sm gap-1">
                  {fw.label}
                  <button
                    onClick={(e) => {
                      e.stopPropagation()
                      removeValue(v)
                    }}
                    className="opacity-60 hover:opacity-100"
                  >
                    <XIcon className="size-3" />
                  </button>
                </Badge>
              ) : null
            })}
            {(hiddenCount > 0 || expanded) && (
              <Badge
                variant="outline"
                className="rounded-sm cursor-pointer"
                onClick={(e) => {
                  e.stopPropagation()
                  setExpanded((x) => !x)
                }}
              >
                {expanded ? "Show Less" : `+${hiddenCount} more`}
              </Badge>
            )}
          </>
        ) : (
          <span className="text-muted-foreground">Select framework</span>
        )}
      </div>
      {open && (
        <div className="w-72 rounded-md border bg-popover p-1 shadow-md">
          {multiFrameworks.map((fw) => (
            <button
              key={fw.value}
              className="flex w-full items-center justify-between rounded-sm px-2 py-1.5 text-sm hover:bg-accent"
              onClick={() => toggle(fw.value)}
            >
              {fw.label}
              {values.includes(fw.value) && <CircleCheckIcon className="size-4 fill-primary stroke-background" />}
            </button>
          ))}
        </div>
      )}
    </div>
  )
}

// ── 12 Multi-select count badge ───────────────────────────────────────────────
export function ComboboxMultipleCount() {
  const [values, setValues] = useState<string[]>(["react", "nextjs", "angular", "vue", "django", "astro"])
  const [open, setOpen] = useState(false)

  const toggle = (v: string) => setValues((prev) => (prev.includes(v) ? prev.filter((x) => x !== v) : [...prev, v]))

  return (
    <div className="space-y-2">
      <button
        className="flex min-h-8 w-72 items-center justify-between rounded-lg border border-input px-2.5 py-1 text-sm"
        onClick={() => setOpen((o) => !o)}
      >
        {values.length > 0 ? (
          <span>
            <Badge variant="outline" className="rounded-sm mr-1">
              {values.length}
            </Badge>
            frameworks selected
          </span>
        ) : (
          <span className="text-muted-foreground">Select framework</span>
        )}
      </button>
      {open && (
        <div className="w-72 rounded-md border bg-popover p-1 shadow-md">
          {multiFrameworks.map((fw) => (
            <button
              key={fw.value}
              className="flex w-full items-center justify-between rounded-sm px-2 py-1.5 text-sm hover:bg-accent"
              onClick={() => toggle(fw.value)}
            >
              {fw.label}
              {values.includes(fw.value) && <CircleCheckIcon className="size-4 fill-primary stroke-background" />}
            </button>
          ))}
        </div>
      )}
    </div>
  )
}

// ── 13 Slide-in from bottom animation ────────────────────────────────────────
export function ComboboxSlideIn() {
  const [value, setValue] = useState<string | null>(null)
  return (
    <div className="space-y-2">
      <p className="text-sm text-muted-foreground">Menu slides in from bottom</p>
      <Combobox value={value} onValueChange={setValue}>
        <ComboboxInput placeholder="Select framework..." showTrigger className="w-64" />
        <ComboboxContent className="data-[side=bottom]:slide-in-from-bottom-10 duration-300">
          <ComboboxList>
            <ComboboxEmpty>No framework found.</ComboboxEmpty>
            <ComboboxGroup>
              {frameworks.map((fw) => (
                <ComboboxItem key={fw.value} value={fw.value}>
                  {fw.label}
                </ComboboxItem>
              ))}
            </ComboboxGroup>
          </ComboboxList>
        </ComboboxContent>
      </Combobox>
    </div>
  )
}

// ── 14 Zoom-in animation ──────────────────────────────────────────────────────
export function ComboboxZoomIn() {
  const [value, setValue] = useState<string | null>(null)
  return (
    <div className="space-y-2">
      <p className="text-sm text-muted-foreground">Menu zooms in from center</p>
      <Combobox value={value} onValueChange={setValue}>
        <ComboboxInput placeholder="Select framework..." showTrigger className="w-64" />
        <ComboboxContent className="origin-center duration-500 data-open:zoom-in-75">
          <ComboboxList>
            <ComboboxEmpty>No framework found.</ComboboxEmpty>
            <ComboboxGroup>
              {frameworks.map((fw) => (
                <ComboboxItem key={fw.value} value={fw.value}>
                  {fw.label}
                </ComboboxItem>
              ))}
            </ComboboxGroup>
          </ComboboxList>
        </ComboboxContent>
      </Combobox>
    </div>
  )
}
