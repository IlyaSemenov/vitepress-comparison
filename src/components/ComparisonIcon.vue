<script setup lang="ts">
// The icon of a status of a comparison matrix, which inlines the SVG of the status, so that the status colors it through `currentColor`.
import declined from "../icons/declined.svg?raw"
import external from "../icons/external.svg?raw"
import limited from "../icons/limited.svg?raw"
import preview from "../icons/preview.svg?raw"
import supported from "../icons/supported.svg?raw"
import unknown from "../icons/unknown.svg?raw"
import unsupported from "../icons/unsupported.svg?raw"
import type { Status } from "../matrix"

defineProps<{ status: Status }>()

/** The SVG markup of each status, so that types require an icon of a new status. */
const icons: Record<Status, string> = {
  supported,
  limited,
  external,
  preview,
  unsupported,
  declined,
  unknown,
}
</script>

<template>
  <span class="icon" :class="status" aria-hidden="true" v-html="icons[status]" />
</template>

<style scoped>
.icon {
  display: block;
}

.icon :deep(svg) {
  display: block;
  width: 18px;
  height: 18px;
}

.supported {
  color: var(--vp-c-green-1);
}

.unsupported,
.declined {
  color: var(--vp-c-red-1);
}

.limited,
.preview {
  color: var(--vp-c-yellow-1);
}

.external {
  color: var(--vp-c-indigo-1);
}

.unknown {
  color: var(--vp-c-text-3);
  /* The lightest text color of the theme still draws as much attention as a status that was reviewed. */
  opacity: 0.6;
}
</style>
