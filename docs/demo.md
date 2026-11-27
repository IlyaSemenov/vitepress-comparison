---
aside: false
---

<script setup>
import { ComparisonMatrix } from "vitepress-comparison"
import { demoMatrix } from "./demo-matrix"
</script>

# Demo

A matrix of fictional key-value stores, which shows every status and kind of link.
Hover over, focus, or tap a feature to see what it means, and an icon to see what a store does.
Click a row to highlight it and put its link in the address bar.

<ComparisonMatrix :matrix="demoMatrix" />
