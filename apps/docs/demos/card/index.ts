import type { DemoConfig } from "@/types/demo"
import { extractExportFn, readDemoFile } from "@/lib/demo-utils"
import {
  CardLogin,
  CardMeetingNotes,
  CardInviteMembers,
  CardBottomImage,
  CardTopImage,
  CardHorizontal,
  CardOverlay,
  CardSoftOutline,
  CardWithTabs,
  CardTweet,
  CardProduct,
  CardTestimonial,
  CardDismissibleAction,
  CardGroup,
  CardSpotlight,
  Card3DHover,
} from "./card"
// NOTE: NO explicit .tsx/.ts extension on non-?raw imports
const cardReactRaw = readDemoFile("card/card.tsx")
// NOTE: ?raw imports DO need the full extension
const cardSolidRaw = readDemoFile("card/card.solid.tsx")
const cardVueRaw = readDemoFile("card/card.vue.tsx")
import {
  CardLogin as SvelteLogin,
  CardMeetingNotes as SvelteMeetingNotes,
  CardInviteMembers as SvelteInviteMembers,
  CardBottomImage as SvelteBottomImage,
  CardTopImage as SvelteTopImage,
  CardHorizontal as SvelteHorizontal,
  CardOverlay as SvelteOverlay,
  CardSoftOutline as SvelteSoftOutline,
  CardWithTabs as SvelteWithTabs,
  CardTweet as SvelteTweet,
  CardProduct as SvelteProduct,
  CardTestimonial as SvelteTestimonial,
  CardDismissibleAction as SvelteDismissibleAction,
  CardGroup as SvelteGroup,
  CardSpotlight as SvelteSpotlight,
  Card3DHover as Svelte3DHover,
} from "./card.svelte"

const r = function (region: string) {
  return extractExportFn(cardReactRaw, region)
}
const s = function (region: string) {
  return extractExportFn(cardSolidRaw, region)
}
const v = (fn: string) => extractExportFn(cardVueRaw, fn)

export const cardDemos: DemoConfig[] = [
  {
    id: "login",
    title: "Login Card",
    component: CardLogin,
    code: { React: r("CardLogin"), Vue: v("CardLogin"), Svelte: SvelteLogin, Solid: s("CardLogin") },
  },
  {
    id: "meeting-notes",
    title: "Meeting Notes",
    component: CardMeetingNotes,
    code: {
      React: r("CardMeetingNotes"),
      Vue: v("CardMeetingNotes"),
      Svelte: SvelteMeetingNotes,
      Solid: s("CardMeetingNotes"),
    },
  },
  {
    id: "invite-members",
    title: "Invite Members",
    component: CardInviteMembers,
    code: {
      React: r("CardInviteMembers"),
      Vue: v("CardInviteMembers"),
      Svelte: SvelteInviteMembers,
      Solid: s("CardInviteMembers"),
    },
  },
  {
    id: "bottom-image",
    title: "Bottom Image",
    component: CardBottomImage,
    code: {
      React: r("CardBottomImage"),
      Vue: v("CardBottomImage"),
      Svelte: SvelteBottomImage,
      Solid: s("CardBottomImage"),
    },
  },
  {
    id: "top-image",
    title: "Top Image",
    component: CardTopImage,
    code: { React: r("CardTopImage"), Vue: v("CardTopImage"), Svelte: SvelteTopImage, Solid: s("CardTopImage") },
  },
  {
    id: "horizontal",
    title: "Horizontal",
    component: CardHorizontal,
    code: {
      React: r("CardHorizontal"),
      Vue: v("CardHorizontal"),
      Svelte: SvelteHorizontal,
      Solid: s("CardHorizontal"),
    },
  },
  {
    id: "overlay",
    title: "Overlay",
    component: CardOverlay,
    code: { React: r("CardOverlay"), Vue: v("CardOverlay"), Svelte: SvelteOverlay, Solid: s("CardOverlay") },
  },
  {
    id: "soft-outline",
    title: "Soft & Outline Variants",
    component: CardSoftOutline,
    code: {
      React: r("CardSoftOutline"),
      Vue: v("CardSoftOutline"),
      Svelte: SvelteSoftOutline,
      Solid: s("CardSoftOutline"),
    },
  },
  {
    id: "with-tabs",
    title: "With Tabs",
    component: CardWithTabs,
    code: { React: r("CardWithTabs"), Vue: v("CardWithTabs"), Svelte: SvelteWithTabs, Solid: s("CardWithTabs") },
  },
  {
    id: "tweet",
    title: "Tweet Card",
    component: CardTweet,
    code: { React: r("CardTweet"), Vue: v("CardTweet"), Svelte: SvelteTweet, Solid: s("CardTweet") },
  },
  {
    id: "product",
    title: "Product Card",
    component: CardProduct,
    code: { React: r("CardProduct"), Vue: v("CardProduct"), Svelte: SvelteProduct, Solid: s("CardProduct") },
  },
  {
    id: "testimonial",
    title: "Testimonial",
    component: CardTestimonial,
    code: {
      React: r("CardTestimonial"),
      Vue: v("CardTestimonial"),
      Svelte: SvelteTestimonial,
      Solid: s("CardTestimonial"),
    },
  },
  {
    id: "dismissible-action",
    title: "Dismissible Action",
    component: CardDismissibleAction,
    code: {
      React: r("CardDismissibleAction"),
      Vue: v("CardDismissibleAction"),
      Svelte: SvelteDismissibleAction,
      Solid: s("CardDismissibleAction"),
    },
  },
  {
    id: "group",
    title: "Card Group",
    component: CardGroup,
    code: { React: r("CardGroup"), Vue: v("CardGroup"), Svelte: SvelteGroup, Solid: s("CardGroup") },
  },
  {
    id: "spotlight",
    title: "Spotlight Glow",
    component: CardSpotlight,
    code: { React: r("CardSpotlight"), Vue: v("CardSpotlight"), Svelte: SvelteSpotlight, Solid: s("CardSpotlight") },
  },
  {
    id: "3d-hover",
    title: "3D Hover",
    component: Card3DHover,
    code: { React: r("Card3dHover"), Vue: v("Card3DHover"), Svelte: Svelte3DHover, Solid: s("Card3DHover") },
  },
]
