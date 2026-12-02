import { defineConfig } from "tsdown"

// The package ships its sources, which the Vite of the VitePress site compiles, so the build only emits their declarations.
export default defineConfig({
  entry: ["./.vize-declarations/src/index.d.ts"],
  format: "esm",
  // Use Vize's declarations as input; the TypeScript content mapper only provides types for checking.
  dts: { dtsOnly: true, tsgo: { runExternalCode: true } },
  publint: true,
  attw: {
    profile: "esm-only",
  },
})
