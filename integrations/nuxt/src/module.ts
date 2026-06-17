import { defineNuxtModule, createResolver } from "@nuxt/kit"

export interface ModuleOptions {
  /** Theme preset to use */
  theme?: "default" | "amber" | "violet" | "blue" | "green"
  /** Automatically import CSS tokens */
  injectCss?: boolean
}

export default defineNuxtModule<ModuleOptions>({
  meta: {
    name: "@polyui/nuxt",
    configKey: "polyui",
    compatibility: { nuxt: ">=3.0.0" },
  },
  defaults: { theme: "default", injectCss: true },
  setup(options, nuxt) {
    const resolver = createResolver(import.meta.url)

    // Inject PolyUI tokens CSS automatically
    if (options.injectCss) {
      nuxt.options.css.push("@polyui/tokens")
      if (options.theme && options.theme !== "default") {
        nuxt.options.css.push(`@polyui/tokens/themes/${options.theme}`)
      }
    }

    // Auto-import PolyUI Vue components
    nuxt.hook("components:dirs", (dirs) => {
      dirs.push({
        path: resolver.resolve("../node_modules/@polyui/vue/dist"),
        prefix: "",
        extensions: [""],
      })
    })
  },
})
