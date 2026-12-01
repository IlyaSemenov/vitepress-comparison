import { $ } from "bun"
import { mkdtempSync, rmSync } from "node:fs"
import { tmpdir } from "node:os"
import { join } from "node:path"

rmSync("dist", { recursive: true, force: true })

// Emit from the public entry so Vize follows its imports without emitting declarations for the tests.
await $`vize check src/index.ts --declaration --declaration-dir dist`

// Check the same tarball with both tools, outside the package so it cannot be included in a later pack.
const dir = mkdtempSync(join(tmpdir(), "vitepress-comparison-"))
try {
  const tarball = join(dir, "package.tgz")
  await $`bun pm pack --ignore-scripts --filename ${tarball}`.quiet()
  await $`publint ${tarball}`
  await $`attw ${tarball} --profile esm-only`
} finally {
  rmSync(dir, { recursive: true, force: true })
}
