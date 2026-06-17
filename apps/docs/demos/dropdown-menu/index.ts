import type { DemoConfig } from "@/types/demo"
import { extractExportFn, readDemoFile } from "@/lib/demo-utils"

import {
  DropdownMenuBasic,
  DropdownMenuUserSwitcher,
  DropdownMenuChatList,
  DropdownMenuContactList,
  DropdownMenuMeetingSchedule,
  DropdownMenuEditMenu,
  DropdownMenuUserMenu,
  DropdownMenuUserProfile,
  DropdownMenuWithDestructive,
  DropdownMenuWithShortcuts,
  DropdownMenuPriority,
  DropdownMenuWithIcons,
  DropdownMenuCheckboxes,
  DropdownMenuRadio,
  DropdownMenuSlideLeft,
  DropdownMenuSlideUp,
} from "./dropdown-menu"

const dropdownMenuReactRaw = readDemoFile("dropdown-menu/dropdown-menu.tsx")
const dropdownMenuVueRaw = readDemoFile("dropdown-menu/dropdown-menu.vue.tsx")
const dropdownMenuSolidRaw = readDemoFile("dropdown-menu/dropdown-menu.solid.tsx")

import {
  DropdownMenuBasic as SvelteBasic,
  DropdownMenuUserSwitcher as SvelteUserSwitcher,
  DropdownMenuChatList as SvelteChatList,
  DropdownMenuContactList as SvelteContactList,
  DropdownMenuMeetingSchedule as SvelteMeetingSchedule,
  DropdownMenuEditMenu as SvelteEditMenu,
  DropdownMenuUserMenu as SvelteUserMenu,
  DropdownMenuUserProfile as SvelteUserProfile,
  DropdownMenuWithDestructive as SvelteWithDestructive,
  DropdownMenuWithShortcuts as SvelteWithShortcuts,
  DropdownMenuPriority as SveltePriority,
  DropdownMenuWithIcons as SvelteWithIcons,
  DropdownMenuCheckboxes as SvelteCheckboxes,
  DropdownMenuRadio as SvelteRadio,
  DropdownMenuSlideLeft as SvelteSlideLeft,
  DropdownMenuSlideUp as SvelteSlideUp,
} from "./dropdown-menu.svelte"

const r = (fn: string) => extractExportFn(dropdownMenuReactRaw, fn)
const v = (fn: string) => extractExportFn(dropdownMenuVueRaw, fn)
const s = (fn: string) => extractExportFn(dropdownMenuSolidRaw, fn)

