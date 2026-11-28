import { describe, test } from "bun:test"

import { defineMatrix, type Group, type Matrix } from "./matrix"
import { defaultStatuses, type StatusDefinitions } from "./statuses"

describe("defineMatrix", () => {
  describe("default statuses", () => {
    test("cells take the ids of the projects and the default statuses", () => {
      defineMatrix({
        projects: [
          { id: "own", name: "Own", version: "1.0.0" },
          { id: "other", name: "Other" },
        ],
        groups: [
          {
            id: "group",
            title: "Group",
            features: [
              {
                id: "feature",
                title: "Feature",
                description: "Description.",
                cells: {
                  own: "supported",
                  other: { status: "declined", href: "https://example.com/decision" },
                },
              },
            ],
          },
        ],
      })
    })

    test("a cell takes only the id of a project of the matrix", () => {
      defineMatrix({
        projects: [{ id: "own", name: "Own" }],
        groups: [
          {
            id: "group",
            title: "Group",
            features: [
              {
                id: "feature",
                title: "Feature",
                description: "Description.",
                // @ts-expect-error A cell takes only the id of a project of the matrix.
                cells: { missing: "supported" },
              },
            ],
          },
        ],
      })
    })

    test("a declined cell links the decision of the maintainers", () => {
      defineMatrix({
        projects: [{ id: "own", name: "Own" }],
        groups: [
          {
            id: "group",
            title: "Group",
            features: [
              {
                id: "status-alone",
                title: "Status alone",
                description: "Description.",
                cells: {
                  // @ts-expect-error A declined cell links the decision of the maintainers.
                  own: "declined",
                },
              },
              {
                id: "details-without-link",
                title: "Details without link",
                description: "Description.",
                cells: {
                  // @ts-expect-error A declined cell links the decision of the maintainers.
                  own: { status: "declined", note: "Out of scope." },
                },
              },
            ],
          },
        ],
      })
    })

    test("the result reads as the default types", () => {
      const groups: readonly Group[] = defineMatrix({ projects: [], groups: [] }).groups
      void groups
    })
  })

  describe("custom statuses", () => {
    // A set declared apart keeps `requiresHref: true` through `satisfies`.
    const statuses = {
      unknown: defaultStatuses.unknown,
      deprecated: { label: "Deprecated", icon: "<svg />", color: "purple" },
      removed: { label: "Removed", icon: "<svg />", color: "red", requiresHref: true },
    } satisfies StatusDefinitions

    test("cells take only the statuses of the set", () => {
      defineMatrix({
        statuses,
        projects: [{ id: "own", name: "Own" }],
        groups: [
          {
            id: "group",
            title: "Group",
            features: [
              {
                id: "custom",
                title: "Custom",
                description: "Description.",
                cells: { own: "deprecated" },
              },
              {
                id: "linked",
                title: "Linked",
                description: "Description.",
                cells: { own: { status: "removed", href: "https://example.com/removal" } },
              },
              {
                id: "default",
                title: "Default",
                description: "Description.",
                // @ts-expect-error A cell takes only a status of the matrix.
                cells: { own: "supported" },
              },
            ],
          },
        ],
      })
    })

    test("a cell of a status that requires href sets it", () => {
      defineMatrix({
        statuses,
        projects: [{ id: "own", name: "Own" }],
        groups: [
          {
            id: "group",
            title: "Group",
            features: [
              {
                id: "feature",
                title: "Feature",
                description: "Description.",
                cells: {
                  // @ts-expect-error A cell of a status that requires href sets it.
                  own: "removed",
                },
              },
            ],
          },
        ],
      })
    })

    test("a set written inline extends the default statuses and keeps requiresHref", () => {
      defineMatrix({
        statuses: {
          ...defaultStatuses,
          removed: { label: "Removed", icon: "<svg />", color: "red", requiresHref: true },
        },
        projects: [{ id: "own", name: "Own" }],
        groups: [
          {
            id: "group",
            title: "Group",
            features: [
              {
                id: "default",
                title: "Default",
                description: "Description.",
                cells: { own: "supported" },
              },
              {
                id: "linked",
                title: "Linked",
                description: "Description.",
                cells: { own: { status: "removed", href: "https://example.com/removal" } },
              },
              {
                id: "linked-without-link",
                title: "Linked without link",
                description: "Description.",
                cells: {
                  // @ts-expect-error A cell of a status that requires href sets it.
                  own: "removed",
                },
              },
            ],
          },
        ],
      })
    })

    test("the set includes unknown, the status of a project without a cell", () => {
      defineMatrix({
        // @ts-expect-error The statuses include unknown.
        statuses: { deprecated: statuses.deprecated },
        projects: [],
        groups: [],
      })
    })

    test("the result has the statuses of the set", () => {
      const label: string = defineMatrix({ statuses, projects: [], groups: [] }).statuses.removed
        .label
      void label
    })

    test("an annotation of the result does not stand for the statuses", () => {
      // @ts-expect-error Without `statuses`, the matrix has the default statuses.
      const matrix: Matrix<typeof statuses> = defineMatrix({ projects: [], groups: [] })
      void matrix
    })
  })
})
