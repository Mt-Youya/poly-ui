/** @type {import('tsup').Options} */
export const baseConfig = {
  format: ["esm"],
  dts: true,
  clean: true,
  sourcemap: true,
  treeshake: true,
}

/** @type {import('tsup').Options} */
export const reactConfig = {
  ...baseConfig,
  entry: ["src/index.ts"],
  external: ["react", "react-dom", "@base-ui/react"],
  esbuildOptions(opts) {
    opts.jsx = "automatic"
  },
}

/** @type {import('tsup').Options} */
export const vueConfig = {
  ...baseConfig,
  entry: ["src/index.ts"],
  external: ["vue", "@reka-ui/vue"],
}

/** @type {import('tsup').Options} */
export const svelteConfig = {
  ...baseConfig,
  entry: ["src/index.ts"],
  external: ["svelte", "bits-ui"],
}

/** @type {import('tsup').Options} */
export const solidConfig = {
  ...baseConfig,
  entry: ["src/index.ts"],
  external: ["solid-js", "@kobalte/core"],
}
