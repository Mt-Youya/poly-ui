/**
 * Svelte SFC 代码字符串 — 用于文档站代码展示（非运行态）
 * 每个具名导出对应一个 demo section
 */

export const AccordionBasic = `<script lang="ts">
  import {
    Accordion,
    AccordionItem,
    AccordionTrigger,
    AccordionContent,
  } from "@polyui/svelte/accordion"

  const faqItems = [
    { value: "item-1", title: "How do I track my order?", content: "You can track your order by logging into your account and visiting the \"Orders\" section. You'll receive tracking information via email once your order ships." },
    { value: "item-2", title: "What is your return policy?", content: "We offer a 30-day return policy for most items. Products must be unused and in their original packaging." },
    { value: "item-3", title: "How can I contact customer support?", content: "Our customer support team is available 24/7 via live chat, email at support@example.com, or by phone at 1-800-123-4567." },
  ]
</script>

<div class="flex flex-col gap-8 w-full max-w-lg">
  <Accordion class="w-full">
    {#each faqItems as item}
      <AccordionItem value={item.value}>
        <AccordionTrigger>{item.title}</AccordionTrigger>
        <AccordionContent class="text-muted-foreground">{item.content}</AccordionContent>
      </AccordionItem>
    {/each}
  </Accordion>
</div>`

export const AccordionSplit = `<script lang="ts">
  import {
    Accordion,
    AccordionItem,
    AccordionTrigger,
    AccordionContent,
  } from "@polyui/svelte/accordion"

  const faqItems = [
    { value: "item-1", title: "How do I track my order?", content: "You can track your order by logging into your account and visiting the \"Orders\" section. You'll receive tracking information via email once your order ships." },
    { value: "item-2", title: "What is your return policy?", content: "We offer a 30-day return policy for most items. Products must be unused and in their original packaging." },
    { value: "item-3", title: "How can I contact customer support?", content: "Our customer support team is available 24/7 via live chat, email at support@example.com, or by phone at 1-800-123-4567." },
  ]
</script>

<div class="flex flex-col gap-8 w-full max-w-lg">
  <Accordion class="w-full space-y-2">
    {#each faqItems as item}
      <AccordionItem
        value={item.value}
        class="bg-card rounded-md border-b-0 shadow-md data-open:shadow-lg"
      >
        <AccordionTrigger class="px-5">{item.title}</AccordionTrigger>
        <AccordionContent class="text-muted-foreground px-5">{item.content}</AccordionContent>
      </AccordionItem>
    {/each}
  </Accordion>
</div>`

export const AccordionOutlineSeparated = `<script lang="ts">
  import {
    Accordion,
    AccordionItem,
    AccordionTrigger,
    AccordionContent,
  } from "@polyui/svelte/accordion"

  const faqItems = [
    { value: "item-1", title: "How do I track my order?", content: "You can track your order by logging into your account and visiting the \"Orders\" section. You'll receive tracking information via email once your order ships. For real-time updates, you can also use the tracking number provided in your shipping confirmation email." },
    { value: "item-2", title: "What is your return policy?", content: "We offer a 30-day return policy for most items. Products must be unused and in their original packaging. To initiate a return, please contact our customer service team or use the return portal in your account dashboard." },
    { value: "item-3", title: "How can I contact customer support?", content: "Our customer support team is available 24/7. You can reach us via live chat, email at support@example.com, or by phone at 1-800-123-4567. For faster service, please have your order number ready when contacting us." },
  ]
</script>

<div class="flex flex-col gap-8 w-full max-w-lg">
  <Accordion class="w-full space-y-2" defaultValue={["item-1"]}>
    {#each faqItems as item}
      <AccordionItem value={item.value} class="rounded-md border!">
        <AccordionTrigger class="px-5">{item.title}</AccordionTrigger>
        <AccordionContent class="text-muted-foreground px-5">{item.content}</AccordionContent>
      </AccordionItem>
    {/each}
  </Accordion>
</div>`

