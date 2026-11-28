import { describe, expect, test } from "bun:test"

import { defineMatrix, type Matrix, resolveCells, resolveMatrix } from "./matrix"
import { defaultStatuses } from "./statuses"

describe("defineMatrix", () => {
  test("uses defaultStatuses when statuses is omitted", () => {
    expect(defineMatrix({ projects: [], groups: [] }).statuses).toBe(defaultStatuses)
  })

  test("throws on a cell that its statuses reject", () => {
    expect(() =>
      defineMatrix({
        statuses: { unknown: defaultStatuses.unknown },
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
                // @ts-expect-error The statuses of the matrix lack supported.
                cells: { own: "supported" },
              },
            ],
          },
        ],
      }),
    ).toThrow('has status "supported", which the matrix does not define')
  })
})

describe("resolveMatrix", () => {
  test("lists in the legend the statuses that the cells take, in the order of the keys of statuses", () => {
    const deprecated = { label: "Deprecated", icon: "<svg />", color: "purple" }
    const { unsupported, supported, limited, unknown } = defaultStatuses
    const { groups, legend } = resolveMatrix({
      statuses: { unsupported, deprecated, supported, limited, unknown },
      projects: [
        { id: "own", name: "Own" },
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
              cells: { own: "supported", other: "deprecated" },
            },
            {
              id: "partial",
              title: "Partial",
              description: "Description.",
              cells: { own: "unsupported" },
            },
          ],
        },
      ],
    })
    expect(groups[0]?.features[1]?.cells).toMatchObject([
      { status: "unsupported" },
      { status: "unknown" },
    ])
    expect(legend).toEqual([
      { id: "unsupported", definition: unsupported },
      { id: "deprecated", definition: deprecated },
      { id: "supported", definition: supported },
      { id: "unknown", definition: unknown },
    ])
  })
})

describe("resolveCells", () => {
  const own = { id: "own", name: "Own" }
  const other = { id: "other", name: "Other" }
  const matrix: Matrix = { statuses: defaultStatuses, projects: [own, other], groups: [] }

  test("resolves the cells in the order of the columns, with a missing cell unknown", () => {
    const cells = resolveCells(matrix, {
      id: "feature",
      title: "Feature",
      description: "Description.",
      cells: { other: { status: "limited", note: "Note." }, own: "supported" },
    })
    expect(cells).toEqual([
      { status: "supported", project: own, definition: defaultStatuses.supported },
      { status: "limited", note: "Note.", project: other, definition: defaultStatuses.limited },
    ])
    expect(
      resolveCells(matrix, { id: "empty", title: "Empty", description: "Description.", cells: {} }),
    ).toMatchObject([{ status: "unknown" }, { status: "unknown" }])
  })

  test("throws on a status that the matrix does not define", () => {
    expect(() =>
      resolveCells(matrix, {
        id: "feature",
        title: "Feature",
        description: "Description.",
        cells: { other: "missing" },
      }),
    ).toThrow('The cell of project "other" in feature "feature" has status "missing"')
  })

  test("throws on a cell without the href that its status requires", () => {
    const removed = { label: "Removed", icon: "<svg />", color: "red", requiresHref: true }
    expect(() =>
      resolveCells(
        { ...matrix, statuses: { ...defaultStatuses, removed } },
        {
          id: "feature",
          title: "Feature",
          description: "Description.",
          cells: { other: "removed" },
        },
      ),
    ).toThrow('has status "removed", which requires href')
  })
})
