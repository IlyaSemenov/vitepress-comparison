---
layout: home

hero:
  name: vitepress-comparison
  tagline: Feature comparison matrix component for VitePress sites
  actions:
    - theme: brand
      text: Get Started
      link: /getting-started
    - theme: alt
      text: GitHub
      link: https://github.com/IlyaSemenov/vitepress-comparison
---

<script setup>
import { ComparisonMatrix } from "vitepress-comparison"
import { demoMatrix } from "./demo-matrix"
</script>

## Demo

A matrix of fictional key-value stores, which shows every status and kind of link.
Hover over or focus a feature title to see what it means, and hover over, focus, or tap an icon to see what a store does.
Click or tap a feature title to highlight its row and put its link in the address bar, and click it again to clear both.

<ComparisonMatrix :matrix="demoMatrix" />

The projects, features, and cells of this matrix follow [Matrix Data](./matrix).