export const AccordionBox = `<script lang="ts">
  import {
    Accordion,
    AccordionItem,
    AccordionTrigger,
    AccordionContent,
  } from "@polyui/svelte/accordion"

  const faqItems = [
    { value: "item-1", title: "How do I track my order?", content: "You can track your order by logging into your account and visiting the \"Orders\" section. You'll receive tracking information via email once your order ships. For real-time updates, you can also use the tracking number provided in your shipping confirmation email." },
    { value: "item-2", title: "What is your return policy?", content: "We offer a 30-day return policy for most items. Products must be unused and in their original packaging. To initiate a return, please contact our customer service team or use the return portal in your account dashboard." },
    { value: "item-3", title: "How can I contact customer support?", content: "Our customer support team is available 24/7. You can reach us via live chat, email at support@example.com, or by phone at 1-800-123-4567. For faster service, please have your order number ready when contacting us." },
  ]
</script>

<div class="flex flex-col gap-8 w-full max-w-lg">
  <Accordion class="w-full rounded-md border" defaultValue={["item-1"]}>
    {#each faqItems as item}
      <AccordionItem value={item.value}>
        <AccordionTrigger class="px-5">{item.title}</AccordionTrigger>
        <AccordionContent class="text-muted-foreground px-5">{item.content}</AccordionContent>
      </AccordionItem>
    {/each}
  </Accordion>
</div>`

export const AccordionWithIcon = `<script lang="ts">
  import {
    Accordion,
    AccordionItem,
    AccordionTrigger,
    AccordionContent,
  } from "@polyui/svelte/accordion"
  import { PackageIcon, RefreshCwIcon, HeadsetIcon } from "lucide-svelte"

  const iconItems = [
    { value: "item-1", icon: PackageIcon, title: "How do I track my order?", content: "You can track your order by logging into your account and visiting the \"Orders\" section. You'll receive tracking information via email once your order ships. For real-time updates, you can also use the tracking number provided in your shipping confirmation email." },
    { value: "item-2", icon: RefreshCwIcon, title: "What is your return policy?", content: "We offer a 30-day return policy for most items. Products must be unused and in their original packaging. To initiate a return, please contact our customer service team or use the return portal in your account dashboard." },
    { value: "item-3", icon: HeadsetIcon, title: "How can I contact customer support?", content: "Our customer support team is available 24/7. You can reach us via live chat, email at support@example.com, or by phone at 1-800-123-4567. For faster service, please have your order number ready when contacting us." },
  ]
</script>

<div class="flex flex-col gap-8 w-full max-w-lg">
  <Accordion class="w-full">
    {#each iconItems as item}
      <AccordionItem value={item.value}>
        <AccordionTrigger>
          <span class="flex items-center gap-4">
            <svelte:component this={item.icon} class="text-muted-foreground size-4 shrink-0" />
            <span>{item.title}</span>
          </span>
        </AccordionTrigger>
        <AccordionContent class="text-muted-foreground">{item.content}</AccordionContent>
      </AccordionItem>
    {/each}
  </Accordion>
</div>`

export const AccordionPlusIcon = `<script lang="ts">
  import {
    Accordion,
    AccordionItem,
    AccordionTrigger,
    AccordionContent,
  } from "@polyui/svelte/accordion"
  import { PackageIcon, RefreshCwIcon, HeadsetIcon, PlusIcon } from "lucide-svelte"

  const iconItems = [
    { value: "item-1", icon: PackageIcon, title: "How do I track my order?", content: "You can track your order by logging into your account and visiting the \"Orders\" section. You'll receive tracking information via email once your order ships. For real-time updates, you can also use the tracking number provided in your shipping confirmation email." },
    { value: "item-2", icon: RefreshCwIcon, title: "What is your return policy?", content: "We offer a 30-day return policy for most items. Products must be unused and in their original packaging. To initiate a return, please contact our customer service team or use the return portal in your account dashboard." },
    { value: "item-3", icon: HeadsetIcon, title: "How can I contact customer support?", content: "Our customer support team is available 24/7. You can reach us via live chat, email at support@example.com, or by phone at 1-800-123-4567. For faster service, please have your order number ready when contacting us." },
  ]
</script>

<div class="flex flex-col gap-8 w-full max-w-lg">
  <Accordion class="w-full" defaultValue={["item-1"]}>
    {#each iconItems as item}
      <AccordionItem value={item.value}>
        <div class="flex">
          <AccordionTrigger
            data-slot="accordion-trigger"
            class="focus-visible:border-ring focus-visible:ring-ring/50 group/accordion-trigger flex flex-1 items-start justify-between gap-4 rounded-lg border border-transparent py-2.5 text-left text-sm font-medium transition-all outline-none hover:underline focus-visible:ring-[3px] disabled:pointer-events-none disabled:opacity-50 aria-expanded:[&>svg.plus-icon]:rotate-45"
          >
            <span class="flex items-center gap-4">
              <svelte:component this={item.icon} class="size-4 shrink-0" />
              <span>{item.title}</span>
            </span>
            <PlusIcon class="plus-icon text-muted-foreground pointer-events-none size-4 shrink-0 transition-transform duration-200" />
          </AccordionTrigger>
        </div>
        <AccordionContent class="text-muted-foreground">{item.content}</AccordionContent>
      </AccordionItem>
    {/each}
  </Accordion>
</div>`

