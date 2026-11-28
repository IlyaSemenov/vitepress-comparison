// The matrix of the page docs/extending.md: fictional key-value stores, whose cells take the custom statuses of the page beside the default ones.

import { defaultStatuses, defineMatrix } from "vitepress-comparison"

import deprecated from "./icons/deprecated.svg?raw"
import removed from "./icons/removed.svg?raw"

export const customStatusesMatrix = defineMatrix({
  statuses: {
    ...defaultStatuses,
    deprecated: { label: "Deprecated", icon: deprecated, color: "var(--vp-c-purple-1)" },
    removed: { label: "Removed", icon: removed, color: "var(--vp-c-red-1)", requiresHref: true },
  },
  projects: [
    { id: "kvik", name: "Kvik", version: "2.4.0" },
    { id: "acme", name: "Acme Store", version: "5.1.2", url: "https://example.com/acme" },
    { id: "globex", name: "Globex DB", version: "0.18.3", url: "https://example.com/globex" },
  ],
  groups: [
    {
      id: "client-api",
      title: "Client API",
      features: [
        {
          id: "callbacks",
          title: "Callbacks",
          description: "Take a callback instead of returning a promise.",
          cells: {
            kvik: "unsupported",
            acme: {
              status: "deprecated",
              note: "Still takes callbacks, but the next major version removes them.",
              href: "https://example.com/acme/callbacks",
            },
            globex: {
              status: "removed",
              note: "Removed in 0.15, which returns promises only.",
              href: "https://example.com/globex/changelog#0.15.0",
            },
          },
        },
        {
          id: "multi-get",
          title: "Multi-get",
          description: "Read several keys in one call, such as `getMany(keys)`.",
          cells: {
            kvik: "supported",
            acme: {
              status: "deprecated",
              note: "`multi()` gives way to `getMany()`.",
              href: "https://example.com/acme/multi",
            },
            globex: "supported",
          },
        },
        {
          id: "sync-reads",
          title: "Synchronous reads",
          description: "Read a key without awaiting, such as `getSync(key)`.",
          cells: {
            kvik: {
              status: "removed",
              note: "Removed in 2.0, which reads from disk asynchronously.",
              href: "https://example.com/kvik/changelog#2.0.0",
            },
            acme: "supported",
          },
        },
      ],
    },
  ],
})
