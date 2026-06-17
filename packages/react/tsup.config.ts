import { defineConfig } from "tsup"
export default defineConfig({
  entry: [
    "src/index.ts",
    "src/components/alert.tsx",
    "src/components/avatar.tsx",
    "src/components/badge.tsx",
    "src/components/button.tsx",
    "src/components/card.tsx",
    "src/components/checkbox.tsx",
    "src/components/dialog.tsx",
    "src/components/input.tsx",
    "src/components/label.tsx",
    "src/components/popover.tsx",
    "src/components/progress.tsx",
    "src/components/separator.tsx",
    "src/components/skeleton.tsx",
    "src/components/slider.tsx",
    "src/components/switch.tsx",
    "src/components/tabs.tsx",
    "src/components/textarea.tsx",
    "src/components/tooltip.tsx",
  ],
  format: ["esm"],
  dts: true,
  clean: true,
  sourcemap: true,
  bundle: false,
  treeshake: true,
  esbuildOptions(options) {
    options.jsx = "automatic"
  },
  external: ["react", "react-dom", "@base-ui/react"],
})