export const AccordionIconSubtitle = `<script lang="ts">
  import {
    Accordion,
    AccordionItem,
    AccordionTrigger,
    AccordionContent,
  } from "@polyui/svelte/accordion"
  import { PackageIcon, RefreshCwIcon, HeadsetIcon, PlusIcon } from "lucide-svelte"

  const iconItems = [
    { value: "item-1", icon: PackageIcon, title: "How do I track my order?", subtitle: "Shipping & Delivery", content: "You can track your order by logging into your account and visiting the \"Orders\" section. You'll receive tracking information via email once your order ships. For real-time updates, you can also use the tracking number provided in your shipping confirmation email." },
    { value: "item-2", icon: RefreshCwIcon, title: "What is your return policy?", subtitle: "Returns & Refunds", content: "We offer a 30-day return policy for most items. Products must be unused and in their original packaging. To initiate a return, please contact our customer service team or use the return portal in your account dashboard." },
    { value: "item-3", icon: HeadsetIcon, title: "How can I contact customer support?", subtitle: "Help & Support", content: "Our customer support team is available 24/7. You can reach us via live chat, email at support@example.com, or by phone at 1-800-123-4567. For faster service, please have your order number ready when contacting us." },
  ]
</script>

<div class="flex flex-col gap-8 w-full max-w-lg">
  <Accordion class="w-full" defaultValue={["item-1"]}>
    {#each iconItems as item}
      <AccordionItem value={item.value}>
        <div class="flex">
          <AccordionTrigger
            data-slot="accordion-trigger"
            class="focus-visible:border-ring focus-visible:ring-ring/50 group/accordion-trigger flex flex-1 items-center justify-between gap-4 rounded-lg border border-transparent py-2.5 text-left text-sm font-medium transition-all outline-none hover:underline focus-visible:ring-[3px] disabled:pointer-events-none disabled:opacity-50 aria-expanded:[&>svg.plus-icon]:rotate-45"
          >
            <span class="flex items-center gap-4">
              <span class="flex size-10 shrink-0 items-center justify-center rounded-full border" aria-hidden="true">
                <svelte:component this={item.icon} class="size-4" />
              </span>
              <span class="flex flex-col space-y-0.5">
                <span>{item.title}</span>
                <span class="text-muted-foreground font-normal">{item.subtitle}</span>
              </span>
            </span>
            <PlusIcon class="plus-icon text-muted-foreground pointer-events-none size-4 shrink-0 transition-transform duration-200" />
          </AccordionTrigger>
        </div>
        <AccordionContent class="text-muted-foreground">{item.content}</AccordionContent>
      </AccordionItem>
    {/each}
  </Accordion>
</div>`

export const AccordionActiveHighlight = `<script lang="ts">
  import {
    Accordion,
    AccordionItem,
    AccordionTrigger,
    AccordionContent,
  } from "@polyui/svelte/accordion"

  const faqItems = [
    { value: "item-1", title: "How do I track my order?", content: "You can track your order by logging into your account and visiting the \"Orders\" section. You'll receive tracking information via email once your order ships." },
    { value: "item-2", title: "What is your return policy?", content: "We offer a 30-day return policy for most items. Products must be unused and in their original packaging." },
    { value: "item-3", title: "How can I contact customer support?", content: "Our customer support team is available 24/7 via live chat, email at support@example.com, or by phone at 1-800-123-4567." },
  ]
</script>

<div class="flex flex-col gap-8 w-full max-w-lg">
  <Accordion class="w-full" defaultValue={["item-1"]}>
    {#each faqItems as item}
      <AccordionItem
        value={item.value}
        class="data-open:border-amber-600 not-last:data-open:border-b-2 dark:data-open:border-amber-400"
      >
        <AccordionTrigger class="data-open:text-amber-600 dark:data-open:text-amber-400">
          {item.title}
        </AccordionTrigger>
        <AccordionContent class="text-muted-foreground">{item.content}</AccordionContent>
      </AccordionItem>
    {/each}
  </Accordion>
</div>`

