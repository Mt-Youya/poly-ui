import { defineConfig } from "tsup"
export default defineConfig({
  entry: ["src/index.ts", "src/fonts.ts"],
  format: ["esm"],
  dts: true,
  clean: true,
  esbuildOptions(o) {
    o.jsx = "automatic"
  },
  external: ["react", "react-dom", "next"],
})
