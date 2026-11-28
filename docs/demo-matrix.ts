// The demo matrix of the home page docs/index.md: fictional key-value stores, which show every default status and kind of link.

import { defineMatrix } from "vitepress-comparison"

export const demoMatrix = defineMatrix({
  projects: [
    { id: "kvik", name: "Kvik", version: "2.4.0" },
    { id: "acme", name: "Acme Store", version: "5.1.2", url: "https://example.com/acme" },
    { id: "globex", name: "Globex DB", version: "0.18.3", url: "https://example.com/globex" },
    { id: "initech", name: "Initech Cache" },
  ],
  groups: [
    {
      id: "storage",
      title: "Storage",
      link: { text: "Storage benchmarks", href: "https://example.com/benchmarks/storage" },
      features: [
        {
          id: "persistence",
          title: "Persistence",
          description: "Keep the data on disk across restarts.",
          research: "https://example.com/research/persistence",
          cells: {
            kvik: { status: "supported", href: "/matrix#cells" },
            acme: {
              status: "supported",
              note: "Writes an append-only log, which `compact()` rewrites.",
              href: "https://example.com/acme/persistence",
            },
            globex: {
              status: "preview",
              note: "Behind the `--experimental-disk` flag.",
              href: "https://example.com/globex/disk",
            },
            initech: {
              status: "declined",
              note: "The maintainers keep the cache in memory only.",
              href: "https://example.com/initech/issues/42",
            },
          },
        },
        {
          id: "ttl",
          title: "Expiring keys",
          description: "Remove a key after its `ttl` passes.",
          cells: {
            kvik: "supported",
            acme: {
              status: "limited",
              note: "Expires keys only on read, so expired keys take space until then.",
              href: "https://example.com/acme/ttl",
            },
            globex: {
              status: "external",
              note: "The `globex-ttl` plugin sweeps expired keys.",
              href: "https://example.com/globex-ttl",
            },
            initech: "supported",
          },
        },
        {
          id: "replication",
          title: "Replication",
          description: "Copy the data to other nodes, which take over when a node fails.",
          cells: {
            kvik: {
              status: "limited",
              note: "Copies the data to one follower, which you promote by hand.",
            },
            acme: "supported",
            globex: "supported",
            initech: "unsupported",
          },
        },
      ],
    },
    {
      id: "queries",
      title: "Queries",
      features: [
        {
          id: "range-scans",
          title: "Range scans",
          description: "Iterate the keys between two bounds in order.",
          cells: {
            kvik: {
              status: "unsupported",
              note: "Keys are hashed, so they have no order.",
              plan: "https://example.com/kvik/backlog/range-scans",
            },
            acme: "supported",
            globex: {
              status: "supported",
              href: "https://example.com/globex/0.17/scan",
              version: "0.17.0",
            },
          },
        },
        {
          id: "transactions",
          title: "Transactions",
          description: "Change several keys atomically.",
          cells: {
            kvik: "supported",
            acme: "unsupported",
          },
        },
        {
          id: "batch-reads",
          title: "Batch reads",
          description: "Read many keys in one round trip.",
          cells: {
            kvik: "supported",
            acme: "supported",
            globex: "supported",
            initech: {
              status: "limited",
              note: "`mget` reads at most 100 keys per call.",
            },
          },
        },
        {
          id: "secondary-indexes",
          title: "Secondary indexes",
          description: "Find records by a field of the value rather than by the key.",
          cells: {
            kvik: "unsupported",
            acme: {
              status: "external",
              note: "The `acme-index` extension keeps the indexes up to date.",
              href: "https://example.com/acme-index",
            },
            globex: {
              status: "preview",
              note: "Indexes only string fields.",
            },
          },
        },
      ],
    },
  ],
})
