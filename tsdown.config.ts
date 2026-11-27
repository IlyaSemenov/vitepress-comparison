import { defineConfig } from "tsdown"

// The package ships its sources, which the Vite of the VitePress site compiles, so the build only emits their declarations.
export default defineConfig({
  entry: ["src/index.ts"],
  format: "esm",
  // Vize maps the components to TypeScript as a content mapper of tsconfig.json.
  dts: { dtsOnly: true, tsgo: { runExternalCode: true } },
  publint: true,
  attw: {
    profile: "esm-only",
  },
})
