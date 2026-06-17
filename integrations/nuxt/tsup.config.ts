import { defineConfig } from "tsup"

export default defineConfig({
  entry: ["src/module.ts"],
  format: ["esm"],
  dts: true,
  clean: true,
  outDir: "dist",
  external: ["@nuxt/kit", "@nuxt/schema", "nuxt", "@polyui/tokens", "@polyui/vue"],
})