export const AccordionWithAvatar = `<script lang="ts">
  import {
    Accordion,
    AccordionItem,
    AccordionTrigger,
    AccordionContent,
  } from "@polyui/svelte/accordion"
  import { Avatar, AvatarImage, AvatarFallback } from "@polyui/svelte/avatar"

  const avatarItems = [
    { value: "item-1", name: "Richard Payne", email: "pwright@yahoo.com", src: "https://cdn.shadcnstudio.com/ss-assets/avatar/avatar-1.png", content: "Richard Payne is a remarkable individual known for his exceptional skills and expertise in various fields." },
    { value: "item-2", name: "Jordan Stevenson", email: "wramirez@outlook.com", src: "https://cdn.shadcnstudio.com/ss-assets/avatar/avatar-2.png", content: "Jordan Stevenson is a talented individual with a passion for technology and innovation." },
    { value: "item-3", name: "Nicholas Tanner", email: "snguyen@icloud.com", src: "https://cdn.shadcnstudio.com/ss-assets/avatar/avatar-3.png", content: "Nicholas Tanner is a highly skilled individual with a strong passion for technology and innovation." },
  ]

  function initials(name: string) {
    return name.split(/\\s/).map((w) => w[0]).join("")
  }
</script>

<div class="flex flex-col gap-8 w-full max-w-lg">
  <Accordion class="w-full" defaultValue={["item-1"]}>
    {#each avatarItems as item}
      <AccordionItem value={item.value}>
        <AccordionTrigger class="items-center hover:no-underline">
          <span class="flex items-center gap-4">
            <Avatar class="size-10 rounded-sm">
              <AvatarImage src={item.src} alt={item.name} class="rounded-sm" />
              <AvatarFallback class="rounded-sm text-xs">{initials(item.name)}</AvatarFallback>
            </Avatar>
            <span class="flex flex-col space-y-0.5">
              <span>{item.name}</span>
              <span class="text-muted-foreground font-normal">{item.email}</span>
            </span>
          </span>
        </AccordionTrigger>
        <AccordionContent class="text-muted-foreground">{item.content}</AccordionContent>
      </AccordionItem>
    {/each}
  </Accordion>
</div>`

export const AccordionTabs = `<script lang="ts">
  import {
    Accordion,
    AccordionItem,
    AccordionTrigger,
    AccordionContent,
  } from "@polyui/svelte/accordion"

  const faqItems = [
    { value: "item-1", title: "How do I track my order?", content: "You can track your order by logging into your account and visiting the \"Orders\" section. You'll receive tracking information via email once your order ships. For real-time updates, you can also use the tracking number provided in your shipping confirmation email." },
    { value: "item-2", title: "What is your return policy?", content: "We offer a 30-day return policy for most items. Products must be unused and in their original packaging. To initiate a return, please contact our customer service team or use the return portal in your account dashboard." },
    { value: "item-3", title: "How can I contact customer support?", content: "Our customer support team is available 24/7. You can reach us via live chat, email at support@example.com, or by phone at 1-800-123-4567. For faster service, please have your order number ready when contacting us." },
  ]
</script>

<div class="flex flex-col gap-8 w-full max-w-lg">
  <Accordion class="w-full" defaultValue={["item-1"]}>
    {#each faqItems as item}
      <AccordionItem
        value={item.value}
        class="data-open:bg-accent rounded-md border-none px-5 transition-colors duration-200"
      >
        <AccordionTrigger>{item.title}</AccordionTrigger>
        <AccordionContent class="text-muted-foreground">{item.content}</AccordionContent>
      </AccordionItem>
    {/each}
  </Accordion>
</div>`

