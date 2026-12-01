<script setup lang="ts">
// The icon of a status of a comparison matrix, which inlines the SVG of the status, so that `currentColor` takes the color of the status.
import type { StatusDefinition } from "../statuses.ts"

defineProps<{ status: StatusDefinition }>()
</script>

<template>
  <span class="icon" :style="{ color: status.color }" aria-hidden="true" v-html="status.icon" />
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
</style>
