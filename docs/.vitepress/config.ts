import { defineConfig } from "vitepress"

export default defineConfig({
  title: "vitepress-comparison",
  description: "Feature comparison matrix component for VitePress sites",
  // Served from https://ilyasemenov.github.io/vitepress-comparison/
  base: "/vitepress-comparison/",
  cleanUrls: true,
  lastUpdated: true,
  themeConfig: {
    nav: [
      { text: "Docs", link: "/getting-started" },
      { text: "Demo", link: "/demo" },
    ],
    sidebar: [
      { text: "Getting Started", link: "/getting-started" },
      { text: "Matrix Data", link: "/matrix" },
      { text: "Demo", link: "/demo" },
    ],
    search: { provider: "local" },
    editLink: {
      pattern: "https://github.com/IlyaSemenov/vitepress-comparison/edit/main/docs/:path",
    },
    socialLinks: [{ icon: "github", link: "https://github.com/IlyaSemenov/vitepress-comparison" }],
  },
})