export const AccordionTabsOutline = `<script lang="ts">
  import {
    Accordion,
    AccordionItem,
    AccordionTrigger,
    AccordionContent,
  } from "@polyui/svelte/accordion"
  import { PlusIcon } from "lucide-svelte"

  const faqItems = [
    { value: "item-1", title: "How do I track my order?", content: "You can track your order by logging into your account and visiting the \"Orders\" section. You'll receive tracking information via email once your order ships. For real-time updates, you can also use the tracking number provided in your shipping confirmation email." },
    { value: "item-2", title: "What is your return policy?", content: "We offer a 30-day return policy for most items. Products must be unused and in their original packaging. To initiate a return, please contact our customer service team or use the return portal in your account dashboard." },
    { value: "item-3", title: "How can I contact customer support?", content: "Our customer support team is available 24/7. You can reach us via live chat, email at support@example.com, or by phone at 1-800-123-4567. For faster service, please have your order number ready when contacting us." },
  ]
</script>

<div class="flex flex-col gap-8 w-full max-w-lg">
  <Accordion class="w-full" defaultValue={["item-1"]}>
    {#each faqItems as item}
      <AccordionItem
        value={item.value}
        class="data-open:border-border rounded-md border border-transparent px-5 transition-colors duration-200 data-open:border data-open:shadow-md"
      >
        <div class="flex">
          <AccordionTrigger
            data-slot="accordion-trigger"
            class="focus-visible:border-ring focus-visible:ring-ring/50 flex flex-1 items-center justify-between gap-4 rounded-lg border border-transparent py-2.5 text-left text-sm font-medium transition-all outline-none hover:underline focus-visible:ring-[3px] disabled:pointer-events-none disabled:opacity-50 aria-expanded:[&>svg.plus-icon]:rotate-45"
          >
            {item.title}
            <PlusIcon class="plus-icon text-muted-foreground pointer-events-none size-4 shrink-0 transition-transform duration-200" />
          </AccordionTrigger>
        </div>
        <AccordionContent class="text-muted-foreground">{item.content}</AccordionContent>
      </AccordionItem>
    {/each}
  </Accordion>
</div>`

export const AccordionWithMedia = `<script lang="ts">
  import {
    Accordion,
    AccordionItem,
    AccordionTrigger,
    AccordionContent,
  } from "@polyui/svelte/accordion"
  import { PackageIcon, RefreshCwIcon, HeadsetIcon } from "lucide-svelte"

  const mediaItems = [
    { value: "item-1", icon: PackageIcon, title: "How do I track my order?", content: "You'll receive tracking information via email once your order ships.", media: "https://cdn.shadcnstudio.com/ss-assets/components/accordion/image-1.jpg?width=520&format=auto" },
    { value: "item-2", icon: RefreshCwIcon, title: "What is your return policy?", content: "We offer a 30-day return policy for most items.", media: "https://cdn.shadcnstudio.com/ss-assets/components/accordion/image-2.jpg?width=520&format=auto" },
    { value: "item-3", icon: HeadsetIcon, title: "How can I contact customer support?", content: "You can reach us via live chat, email at support@example.com, or by phone at 1-800-123-4567.", media: "https://cdn.shadcnstudio.com/ss-assets/components/accordion/image-3.jpg?width=520&format=auto" },
  ]
</script>

<div class="flex flex-col gap-8 w-full max-w-lg">
  <Accordion class="w-full" defaultValue={["item-1"]}>
    {#each mediaItems as item}
      <AccordionItem value={item.value}>
        <AccordionTrigger>
          <span class="flex items-center gap-4">
            <svelte:component this={item.icon} class="size-4 shrink-0" />
            <span>{item.title}</span>
          </span>
        </AccordionTrigger>
        <AccordionContent class="space-y-4">
          <p class="text-muted-foreground">{item.content}</p>
          <img src={item.media} alt={item.title} class="w-full rounded-md" />
        </AccordionContent>
      </AccordionItem>
    {/each}
  </Accordion>
</div>`