export const dropdownMenuDemos: DemoConfig[] = [
  {
    id: "basic",
    title: "Basic",
    component: DropdownMenuBasic,
    code: {
      React: r("DropdownMenuBasic"),
      Vue: v("DropdownMenuBasic"),
      Svelte: SvelteBasic,
      Solid: s("DropdownMenuBasic"),
    },
  },
  {
    id: "user-switcher",
    title: "User Switcher",
    component: DropdownMenuUserSwitcher,
    code: {
      React: r("DropdownMenuUserSwitcher"),
      Vue: v("DropdownMenuUserSwitcher"),
      Svelte: SvelteUserSwitcher,
      Solid: s("DropdownMenuUserSwitcher"),
    },
  },
  {
    id: "chat-list",
    title: "Chat List",
    component: DropdownMenuChatList,
    code: {
      React: r("DropdownMenuChatList"),
      Vue: v("DropdownMenuChatList"),
      Svelte: SvelteChatList,
      Solid: s("DropdownMenuChatList"),
    },
  },
  {
    id: "contact-list",
    title: "Contact List",
    component: DropdownMenuContactList,
    code: {
      React: r("DropdownMenuContactList"),
      Vue: v("DropdownMenuContactList"),
      Svelte: SvelteContactList,
      Solid: s("DropdownMenuContactList"),
    },
  },
  {
    id: "meeting-schedule",
    title: "Meeting Schedule",
    component: DropdownMenuMeetingSchedule,
    code: {
      React: r("DropdownMenuMeetingSchedule"),
      Vue: v("DropdownMenuMeetingSchedule"),
      Svelte: SvelteMeetingSchedule,
      Solid: s("DropdownMenuMeetingSchedule"),
    },
  },
  {
    id: "edit-menu",
    title: "Edit Menu",
    component: DropdownMenuEditMenu,
    code: {
      React: r("DropdownMenuEditMenu"),
      Vue: v("DropdownMenuEditMenu"),
      Svelte: SvelteEditMenu,
      Solid: s("DropdownMenuEditMenu"),
    },
  },
  {
    id: "user-menu",
    title: "User Menu",
    component: DropdownMenuUserMenu,
    code: {
      React: r("DropdownMenuUserMenu"),
      Vue: v("DropdownMenuUserMenu"),
      Svelte: SvelteUserMenu,
      Solid: s("DropdownMenuUserMenu"),
    },
  },
  {
    id: "user-profile",
    title: "User Profile",
    component: DropdownMenuUserProfile,
    code: {
      React: r("DropdownMenuUserProfile"),
      Vue: v("DropdownMenuUserProfile"),
      Svelte: SvelteUserProfile,
      Solid: s("DropdownMenuUserProfile"),
    },
  },
  {
    id: "with-destructive",
    title: "With Destructive",
    component: DropdownMenuWithDestructive,
    code: {
      React: r("DropdownMenuWithDestructive"),
      Vue: v("DropdownMenuWithDestructive"),
      Svelte: SvelteWithDestructive,
      Solid: s("DropdownMenuWithDestructive"),
    },
  },
  {
    id: "with-shortcuts",
    title: "With Shortcuts",
    component: DropdownMenuWithShortcuts,
    code: {
      React: r("DropdownMenuWithShortcuts"),
      Vue: v("DropdownMenuWithShortcuts"),
      Svelte: SvelteWithShortcuts,
      Solid: s("DropdownMenuWithShortcuts"),
    },
  },
  {
    id: "priority",
    title: "Priority",
    component: DropdownMenuPriority,
    code: {
      React: r("DropdownMenuPriority"),
      Vue: v("DropdownMenuPriority"),
      Svelte: SveltePriority,
      Solid: s("DropdownMenuPriority"),
    },
  },
  {
    id: "with-icons",
    title: "With Icons",
    component: DropdownMenuWithIcons,
    code: {
      React: r("DropdownMenuWithIcons"),
      Vue: v("DropdownMenuWithIcons"),
      Svelte: SvelteWithIcons,
      Solid: s("DropdownMenuWithIcons"),
    },
  },
  {
    id: "checkboxes",
    title: "Checkboxes",
    component: DropdownMenuCheckboxes,
    code: {
      React: r("DropdownMenuCheckboxes"),
      Vue: v("DropdownMenuCheckboxes"),
      Svelte: SvelteCheckboxes,
      Solid: s("DropdownMenuCheckboxes"),
    },
  },
  {
    id: "radio",
    title: "Radio",
    component: DropdownMenuRadio,
    code: {
      React: r("DropdownMenuRadio"),
      Vue: v("DropdownMenuRadio"),
      Svelte: SvelteRadio,
      Solid: s("DropdownMenuRadio"),
    },
  },
  {
    id: "slide-left",
    title: "Slide Left Animation",
    component: DropdownMenuSlideLeft,
    code: {
      React: r("DropdownMenuSlideLeft"),
      Vue: v("DropdownMenuSlideLeft"),
      Svelte: SvelteSlideLeft,
      Solid: s("DropdownMenuSlideLeft"),
    },
  },
  {
    id: "slide-up",
    title: "Slide Up Animation",
    component: DropdownMenuSlideUp,
    code: {
      React: r("DropdownMenuSlideUp"),
      Vue: v("DropdownMenuSlideUp"),
      Svelte: SvelteSlideUp,
      Solid: s("DropdownMenuSlideUp"),
    },
  },
]