export const AccordionFilledHeader = `<script lang="ts">
  import {
    Accordion,
    AccordionItem,
    AccordionTrigger,
    AccordionContent,
  } from "@polyui/svelte/accordion"

  const faqItems = [
    { value: "item-1", title: "How do I track my order?", content: "You can track your order by logging into your account and visiting the \"Orders\" section. You'll receive tracking information via email once your order ships. For real-time updates, you can also use the tracking number provided in your shipping confirmation email." },
    { value: "item-2", title: "What is your return policy?", content: "We offer a 30-day return policy for most items. Products must be unused and in their original packaging. To initiate a return, please contact our customer service team or use the return portal in your account dashboard." },
    { value: "item-3", title: "How can I contact customer support?", content: "Our customer support team is available 24/7. You can reach us via live chat, email at support@example.com, or by phone at 1-800-123-4567. For faster service, please have your order number ready when contacting us." },
  ]
</script>

<div class="flex flex-col gap-8 w-full max-w-lg">
  <Accordion class="w-full space-y-2" defaultValue={["item-1"]}>
    {#each faqItems as item}
      <AccordionItem value={item.value} class="rounded-md border!">
        <AccordionTrigger class="bg-accent px-5 data-open:rounded-b-none">{item.title}</AccordionTrigger>
        <AccordionContent class="text-muted-foreground px-5 pt-4">{item.content}</AccordionContent>
      </AccordionItem>
    {/each}
  </Accordion>
</div>`

export const AccordionMultilevel = `<script lang="ts">
  import {
    Accordion,
    AccordionItem,
    AccordionTrigger,
    AccordionContent,
  } from "@polyui/svelte/accordion"
  import { Collapsible, CollapsibleTrigger, CollapsibleContent } from "@polyui/svelte/collapsible"
  import { PackageIcon, RefreshCwIcon, HeadsetIcon, PlusIcon, ChevronDownIcon } from "lucide-svelte"

  const multilevelItems = [
    {
      value: "item-1",
      category: "Shipping & Delivery",
      icon: PackageIcon,
      faqs: [
        { title: "How do I track my order?", content: "You can track your order by logging into your account and visiting the \"Orders\" section." },
        { title: "What are your shipping options?", content: "We offer standard shipping (3-5 business days), express shipping (1-2 business days), and overnight shipping." },
        { title: "Do you ship internationally?", content: "Yes, we ship to most countries worldwide. International shipping typically takes 7-14 business days." },
      ],
    },
    {
      value: "item-2",
      category: "Returns & Refunds",
      icon: RefreshCwIcon,
      faqs: [
        { title: "What is your return policy?", content: "We offer a 30-day return policy for most items. Products must be unused and in their original packaging." },
        { title: "How long do refunds take to process?", content: "Once we receive your returned item, refunds are typically processed within 5-7 business days." },
        { title: "Do you offer exchanges?", content: "Yes, we offer exchanges for different sizes, colors, or styles through our return portal or customer service." },
      ],
    },
    {
      value: "item-3",
      category: "Help & Support",
      icon: HeadsetIcon,
      faqs: [
        { title: "How can I contact customer support?", content: "Our customer support team is available 24/7 via live chat, email, or phone." },
        { title: "What are your business hours?", content: "Online support is available 24/7. Physical stores are open Monday–Saturday 9AM–9PM and Sunday 10AM–6PM." },
        { title: "How do I report a problem with my order?", content: "Contact our customer service team immediately with your order number and a description of the issue." },
      ],
    },
  ]
</script>

<div class="flex flex-col gap-8 w-full max-w-lg">
  <Accordion class="w-full rounded-md border" defaultValue={["item-1"]}>
    {#each multilevelItems as item}
      <AccordionItem value={item.value} class="outline-none first:rounded-t-md last:rounded-b-md">
        <div class="flex">
          <AccordionTrigger
            data-slot="accordion-trigger"
            class="focus-visible:border-ring focus-visible:ring-ring/50 flex w-full flex-1 items-start justify-between gap-4 rounded-lg px-5 py-4 text-left text-sm font-medium transition-all outline-none hover:underline disabled:pointer-events-none disabled:opacity-50 aria-expanded:[&>svg.plus-icon]:rotate-45"
          >
            <span class="flex items-center gap-4">
              <svelte:component this={item.icon} class="size-4 shrink-0" />
              <span>{item.category}</span>
            </span>
            <PlusIcon class="plus-icon text-muted-foreground pointer-events-none size-4 shrink-0 transition-transform duration-200" />
          </AccordionTrigger>
        </div>
        <AccordionContent class="pb-0">
          {#each item.faqs as faq, i}
            <Collapsible class="bg-accent border-t px-5" defaultOpen={i === 0}>
              <CollapsibleTrigger class="focus-visible:ring-ring/50 flex w-full items-center gap-4 rounded-sm py-4 font-medium outline-none focus-visible:z-10 focus-visible:ring-[3px]">
                <ChevronDownIcon class="text-muted-foreground pointer-events-none size-4 shrink-0" />
                {faq.title}
              </CollapsibleTrigger>
              <CollapsibleContent class="text-muted-foreground overflow-hidden pb-4">
                {faq.content}
              </CollapsibleContent>
            </Collapsible>
          {/each}
        </AccordionContent>
      </AccordionItem>
    {/each}
  </Accordion>
</div>`

export const AccordionMultilevelPlus = `<script lang="ts">
  import {
    Accordion,
    AccordionItem,
    AccordionTrigger,
    AccordionContent,
  } from "@polyui/svelte/accordion"
  import { Collapsible, CollapsibleTrigger, CollapsibleContent } from "@polyui/svelte/collapsible"
  import { PackageIcon, RefreshCwIcon, HeadsetIcon, PlusIcon } from "lucide-svelte"

  const multilevelItems = [
    {
      value: "item-1",
      category: "Shipping & Delivery",
      icon: PackageIcon,
      faqs: [
        { title: "How do I track my order?", content: "You can track your order by logging into your account and visiting the \"Orders\" section." },
        { title: "What are your shipping options?", content: "We offer standard shipping (3-5 business days), express shipping (1-2 business days), and overnight shipping." },
        { title: "Do you ship internationally?", content: "Yes, we ship to most countries worldwide. International shipping typically takes 7-14 business days." },
      ],
    },
    {
      value: "item-2",
      category: "Returns & Refunds",
      icon: RefreshCwIcon,
      faqs: [
        { title: "What is your return policy?", content: "We offer a 30-day return policy for most items. Products must be unused and in their original packaging." },
        { title: "How long do refunds take to process?", content: "Once we receive your returned item, refunds are typically processed within 5-7 business days." },
        { title: "Do you offer exchanges?", content: "Yes, we offer exchanges for different sizes, colors, or styles through our return portal or customer service." },
      ],
    },
    {
      value: "item-3",
      category: "Help & Support",
      icon: HeadsetIcon,
      faqs: [
        { title: "How can I contact customer support?", content: "Our customer support team is available 24/7 via live chat, email, or phone." },
        { title: "What are your business hours?", content: "Online support is available 24/7. Physical stores are open Monday–Saturday 9AM–9PM and Sunday 10AM–6PM." },
        { title: "How do I report a problem with my order?", content: "Contact our customer service team immediately with your order number and a description of the issue." },
      ],
    },
  ]
</script>

<div class="flex flex-col gap-8 w-full max-w-lg">
  <Accordion class="w-full rounded-md border" defaultValue={["item-1"]}>
    {#each multilevelItems as item}
      <AccordionItem value={item.value} class="outline-none first:rounded-t-md last:rounded-b-md">
        <AccordionTrigger class="px-5 outline-none focus-visible:ring-0">{item.category}</AccordionTrigger>
        <AccordionContent class="pb-0">
          {#each item.faqs as faq, i}
            <Collapsible class="bg-muted border-t px-8" defaultOpen={i === 0}>
              <CollapsibleTrigger class="focus-visible:ring-ring/50 flex w-full items-center gap-4 rounded-sm py-4 font-medium outline-none focus-visible:z-10 focus-visible:ring-[3px] aria-expanded:[&>svg.plus-icon]:rotate-45">
                <PlusIcon class="plus-icon text-muted-foreground pointer-events-none size-4 shrink-0 transition-transform duration-200" />
                {faq.title}
              </CollapsibleTrigger>
              <CollapsibleContent class="text-muted-foreground overflow-hidden pb-4">
                {faq.content}
              </CollapsibleContent>
            </Collapsible>
          {/each}
        </AccordionContent>
      </AccordionItem>
    {/each}
  </Accordion>
</div>`
